import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  BadgeCheck,
  BarChart3,
  CalendarDays,
  ChartNoAxesCombined,
  FileCheck2,
  FilePlus2,
  Handshake,
  MessageSquarePlus,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { AIAnalysisPanel } from "@/components/AIAnalysisPanel";
import { LegalNotice } from "@/components/LegalNotice";
import { MetricTile } from "@/components/MetricTile";
import { RiskBadge } from "@/components/RiskBadge";
import { ScoreCard } from "@/components/ScoreCard";
import { StatusBadge } from "@/components/StatusBadge";
import { disputeLabels, evidenceLabels } from "@/lib/constants";
import { formatCompactNumber, formatDate, percent } from "@/lib/format";
import {
  adAccounts,
  getAccountByUsername,
  getAudienceMetricsForAccount,
  getDisputesForAccount,
  getReviewsForAccount,
} from "@/lib/mock-data";
import { aiAnalysisEngine } from "@/lib/ai/ai-analysis-engine";
import { detectRiskSignals } from "@/lib/scoring";

export function generateStaticParams() {
  return adAccounts.map((account) => ({ username: account.username }));
}

export default async function AccountDetailPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const account = getAccountByUsername(username);

  if (!account) {
    notFound();
  }

  const accountReviews = getReviewsForAccount(account.id).filter(
    (review) => review.moderationStatus === "approved",
  );
  const accountDisputes = getDisputesForAccount(account.id);
  const metrics = getAudienceMetricsForAccount(account.id);
  const aiResult = await aiAnalysisEngine.analyzeAccount({
    account,
    reviews: accountReviews,
    disputes: accountDisputes,
    metrics,
  });
  const riskSignals = detectRiskSignals(account, accountReviews, metrics);
  const engagementRate = metrics
    ? ((metrics.avgLikesLast12Posts + metrics.avgCommentsLast12Posts) /
        Math.max(metrics.followerCount, 1)) *
      100
    : 0;
  const storyViewRate =
    metrics?.storyViews === undefined
      ? undefined
      : (metrics.storyViews / Math.max(metrics.followerCount, 1)) * 100;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="min-w-0 space-y-6">
          <div className="dashboard-panel p-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <RiskBadge level={account.riskLevel} />
                  {account.isClaimed ? (
                    <StatusBadge tone="green">Profil sahibi tarafından doğrulandı</StatusBadge>
                  ) : (
                    <StatusBadge>Profil sahiplenilmedi</StatusBadge>
                  )}
                </div>
                <h1 className="break-words text-4xl font-semibold text-ink">@{account.username}</h1>
                <p className="mt-2 text-base text-slate-600">{account.category}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:min-w-[360px]">
                <MetricTile
                  label="Takipçi"
                  value={formatCompactNumber(account.followerCount)}
                  detail="Manuel girilen metrik"
                />
                <MetricTile
                  label="Deneyim"
                  value={String(account.verifiedExperienceCount)}
                  detail="Doğrulanmış kayıt"
                />
                <MetricTile
                  label="Bildirim"
                  value={String(account.disputeCount)}
                  detail="İnceleme geçmişi"
                />
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <Link
                href={`/reviews/new?account=${account.username}`}
                className="btn-primary"
              >
                <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                Bu hesapla çalıştım, deneyim ekle
              </Link>
              <button className="btn-secondary">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                Bu profil benim, sahiplenmek istiyorum
              </button>
              <Link
                href="/audience-analysis"
                className="btn-secondary"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Premium analiz iste
              </Link>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <ScoreCard
              title="TrustAds Güven Skoru"
              score={account.trustScore}
              caption="Kanıtlı deneyim, teslimat ve açık bildirim sinyallerine göre."
              icon={ShieldCheck}
              tone="blue"
            />
            <ScoreCard
              title="Kitle Kalitesi Skoru"
              score={account.audienceQualityScore}
              caption="Manuel girilen etkileşim, hikaye ve kitle uyumu metriklerine göre."
              icon={Users}
              tone="green"
            />
            <ScoreCard
              title="Reklam Performansı Skoru"
              score={account.performanceScore}
              caption="Yayınlanma, rapor paylaşımı ve memnuniyet sinyallerine göre."
              icon={TrendingUp}
              tone="amber"
            />
          </div>

          <LegalNotice />

          <AIAnalysisPanel result={aiResult} />

          <div className="premium-card p-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-sun" aria-hidden="true" />
              <h2 className="text-xl font-semibold text-ink">Risk sinyalleri</h2>
            </div>
            <div className="mt-5 grid gap-3">
              {riskSignals.map((signal) => (
                <div key={signal} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 shadow-line">
                  {signal}
                </div>
              ))}
            </div>
          </div>

          <div className="premium-card p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-ink">Deneyimler</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Doğrulanmış ve doğrulanmamış reklam deneyimleri ayrı kanıt durumuyla gösterilir.
                </p>
              </div>
              <StatusBadge tone="blue">{accountReviews.length} kayıt</StatusBadge>
            </div>

            <div className="grid gap-4">
              {accountReviews.map((review) => (
                <article key={review.id} className="premium-card premium-card-hover p-5">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge tone={review.evidenceStatus === "admin_verified" ? "green" : "blue"}>
                          {evidenceLabels[review.evidenceStatus]}
                        </StatusBadge>
                        <StatusBadge tone={review.wasPublished ? "green" : "amber"}>
                          {review.wasPublished ? "Reklam yayınlandı" : "Yayın durumu inceleniyor"}
                        </StatusBadge>
                        <StatusBadge tone={review.reportShared ? "green" : "slate"}>
                          {review.reportShared ? "Rapor paylaşıldı" : "Rapor paylaşımı yok"}
                        </StatusBadge>
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-ink">
                        {review.campaignType} deneyimi
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{review.text}</p>
                    </div>
                    <div className="grid min-w-[240px] grid-cols-2 gap-3 text-sm">
                      <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 shadow-line">
                        <p className="text-xs text-slate-500">Tarih</p>
                        <p className="mt-1 font-semibold text-slate-900">{formatDate(review.campaignDate)}</p>
                      </div>
                      <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 shadow-line">
                        <p className="text-xs text-slate-500">Ödeme</p>
                        <p className="mt-1 font-semibold text-slate-900">{review.paymentRange}</p>
                      </div>
                      <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 shadow-line">
                        <p className="text-xs text-slate-500">Memnuniyet</p>
                        <p className="mt-1 font-semibold text-slate-900">{review.satisfactionRating}/5</p>
                      </div>
                      <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 shadow-line">
                        <p className="text-xs text-slate-500">Tekrar çalışma</p>
                        <p className="mt-1 font-semibold text-slate-900">
                          {review.wouldWorkAgain ? "Evet" : "Kararsız / Hayır"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="premium-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <Handshake className="h-5 w-5 text-trust" aria-hidden="true" />
              <h2 className="text-xl font-semibold text-ink">Anlaşmazlık bildirimleri</h2>
            </div>

            {accountDisputes.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600 shadow-line">
                Bu profil için açık anlaşmazlık bildirimi görünmüyor.
              </div>
            ) : (
              <div className="grid gap-4">
                {accountDisputes.map((dispute) => (
                  <article key={dispute.id} className="premium-card premium-card-hover p-5">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <h3 className="font-semibold text-ink">{dispute.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{dispute.summary}</p>
                      </div>
                      <StatusBadge tone="amber">{disputeLabels[dispute.status]}</StatusBadge>
                    </div>
                    <p className="mt-4 text-xs text-slate-500">
                      Son güncelleme: {formatDate(dispute.updatedAt)}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="min-w-0 space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="premium-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <ChartNoAxesCombined className="h-5 w-5 text-trust" aria-hidden="true" />
              <h2 className="text-xl font-semibold text-ink">Kitle metrikleri</h2>
            </div>
            {metrics ? (
              <div className="grid gap-3">
                <MetricTile label="Etkileşim oranı" value={percent(engagementRate)} />
                <MetricTile
                  label="Story görüntülenme oranı"
                  value={storyViewRate === undefined ? "Paylaşılmadı" : percent(storyViewRate)}
                />
                <MetricTile
                  label="Türkiye hedef kitle oranı"
                  value={
                    metrics.turkeyAudienceRate === undefined
                      ? "Paylaşılmadı"
                      : percent(metrics.turkeyAudienceRate)
                  }
                />
                <MetricTile
                  label="Insight ekranı"
                  value={metrics.hasInsightScreenshot ? "Var" : "Yok"}
                  detail="Kanıt durumu moderasyonda değerlendirilebilir."
                />
              </div>
            ) : (
              <p className="text-sm text-slate-600">Kitle verisi henüz girilmedi.</p>
            )}
          </div>

          <div className="premium-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <FileCheck2 className="h-5 w-5 text-trust" aria-hidden="true" />
              <h2 className="text-xl font-semibold text-ink">İnceleme özeti</h2>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-mint" aria-hidden="true" />
                {account.verifiedExperienceCount} kanıtlı reklam deneyimi
              </p>
              <p className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-trust" aria-hidden="true" />
                Son güncelleme {formatDate(account.updatedAt)}
              </p>
              <p className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-sun" aria-hidden="true" />
                Skorlar platforma girilen verilerle oluşur
              </p>
            </div>
          </div>

          <Link
            href="/reviews/new"
            className="btn-primary rounded-lg p-5"
          >
            <FilePlus2 className="h-5 w-5" aria-hidden="true" />
            Yeni deneyim ekle
          </Link>
        </aside>
      </div>
    </section>
  );
}
