"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  BrainCircuit,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Lightbulb,
  ShieldQuestion,
  Sparkles,
} from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { StatusBadge } from "@/components/StatusBadge";
import type { AIAccountAnalysisResult } from "@/lib/ai/ai-types";
import { aiConfidenceLabels, aiRiskLabels, getAIRiskTone } from "@/lib/ai/risk-explainer";
import { cn } from "@/lib/format";

export function AIAnalysisPanel({ result }: { result: AIAccountAnalysisResult }) {
  const [showDecisionHelper, setShowDecisionHelper] = useState(false);
  const { advertiserSummary, analysis, scoreExplanation } = result;
  const hasVeryLimitedData =
    analysis.overallRiskLevel === "unknown" && analysis.confidenceLevel === "low";

  return (
    <section className="premium-card p-6">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
        <div>
          <div className="icon-surface mb-4">
            <BrainCircuit className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-trust">AI Analysis Engine</p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">AI Reklam Güven Analizi</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
            Bu analiz, platformdaki deneyimler, kanıt durumu ve girilen metrikler üzerinden
            oluşturulan bilgilendirme amaçlı risk değerlendirmesidir. Kesin hüküm değildir.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
              getAIRiskTone(analysis.overallRiskLevel),
            )}
          >
            {aiRiskLabels[analysis.overallRiskLevel]}
          </span>
          <StatusBadge tone="blue">{aiConfidenceLabels[analysis.confidenceLevel]}</StatusBadge>
        </div>
      </div>

      {hasVeryLimitedData ? (
        <div className="mt-6">
          <EmptyState
            icon={ShieldQuestion}
            title="AI analizi için yeterli veri bulunmuyor."
            description="Bu profil için daha fazla kanıtlı deneyim, güncel kitle metriği ve kampanya raporu eklendiğinde analiz güven seviyesi artar."
          />
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <AISummaryCard
          icon={ShieldQuestion}
          title="Güven Özeti"
          description={analysis.trustSummary}
        />
        <AISummaryCard
          icon={FileSearch}
          title="Kitle Kalitesi Özeti"
          description={analysis.audienceQualitySummary}
        />
        <AISummaryCard
          icon={ClipboardCheck}
          title="Performans Özeti"
          description={analysis.performanceSummary}
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <AIListCard
          icon={CheckCircle2}
          title="Pozitif Sinyaller"
          items={analysis.positiveSignals}
          emptyText="Pozitif sinyal için yeterli kayıt yok."
          tone="green"
        />
        <AIListCard
          icon={AlertTriangle}
          title="Risk Sinyalleri"
          items={analysis.riskSignals}
          emptyText="Belirgin ek risk sinyali görünmüyor."
          tone="amber"
        />
        <AIListCard
          icon={FileSearch}
          title="Eksik Veri Uyarıları"
          items={analysis.missingDataWarnings}
          emptyText="Temel veri alanları dolu görünüyor."
          tone="blue"
        />
        <AIListCard
          icon={Lightbulb}
          title="Reklam Vermeden Önce Önerilen Kontroller"
          items={analysis.recommendedActions}
          emptyText="Ek öneri bulunmuyor."
          tone="blue"
        />
      </div>

      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-5 shadow-line">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-trust" aria-hidden="true" />
          <h3 className="font-semibold text-ink">AI skor açıklaması</h3>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-700">{scoreExplanation.scoreSummary}</p>
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          <MiniList title="Etkili sinyaller" items={scoreExplanation.influentialSignals} />
          <MiniList title="İstenebilecek veriler" items={scoreExplanation.missingDataRequests} />
          <MiniList title="Dikkat noktaları" items={scoreExplanation.advertiserWatchouts} />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-slate-600">{analysis.legalDisclaimer}</p>
        <button
          type="button"
          onClick={() => setShowDecisionHelper((current) => !current)}
          className="btn-primary shrink-0 animate-pulse-glow"
        >
          <BrainCircuit className="h-4 w-4" aria-hidden="true" />
          AI ile Reklam Riskini Yorumla
        </button>
      </div>

      {showDecisionHelper ? (
        <div className="mt-5 rounded-lg border border-blue-200 bg-skyline p-5 shadow-soft">
          <h3 className="text-lg font-semibold text-ink">Reklam veren karar yardımcısı</h3>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <MiniList
              title="Bu hesapla çalışmadan önce istenmesi gerekenler"
              items={analysis.recommendedActions}
            />
            <MiniList
              title="Dikkat edilmesi gerekenler"
              items={
                scoreExplanation.advertiserWatchouts.length > 0
                  ? scoreExplanation.advertiserWatchouts
                  : analysis.riskSignals
              }
            />
          </div>
          <div className="mt-4 rounded-lg bg-white p-4 text-sm leading-6 text-slate-700 shadow-line">
            <p className="font-semibold text-ink">Genel yorum</p>
            <p className="mt-2">{advertiserSummary}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function AISummaryCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <article className="premium-card premium-card-hover p-5">
      <Icon className="h-5 w-5 text-trust" aria-hidden="true" />
      <h3 className="mt-4 font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}

function AIListCard({
  icon: Icon,
  title,
  items,
  emptyText,
  tone,
}: {
  icon: LucideIcon;
  title: string;
  items: string[];
  emptyText: string;
  tone: "green" | "amber" | "blue";
}) {
  const iconTone = {
    green: "text-mint",
    amber: "text-sun",
    blue: "text-trust",
  }[tone];

  return (
    <article className="premium-card premium-card-hover p-5">
      <div className="flex items-center gap-2">
        <Icon className={cn("h-5 w-5", iconTone)} aria-hidden="true" />
        <h3 className="font-semibold text-ink">{title}</h3>
      </div>
      <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
        {(items.length > 0 ? items : [emptyText]).map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-trust" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function MiniList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-line">
      <p className="text-sm font-semibold text-ink">{title}</p>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-trust" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
