"use client";

import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Ban,
  CheckCircle2,
  FileCheck2,
  Gauge,
  History,
  MessageSquareWarning,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Wand2,
  XCircle,
} from "lucide-react";
import { MetricTile } from "@/components/MetricTile";
import { StatusBadge } from "@/components/StatusBadge";
import { getMockReviewModerationResult } from "@/lib/ai/mock-ai-provider";
import type { AIReviewModerationResult } from "@/lib/ai/ai-types";
import { disputeLabels, evidenceLabels, moderationLabels } from "@/lib/constants";
import { cn, formatDate } from "@/lib/format";
import {
  accountClaims,
  adAccounts,
  disputes,
  evidenceItems,
  reviews,
} from "@/lib/mock-data";
import type { DisputeStatus } from "@/lib/types";

type TabId = "reviews" | "evidence" | "disputes" | "claims" | "scoring" | "words";

const tabs: Array<{ id: TabId; label: string; icon: typeof MessageSquareWarning }> = [
  { id: "reviews", label: "Bekleyen yorumlar", icon: MessageSquareWarning },
  { id: "evidence", label: "Bekleyen kanıtlar", icon: FileCheck2 },
  { id: "disputes", label: "Anlaşmazlıklar", icon: ShieldCheck },
  { id: "claims", label: "Profil talepleri", icon: UserCheck },
  { id: "scoring", label: "Skor ayarları", icon: SlidersHorizontal },
  { id: "words", label: "Yasaklı kelimeler", icon: Ban },
];

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState<TabId>("reviews");
  const [log, setLog] = useState("Son işlem bekleniyor.");
  const [weights, setWeights] = useState({
    trust: 45,
    audience: 30,
    performance: 25,
  });

  const pendingReviews = useMemo(
    () =>
      reviews.filter((review) =>
        ["pending", "moderation_required"].includes(review.moderationStatus),
      ),
    [],
  );
  const pendingReviewItems = useMemo(
    () =>
      pendingReviews.map((review) => ({
        review,
        aiModeration: getMockReviewModerationResult({
          text: review.text,
          hasEvidence: review.evidenceStatus !== "none",
        }),
      })),
    [pendingReviews],
  );
  const pendingEvidence = evidenceItems.filter((item) => item.status === "uploaded");
  const activeDisputes = disputes.filter((dispute) => dispute.status !== "resolved");
  const pendingClaims = accountClaims.filter((claim) => claim.status === "pending");

  function accountLabel(accountId: string) {
    const account = adAccounts.find((item) => item.id === accountId);
    return account ? `@${account.username}` : "Bilinmeyen profil";
  }

  function record(action: string) {
    setLog(`${action} işlemi mock panelde kaydedildi.`);
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-semibold text-trust">Operasyon paneli</p>
          <h1 className="mt-2 text-4xl font-semibold text-ink">TrustAds Admin</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
            Yorum, kanıt, anlaşmazlık ve profil sahiplenme süreçlerini tek yerden incelemek için
            hazırlanmış MVP admin yüzeyi.
          </p>
        </div>
        <div className="premium-card p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <History className="h-4 w-4 text-trust" aria-hidden="true" />
            İşlem günlüğü
          </div>
          <p className="mt-2 text-sm text-slate-600">{log}</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="grid gap-3">
            <MetricTile label="Yorum" value={String(pendingReviews.length)} detail="İnceleme bekliyor" />
            <MetricTile label="Kanıt" value={String(pendingEvidence.length)} detail="Doğrulama bekliyor" />
            <MetricTile label="Bildirim" value={String(activeDisputes.length)} detail="Açık süreç" />
          </div>

          <nav className="premium-card grid gap-2 p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "focus-ring flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold transition",
                  activeTab === tab.id
                    ? "bg-navy text-white"
                    : "text-slate-700 hover:bg-slate-50 hover:text-navy",
                )}
              >
                <tab.icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="premium-card p-6">
          {activeTab === "reviews" ? (
            <Panel title="Bekleyen yorumlar" icon={MessageSquareWarning}>
              {pendingReviewItems.map(({ aiModeration, review }) => (
                <QueueItem
                  key={review.id}
                  title={`${accountLabel(review.accountId)} - ${review.campaignType}`}
                  description={review.text}
                  meta={`${formatDate(review.createdAt)} · ${review.paymentRange}`}
                  badges={[
                    moderationLabels[review.moderationStatus],
                    evidenceLabels[review.evidenceStatus],
                  ]}
                  actions={[
                    ["Onayla", CheckCircle2, () => record("Yorumu onayla")],
                    ["Reddet", XCircle, () => record("Yorumu reddet")],
                    ["Düzenleme iste", Settings2, () => record("Düzenleme iste")],
                    ["Önerilen metni kullan", Wand2, () => record("AI önerilen tarafsız metni kullan")],
                  ]}
                  aiModeration={aiModeration}
                />
              ))}
            </Panel>
          ) : null}

          {activeTab === "evidence" ? (
            <Panel title="Bekleyen kanıtlar" icon={FileCheck2}>
              {pendingEvidence.map((item) => (
                <QueueItem
                  key={item.id}
                  title={item.fileName}
                  description="Dosya özel veri gizleme ve deneyimle ilişki açısından incelenir."
                  meta={`${item.fileType} · ${formatDate(item.uploadedAt)}`}
                  badges={[evidenceLabels[item.status], "Kanıt incelemesi bekleniyor"]}
                  actions={[["Kanıtı doğrula", BadgeCheck, () => record("Kanıtı doğrula")]]}
                />
              ))}
            </Panel>
          ) : null}

          {activeTab === "disputes" ? (
            <Panel title="Anlaşmazlıklar" icon={ShieldCheck}>
              {activeDisputes.map((dispute) => (
                <div key={dispute.id} className="rounded-lg border border-slate-200 p-5">
                  <div className="flex flex-col justify-between gap-4 md:flex-row">
                    <div>
                      <h3 className="font-semibold text-ink">
                        {accountLabel(dispute.accountId)} - {dispute.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{dispute.summary}</p>
                      <p className="mt-3 text-xs text-slate-500">
                        Son güncelleme {formatDate(dispute.updatedAt)}
                      </p>
                    </div>
                    <StatusBadge tone="amber">{disputeLabels[dispute.status]}</StatusBadge>
                  </div>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <select
                      defaultValue={dispute.status}
                      onChange={(event) =>
                        record(`Anlaşmazlık durumunu ${disputeLabels[event.target.value as DisputeStatus]} olarak değiştir`)
                      }
                      className="input-premium h-11 rounded-full px-4"
                    >
                      {Object.entries(disputeLabels).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => record("Hesap için manuel not ekle")}
                      className="btn-secondary px-4 py-2"
                    >
                      Manuel not ekle
                    </button>
                  </div>
                </div>
              ))}
            </Panel>
          ) : null}

          {activeTab === "claims" ? (
            <Panel title="Profil sahiplenme talepleri" icon={UserCheck}>
              {pendingClaims.map((claim) => (
                <QueueItem
                  key={claim.id}
                  title={accountLabel(claim.accountId)}
                  description={`${claim.requesterName} profil sahipliği için doğrulama talebi oluşturdu.`}
                  meta={`${claim.requesterEmail} · ${formatDate(claim.createdAt)}`}
                  badges={["Profil sahiplenme talebi", "Cevap bekliyor"]}
                  actions={[
                    ["Onayla", CheckCircle2, () => record("Profil sahiplenme talebini onayla")],
                    ["Reddet", XCircle, () => record("Profil sahiplenme talebini reddet")],
                  ]}
                />
              ))}
            </Panel>
          ) : null}

          {activeTab === "scoring" ? (
            <Panel title="Skor ayarları" icon={Gauge}>
              <div className="grid gap-5">
                <WeightSlider
                  label="TrustAds güven ağırlığı"
                  value={weights.trust}
                  onChange={(value) => setWeights((current) => ({ ...current, trust: value }))}
                />
                <WeightSlider
                  label="Kitle kalitesi ağırlığı"
                  value={weights.audience}
                  onChange={(value) => setWeights((current) => ({ ...current, audience: value }))}
                />
                <WeightSlider
                  label="Performans ağırlığı"
                  value={weights.performance}
                  onChange={(value) => setWeights((current) => ({ ...current, performance: value }))}
                />
                <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                  Toplam ağırlık: {weights.trust + weights.audience + weights.performance}. MVP bu
                  değeri admin notu olarak kaydeder.
                </div>
                <button
                  type="button"
                  onClick={() => record("Skor ağırlıklarını güncelle")}
                  className="btn-primary w-fit"
                >
                  Ağırlıkları güncelle
                </button>
              </div>
            </Panel>
          ) : null}

          {activeTab === "words" ? (
            <Panel title="Yasaklı kelimeler" icon={Ban}>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ["Kesin suçlama kalıpları", "7 hassas ifade aktif"],
                  ["Hakaret ve küçük düşürücü dil", "Otomatik inceleme aktif"],
                  ["Özel veri paylaşımı", "Maskeleme uyarısı aktif"],
                ].map(([title, detail]) => (
                  <div key={title} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                    <p className="font-semibold text-ink">{title}</p>
                    <p className="mt-2 text-sm text-slate-600">{detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-lg border border-sky-200 bg-skyline p-4 text-sm leading-6 text-slate-700">
                Hassas ifadeler panelde kategori olarak gösterilir; kullanıcıya açık yüzeylerde
                örneklenmez. Eşleşen yorumlar otomatik olarak moderasyon durumuna alınır.
              </div>
              <button
                type="button"
                onClick={() => record("Yasaklı kelime ayarlarını güncelle")}
                className="btn-primary mt-5"
              >
                Ayarları güncelle
              </button>
            </Panel>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function Panel({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof MessageSquareWarning;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-skyline text-trust">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-semibold text-ink">{title}</h2>
      </div>
      <div className="grid gap-4">{children}</div>
    </div>
  );
}

function QueueItem({
  title,
  description,
  meta,
  badges,
  actions,
  aiModeration,
}: {
  title: string;
  description: string;
  meta: string;
  badges: string[];
  actions: Array<[string, typeof CheckCircle2, () => void]>;
  aiModeration?: AIReviewModerationResult;
}) {
  const aiTone =
    aiModeration?.moderationStatus === "safe"
      ? "green"
      : aiModeration?.moderationStatus === "risky"
        ? "red"
        : "amber";
  const aiLabel =
    aiModeration?.moderationStatus === "safe"
      ? "Güvenli"
      : aiModeration?.moderationStatus === "risky"
        ? "Riskli metin"
        : "İnceleme gerekli";

  return (
    <article className="premium-card premium-card-hover p-5">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div>
          <h3 className="font-semibold text-ink">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          <p className="mt-3 text-xs text-slate-500">{meta}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <StatusBadge key={badge} tone="blue">
                {badge}
              </StatusBadge>
            ))}
          </div>
          {aiModeration ? (
            <div className="mt-4 rounded-lg border border-blue-200 bg-skyline p-4 shadow-line">
              <div className="flex flex-wrap items-center gap-2">
                <Sparkles className="h-4 w-4 text-trust" aria-hidden="true" />
                <p className="text-sm font-semibold text-ink">AI moderasyon önerisi</p>
                <StatusBadge tone={aiTone}>{aiLabel}</StatusBadge>
              </div>
              <div className="mt-3 grid gap-3 text-sm leading-6 text-slate-700 md:grid-cols-2">
                <div>
                  <p className="font-semibold text-ink">Tespit edilen sorunlar</p>
                  <p className="mt-1">
                    {aiModeration.detectedIssues.length > 0
                      ? aiModeration.detectedIssues.join(", ")
                      : "Belirgin sorun görünmüyor."}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-ink">AI önerilen tarafsız metin</p>
                  <p className="mt-1">{aiModeration.suggestedRewrite || description}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{aiModeration.explanation}</p>
            </div>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2 lg:justify-end">
          {actions.map(([label, Icon, onClick]) => (
            <button
              key={label}
              type="button"
              onClick={onClick}
              className="btn-secondary px-4 py-2"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

function WeightSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block rounded-lg border border-slate-200 p-4">
      <span className="flex items-center justify-between gap-4 text-sm font-semibold text-slate-800">
        {label}
        <span>{value}%</span>
      </span>
      <input
        type="range"
        min="0"
        max="70"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-4 w-full accent-trust"
      />
    </label>
  );
}
