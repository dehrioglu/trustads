import type {
  AIConfidenceLevel,
  AIInfluencerRiskInput,
  AIOverallRiskLevel,
  AIScoreExplanation,
} from "@/lib/ai/ai-types";
import { percent } from "@/lib/format";

export const aiRiskLabels: Record<AIOverallRiskLevel, string> = {
  low: "Düşük reklam riski",
  medium: "Orta reklam riski",
  high: "Yüksek reklam riski",
  unknown: "Risk bilinmiyor",
};

export const aiConfidenceLabels: Record<AIConfidenceLevel, string> = {
  low: "Düşük güven seviyesi",
  medium: "Orta güven seviyesi",
  high: "Yüksek güven seviyesi",
};

export function getAIRiskTone(level: AIOverallRiskLevel) {
  if (level === "low") return "border-mint/30 bg-mint/10 text-emerald-800";
  if (level === "medium") return "border-sun/40 bg-sun/15 text-amber-800";
  if (level === "high") return "border-coral/30 bg-coral/10 text-red-700";
  return "border-slate-300 bg-slate-100 text-slate-700";
}

export function createScoreExplanation(input: AIInfluencerRiskInput): AIScoreExplanation {
  const { account, disputes, metrics, reviews } = input;
  const publishedCount = reviews.filter((review) => review.wasPublished).length;
  const reportSharedCount = reviews.filter((review) => review.reportShared).length;
  const positiveCount = reviews.filter(
    (review) => review.satisfactionRating >= 4 && review.wouldWorkAgain,
  ).length;
  const verifiedEvidenceCount = reviews.filter(
    (review) => review.evidenceStatus === "admin_verified",
  ).length;
  const unresolvedDisputeCount = disputes.filter((dispute) =>
    ["reviewing", "partially_verified", "waiting_for_response"].includes(dispute.status),
  ).length;
  const engagementRate = metrics
    ? ((metrics.avgLikesLast12Posts + metrics.avgCommentsLast12Posts) /
        Math.max(metrics.followerCount, 1)) *
      100
    : undefined;

  const influentialSignals = [
    `${reviews.length} yayınlanmış yorum içinden ${publishedCount} deneyimde reklamın yayınlandığı işaretlenmiş.`,
    `${reviews.length} deneyim içinde ${reportSharedCount} kayıtta rapor veya istatistik paylaşımı görünüyor.`,
    `${positiveCount} deneyim olumlu memnuniyet ve tekrar çalışma sinyali taşıyor.`,
    `${verifiedEvidenceCount} deneyimde admin tarafından doğrulanmış kanıt var.`,
  ];

  if (unresolvedDisputeCount > 0) {
    influentialSignals.push(`${unresolvedDisputeCount} anlaşmazlık bildirimi hâlâ açık veya cevap bekliyor.`);
  }

  if (engagementRate !== undefined) {
    influentialSignals.push(`Manuel metriklere göre etkileşim oranı yaklaşık ${percent(engagementRate)}.`);
  }

  const missingDataRequests: string[] = [];

  if (!metrics?.hasInsightScreenshot) {
    missingDataRequests.push("Güncel insight ekranı veya kitle raporu talep edilmeli.");
  }

  if (metrics?.storyViews === undefined) {
    missingDataRequests.push("Güncel story görüntülenme ekranı istenmeli.");
  }

  if (reviews.length < 3) {
    missingDataRequests.push("Daha fazla kanıtlı reklam deneyimi beklenmeli.");
  }

  if (reportSharedCount < reviews.length) {
    missingDataRequests.push("Son kampanya raporlarının paylaşım düzeni netleştirilmeli.");
  }

  const advertiserWatchouts = [
    "Reklam paylaşım tarihi, formatı ve raporlama beklentisi yazılı netleştirilmeli.",
    "Ödeme ve iptal koşulları kampanya başlamadan önce kayıt altına alınmalı.",
  ];

  if (unresolvedDisputeCount > 0) {
    advertiserWatchouts.push("Açık anlaşmazlık bildirimlerinin güncel durumu kontrol edilmeli.");
  }

  if (engagementRate !== undefined && engagementRate < 1.2) {
    advertiserWatchouts.push("Takipçi sayısına göre etkileşim oranı düşük göründüğü için güncel performans kanıtı istenmeli.");
  }

  return {
    scoreSummary: `TrustAds Güven Skoru ${account.trustScore}/100; yayın, rapor paylaşımı, kanıt durumu, memnuniyet ve anlaşmazlık sinyalleri birlikte değerlendirildiği için bu seviyede görünüyor.`,
    influentialSignals,
    missingDataRequests:
      missingDataRequests.length > 0
        ? missingDataRequests
        : ["Mevcut mock veri setinde temel raporlama ve kitle kanıtları yeterli görünüyor."],
    advertiserWatchouts,
  };
}
