"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Calculator, CheckCircle2, LineChart, ShieldAlert } from "lucide-react";
import { LegalNotice } from "@/components/LegalNotice";
import { MetricTile } from "@/components/MetricTile";
import { ScoreCard } from "@/components/ScoreCard";
import { StatusBadge } from "@/components/StatusBadge";
import { percent } from "@/lib/format";
import { calculateAudienceQualityScore } from "@/lib/scoring";
import type { AudienceMetricSnapshot } from "@/lib/types";

type MetricForm = {
  followerCount: number;
  avgLikesLast12Posts: number;
  avgCommentsLast12Posts: number;
  storyViews: number | "";
  last30DayGrowth: number | "";
  turkeyAudienceRate: number | "";
  hasInsightScreenshot: boolean;
  advertiserConversionSignal: "weak" | "limited" | "healthy";
};

const defaultMetrics: MetricForm = {
  followerCount: 85000,
  avgLikesLast12Posts: 1420,
  avgCommentsLast12Posts: 44,
  storyViews: 2400,
  last30DayGrowth: 6100,
  turkeyAudienceRate: 68,
  hasInsightScreenshot: true,
  advertiserConversionSignal: "limited",
};

export function AudienceAnalysisClient() {
  const [metrics, setMetrics] = useState<MetricForm>(defaultMetrics);

  const snapshot = useMemo<AudienceMetricSnapshot>(
    () => ({
      id: "manual_preview",
      accountId: "manual",
      followerCount: metrics.followerCount,
      avgLikesLast12Posts: metrics.avgLikesLast12Posts,
      avgCommentsLast12Posts: metrics.avgCommentsLast12Posts,
      storyViews: metrics.storyViews === "" ? undefined : metrics.storyViews,
      last30DayGrowth: metrics.last30DayGrowth === "" ? undefined : metrics.last30DayGrowth,
      turkeyAudienceRate: metrics.turkeyAudienceRate === "" ? undefined : metrics.turkeyAudienceRate,
      hasInsightScreenshot: metrics.hasInsightScreenshot,
      advertiserConversionSignal: metrics.advertiserConversionSignal,
      createdAt: new Date().toISOString(),
    }),
    [metrics],
  );

  const score = calculateAudienceQualityScore(snapshot);
  const engagementRate =
    ((snapshot.avgLikesLast12Posts + snapshot.avgCommentsLast12Posts) /
      Math.max(snapshot.followerCount, 1)) *
    100;
  const storyViewRate =
    snapshot.storyViews === undefined
      ? undefined
      : (snapshot.storyViews / Math.max(snapshot.followerCount, 1)) * 100;
  const growthRate =
    snapshot.last30DayGrowth === undefined
      ? undefined
      : (snapshot.last30DayGrowth / Math.max(snapshot.followerCount, 1)) * 100;
  const signals = buildAudienceSignals(snapshot, engagementRate, storyViewRate, growthRate);

  function updateNumber(key: keyof MetricForm, value: string) {
    setMetrics((current) => ({
      ...current,
      [key]: value === "" ? "" : Number(value),
    }));
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="dashboard-panel p-6">
            <div className="icon-surface mb-5">
              <Calculator className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="text-3xl font-semibold text-ink">Kitle kalitesi risk analizi</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Bu modül yalnızca manuel girilen metriklerle çalışır ve bilgilendirme amaçlı risk
              sinyali üretir.
            </p>
          </div>
          <LegalNotice text="Bu analiz kesin tespit değildir. Sonuçlar, girilen metriklerin tutarlılığına göre oluşan bilgilendirme amaçlı kitle kalitesi risk göstergesidir." />
        </aside>

        <div className="grid gap-6">
          <div className="premium-card p-6">
            <h2 className="text-xl font-semibold text-ink">Manuel metrikler</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <NumberInput
                label="Takipçi sayısı"
                value={metrics.followerCount}
                onChange={(value) => updateNumber("followerCount", value)}
              />
              <NumberInput
                label="Son 12 post ortalama beğeni"
                value={metrics.avgLikesLast12Posts}
                onChange={(value) => updateNumber("avgLikesLast12Posts", value)}
              />
              <NumberInput
                label="Son 12 post ortalama yorum"
                value={metrics.avgCommentsLast12Posts}
                onChange={(value) => updateNumber("avgCommentsLast12Posts", value)}
              />
              <NumberInput
                label="Story görüntülenme sayısı"
                value={metrics.storyViews}
                optional
                onChange={(value) => updateNumber("storyViews", value)}
              />
              <NumberInput
                label="Son 30 gün takipçi artışı"
                value={metrics.last30DayGrowth}
                optional
                onChange={(value) => updateNumber("last30DayGrowth", value)}
              />
              <NumberInput
                label="Türkiye hedef kitle oranı"
                value={metrics.turkeyAudienceRate}
                optional
                suffix="%"
                onChange={(value) => updateNumber("turkeyAudienceRate", value)}
              />

              <label className="flex min-h-[76px] items-center justify-between gap-4 rounded-lg border border-slate-200 p-4">
                <span>
                  <span className="block text-sm font-semibold text-slate-800">
                    Influencer insight ekran görüntüsü var mı?
                  </span>
                  <span className="mt-1 block text-sm text-slate-500">Kanıt durumunu güçlendiren sinyal.</span>
                </span>
                <input
                  type="checkbox"
                  checked={metrics.hasInsightScreenshot}
                  onChange={(event) =>
                    setMetrics((current) => ({
                      ...current,
                      hasInsightScreenshot: event.target.checked,
                    }))
                  }
                  className="h-5 w-5 rounded border-slate-300 text-trust"
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-slate-800">
                  Reklam verenlerden gelen dönüş performansı
                </span>
                <select
                  value={metrics.advertiserConversionSignal}
                  onChange={(event) =>
                    setMetrics((current) => ({
                      ...current,
                      advertiserConversionSignal: event.target.value as MetricForm["advertiserConversionSignal"],
                    }))
                  }
                className="input-premium mt-2 h-12 w-full rounded-lg px-4"
                >
                  <option value="weak">Zayıf sinyal</option>
                  <option value="limited">Sınırlı veri</option>
                  <option value="healthy">Sağlıklı sinyal</option>
                </select>
              </label>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[0.72fr_1.28fr]">
            <ScoreCard
              title="Kitle Kalitesi Skoru"
              score={score}
              caption="0-100 arasında, girilen metriklere göre oluşan risk göstergesi."
              icon={LineChart}
              tone={score >= 72 ? "green" : score >= 52 ? "amber" : "coral"}
            />

            <div className="premium-card p-6">
              <div className="mb-5 flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-sun" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-ink">Risk sinyalleri</h2>
              </div>
              <div className="grid gap-3">
                {signals.map((signal) => (
                  <div key={signal} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                    {signal}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <MetricTile label="Engagement rate" value={percent(engagementRate)} />
            <MetricTile
              label="Story view rate"
              value={storyViewRate === undefined ? "Paylaşılmadı" : percent(storyViewRate)}
            />
            <MetricTile
              label="Growth rate"
              value={growthRate === undefined ? "Paylaşılmadı" : percent(growthRate)}
            />
          </div>

          <div className="premium-card p-5">
            <div className="flex gap-3 text-sm leading-6 text-slate-600">
              <ShieldAlert className="mt-1 h-5 w-5 shrink-0 text-trust" aria-hidden="true" />
              <p>
                MVP, Instagram verilerini otomatik çekmez. Metrikler reklam veren veya profil
                sahibi tarafından manuel girilir; ileride yalnızca izinli resmi API akışları için
                genişletilebilir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NumberInput({
  label,
  value,
  optional,
  suffix,
  onChange,
}: {
  label: string;
  value: number | "";
  optional?: boolean;
  suffix?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-center justify-between text-sm font-semibold text-slate-800">
        {label}
        {optional ? <span className="text-xs font-medium text-slate-500">Opsiyonel</span> : null}
      </span>
      <div className="relative mt-2">
        <input
          type="number"
          min="0"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="input-premium h-12 w-full rounded-lg px-4"
        />
        {suffix ? (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-500">
            {suffix}
          </span>
        ) : null}
      </div>
    </label>
  );
}

function buildAudienceSignals(
  metrics: AudienceMetricSnapshot,
  engagementRate: number,
  storyViewRate?: number,
  growthRate?: number,
) {
  const signals: string[] = [];

  if (engagementRate < 1.2) {
    signals.push("Takipçi sayısına göre etkileşim düşük görünüyor.");
  }
  if (storyViewRate !== undefined && storyViewRate < 1.6) {
    signals.push("Story görüntülenme oranı takipçi sayısına göre düşük görünüyor.");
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

  if (signals.length === 0) {
    signals.push("Girilen metriklerde belirgin ek risk sinyali görünmüyor.");
  }

  return signals;
}
