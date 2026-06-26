import type {
  AdAccount,
  AudienceMetricSnapshot,
  Dispute,
  Review,
  RiskLevel,
} from "@/lib/types";
import { clampScore } from "@/lib/format";

const restrictedPhrases = [
  "dolandırıcı",
  "sahtekar",
  "hırsız",
  "bot bastı",
  "kazıkçı",
  "şerefsiz",
  "dolandırdı",
];

export function checkModerationRequired(text: string) {
  const normalized = text.toLocaleLowerCase("tr-TR");
  return restrictedPhrases.some((phrase) => normalized.includes(phrase));
}

export function sanitizeReviewText(text: string) {
  return text
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[e-posta gizlendi]")
    .replace(/\b\d{11}\b/g, "[numara gizlendi]")
    .replace(/\b(?:\+?90)?\s?5\d{2}\s?\d{3}\s?\d{2}\s?\d{2}\b/g, "[telefon gizlendi]")
    .trim();
}

export function calculateTrustScore(reviews: Review[], disputes: Dispute[]) {
  if (reviews.length === 0) {
    return 52;
  }

  const approvedReviews = reviews.filter((review) => review.moderationStatus === "approved");
  const verifiedEvidenceCount = reviews.filter(
    (review) => review.evidenceStatus === "admin_verified",
  ).length;
  const uploadedEvidenceCount = reviews.filter(
    (review) => review.evidenceStatus === "uploaded",
  ).length;
  const onTimeCount = reviews.filter((review) => review.wasOnTime).length;
  const reportSharedCount = reviews.filter((review) => review.reportShared).length;
  const wouldWorkAgainCount = reviews.filter((review) => review.wouldWorkAgain).length;
  const unresolvedDisputes = disputes.filter((dispute) =>
    ["reviewing", "partially_verified", "waiting_for_response"].includes(dispute.status),
  ).length;

  // Trust score favors verified experience density, delivery consistency, and response quality.
  // Open dispute records reduce the score, but do not create a definitive judgment about the account.
  const evidenceSignal =
    (verifiedEvidenceCount * 7 + uploadedEvidenceCount * 3) / Math.max(reviews.length, 1);
  const deliverySignal = (onTimeCount / reviews.length) * 18;
  const reportingSignal = (reportSharedCount / reviews.length) * 14;
  const satisfactionSignal =
    (reviews.reduce((sum, review) => sum + review.satisfactionRating, 0) /
      (reviews.length * 5)) *
    22;
  const repeatSignal = (wouldWorkAgainCount / reviews.length) * 12;
  const approvedSignal = Math.min(10, approvedReviews.length * 1.6);
  const disputePenalty = unresolvedDisputes * 10 + disputes.length * 3;

  return clampScore(
    28 +
      evidenceSignal +
      deliverySignal +
      reportingSignal +
      satisfactionSignal +
      repeatSignal +
      approvedSignal -
      disputePenalty,
  );
}

export function calculateAudienceQualityScore(metrics: AudienceMetricSnapshot) {
  const engagementRate =
    ((metrics.avgLikesLast12Posts + metrics.avgCommentsLast12Posts) /
      Math.max(metrics.followerCount, 1)) *
    100;
  const storyViewRate =
    metrics.storyViews === undefined
      ? undefined
      : (metrics.storyViews / Math.max(metrics.followerCount, 1)) * 100;
  const suspiciousGrowthRate =
    metrics.last30DayGrowth === undefined
      ? undefined
      : (metrics.last30DayGrowth / Math.max(metrics.followerCount, 1)) * 100;

  // Audience quality is a risk indicator built from manually entered metrics.
  // It does not claim automated account verification or definitive audience diagnosis.
  let score = 74;

  if (engagementRate >= 2.2) score += 12;
  if (engagementRate < 1.2) score -= 18;
  if (engagementRate < 0.6) score -= 16;

  if (storyViewRate !== undefined && storyViewRate >= 4) score += 7;
  if (storyViewRate !== undefined && storyViewRate < 1.6) score -= 14;
  if (storyViewRate === undefined) score -= 5;

  if (suspiciousGrowthRate !== undefined && suspiciousGrowthRate > 18) score -= 15;
  if (suspiciousGrowthRate !== undefined && suspiciousGrowthRate > 30) score -= 10;

  if (metrics.turkeyAudienceRate !== undefined && metrics.turkeyAudienceRate < 45) score -= 10;
  if (metrics.turkeyAudienceRate !== undefined && metrics.turkeyAudienceRate >= 70) score += 5;

  if (!metrics.hasInsightScreenshot) score -= 8;
  if (metrics.advertiserConversionSignal === "healthy") score += 7;
  if (metrics.advertiserConversionSignal === "weak") score -= 8;

  return clampScore(score);
}

export function calculatePerformanceScore(reviews: Review[]) {
  if (reviews.length === 0) {
    return 50;
  }

  const publishedRate =
    reviews.filter((review) => review.wasPublished).length / Math.max(reviews.length, 1);
  const reportRate =
    reviews.filter((review) => review.reportShared).length / Math.max(reviews.length, 1);
  const repeatRate =
    reviews.filter((review) => review.wouldWorkAgain).length / Math.max(reviews.length, 1);
  const satisfactionAverage =
    reviews.reduce((sum, review) => sum + review.satisfactionRating, 0) /
    Math.max(reviews.length, 1);

  // Performance score summarizes delivery and advertiser satisfaction signals.
  // Optional DM or sale counts are not over-weighted because campaigns can have different goals.
  return clampScore(
    22 +
      publishedRate * 20 +
      reportRate * 16 +
      repeatRate * 18 +
      (satisfactionAverage / 5) * 24,
  );
}

export function calculateOverallRiskLevel(scores: {
  trustScore: number;
  audienceQualityScore: number;
  performanceScore: number;
  reviewCount?: number;
}): RiskLevel {
  if ((scores.reviewCount ?? 0) < 2) {
    return "insufficient";
  }

  const average =
    scores.trustScore * 0.45 +
    scores.audienceQualityScore * 0.3 +
    scores.performanceScore * 0.25;

  if (average >= 78) return "low";
  if (average >= 58) return "medium";
  return "high";
}

export function detectRiskSignals(
  account: AdAccount,
  reviews: Review[],
  metrics?: AudienceMetricSnapshot,
) {
  const signals: string[] = [];

  if (!metrics) {
    return ["Platformdaki veriler sınırlıdır."];
  }

  const engagementRate =
    ((metrics.avgLikesLast12Posts + metrics.avgCommentsLast12Posts) /
      Math.max(metrics.followerCount, 1)) *
    100;
  const storyViewRate =
    metrics.storyViews === undefined
      ? undefined
      : (metrics.storyViews / Math.max(metrics.followerCount, 1)) * 100;
  const growthRate =
    metrics.last30DayGrowth === undefined
      ? undefined
      : (metrics.last30DayGrowth / Math.max(metrics.followerCount, 1)) * 100;

  if (engagementRate < 1.2) {
    signals.push("Takipçi sayısına göre etkileşim düşük görünüyor.");
  }

  if (storyViewRate !== undefined && storyViewRate < 1.6) {
    signals.push("Story görüntülenme oranı takipçi sayısına göre düşük görünüyor.");
  }

  if (metrics.storyViews === undefined) {
    signals.push("Story görüntülenme verisi paylaşılmamış.");
  }

  if (growthRate !== undefined && growthRate > 18) {
    signals.push("Son dönemde olağan dışı büyüme sinyali var.");
  }

  if (metrics.turkeyAudienceRate !== undefined && metrics.turkeyAudienceRate < 45) {
    signals.push("Türkiye hedefli reklamlar için kitle uyumu düşük olabilir.");
  }

  if (!metrics.hasInsightScreenshot) {
    signals.push("Kitle verisi doğrulanmamış.");
  }

  if (reviews.some((review) => !review.reportShared)) {
    signals.push("Son deneyimlerde rapor paylaşımı düşük.");
  }

  if (account.disputeCount > 0) {
    signals.push("Anlaşmazlık bildirimi mevcut, inceleme durumunu kontrol edin.");
  }

  return signals.length > 0 ? signals : ["Platforma girilen metriklerde belirgin ek risk sinyali görünmüyor."];
}
