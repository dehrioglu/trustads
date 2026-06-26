"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileUp,
  MessageSquareText,
  ShieldAlert,
  Star,
  Wand2,
} from "lucide-react";
import { LegalNotice } from "@/components/LegalNotice";
import { StatusBadge } from "@/components/StatusBadge";
import {
  campaignTypes,
  evidencePrivacyWarning,
  neutralReviewRules,
  paymentRanges,
} from "@/lib/constants";
import { getMockReviewModerationResult } from "@/lib/ai/mock-ai-provider";
import { sanitizeReviewText } from "@/lib/scoring";
import type { CampaignType, ModerationStatus, PaymentRange } from "@/lib/types";

type FormState = {
  username: string;
  advertiserName: string;
  campaignDate: string;
  campaignType: CampaignType;
  paymentRange: PaymentRange;
  wasPublished: string;
  wasOnTime: string;
  reportShared: string;
  dmCount: string;
  saleCount: string;
  satisfactionRating: 1 | 2 | 3 | 4 | 5;
  wouldWorkAgain: string;
  text: string;
};

const initialForm = (initialAccount: string): FormState => ({
  username: initialAccount ? initialAccount.replace("@", "") : "",
  advertiserName: "",
  campaignDate: "",
  campaignType: "Story",
  paymentRange: "0-1000 TL",
  wasPublished: "",
  wasOnTime: "",
  reportShared: "",
  dmCount: "",
  saleCount: "",
  satisfactionRating: 3,
  wouldWorkAgain: "",
  text: "",
});

export function ReviewForm({ initialAccount }: { initialAccount: string }) {
  const [form, setForm] = useState<FormState>(() => initialForm(initialAccount));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedStatus, setSubmittedStatus] = useState<ModerationStatus | null>(null);
  const [sanitizedText, setSanitizedText] = useState("");

  const aiModeration = useMemo(
    () =>
      getMockReviewModerationResult({
        text: form.text,
        hasEvidence: false,
        accountUsername: form.username,
      }),
    [form.text, form.username],
  );
  const aiNeedsReview = aiModeration.moderationStatus !== "safe";

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function validate() {
    const nextErrors: Record<string, string> = {};

    if (!form.username.trim()) nextErrors.username = "Instagram kullanıcı adı gereklidir.";
    if (!form.advertiserName.trim()) nextErrors.advertiserName = "Reklam veren adı gereklidir.";
    if (!form.campaignDate) nextErrors.campaignDate = "Reklam tarihi seçilmelidir.";
    if (!form.wasPublished) nextErrors.wasPublished = "Yayın durumu seçilmelidir.";
    if (!form.wasOnTime) nextErrors.wasOnTime = "Zamanlama durumu seçilmelidir.";
    if (!form.reportShared) nextErrors.reportShared = "Rapor paylaşımı seçilmelidir.";
    if (!form.wouldWorkAgain) nextErrors.wouldWorkAgain = "Tekrar çalışma tercihi seçilmelidir.";
    if (form.text.trim().length < 20) {
      nextErrors.text = "Açıklama en az 20 karakter olmalıdır.";
    }
    if (aiNeedsReview) {
      nextErrors.text =
        "Yorumunuz doğrudan suçlama veya hakaret içerebilir. TrustAds yalnızca tarafsız, kanıta dayalı deneyimleri yayınlar.";
    }

    setErrors(nextErrors);
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    const sanitized = sanitizeReviewText(form.text);

    setSanitizedText(sanitized);

    if (Object.keys(nextErrors).some((key) => key !== "text") || form.text.trim().length < 20) {
      setSubmittedStatus(null);
      return;
    }

    setSubmittedStatus(aiNeedsReview ? "moderation_required" : "pending");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="dashboard-panel p-6">
            <div className="icon-surface mb-5">
              <MessageSquareText className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="text-3xl font-semibold text-ink">Reklam deneyimi ekle</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Deneyimler moderasyondan geçer ve kanıt durumu ayrı gösterilir. Amaç tarafsız,
              kanıtlanabilir iş birliği geçmişi oluşturmaktır.
            </p>
          </div>

          <LegalNotice text="Yorumlar doğrudan yayına alınmaz. Hakaret, kesin suçlama ve özel veri içeren metinler inceleme sürecine alınır." />

          <div className="premium-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-trust" aria-hidden="true" />
              <h2 className="font-semibold text-ink">Yorum kuralları</h2>
            </div>
            <ul className="space-y-3 text-sm leading-6 text-slate-600">
              {neutralReviewRules.map((rule) => (
                <li key={rule} className="flex gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="premium-card p-6">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Instagram kullanıcı adı" error={errors.username}>
              <input
                value={form.username}
                onChange={(event) => updateField("username", event.target.value)}
                placeholder="ornek_sayfa"
                className="input-premium h-12 w-full rounded-lg px-4"
              />
            </Field>

            <Field label="Reklam veren kişi/marka adı" error={errors.advertiserName}>
              <input
                value={form.advertiserName}
                onChange={(event) => updateField("advertiserName", event.target.value)}
                placeholder="Marka adı"
                className="input-premium h-12 w-full rounded-lg px-4"
              />
            </Field>

            <Field label="Reklam tarihi" error={errors.campaignDate}>
              <input
                type="date"
                value={form.campaignDate}
                onChange={(event) => updateField("campaignDate", event.target.value)}
                className="input-premium h-12 w-full rounded-lg px-4"
              />
            </Field>

            <Field label="Reklam türü">
              <select
                value={form.campaignType}
                onChange={(event) => updateField("campaignType", event.target.value as CampaignType)}
                className="input-premium h-12 w-full rounded-lg px-4"
              >
                {campaignTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Ödeme aralığı">
              <select
                value={form.paymentRange}
                onChange={(event) => updateField("paymentRange", event.target.value as PaymentRange)}
                className="input-premium h-12 w-full rounded-lg px-4"
              >
                {paymentRanges.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </Field>

            <ChoiceField
              label="Reklam zamanında yayınlandı mı?"
              value={form.wasOnTime}
              error={errors.wasOnTime}
              onChange={(value) => updateField("wasOnTime", value)}
            />

            <ChoiceField
              label="Reklam yayınlandı mı?"
              value={form.wasPublished}
              error={errors.wasPublished}
              onChange={(value) => updateField("wasPublished", value)}
            />

            <ChoiceField
              label="Reklam sonrası rapor/istatistik paylaşıldı mı?"
              value={form.reportShared}
              error={errors.reportShared}
              onChange={(value) => updateField("reportShared", value)}
            />

            <Field label="Gelen DM sayısı" hint="Opsiyonel">
              <input
                inputMode="numeric"
                value={form.dmCount}
                onChange={(event) => updateField("dmCount", event.target.value)}
                placeholder="Örn. 24"
                className="input-premium h-12 w-full rounded-lg px-4"
              />
            </Field>

            <Field label="Satış sayısı" hint="Opsiyonel">
              <input
                inputMode="numeric"
                value={form.saleCount}
                onChange={(event) => updateField("saleCount", event.target.value)}
                placeholder="Örn. 5"
                className="input-premium h-12 w-full rounded-lg px-4"
              />
            </Field>

            <Field label="Memnuniyet puanı">
              <div className="flex h-12 items-center gap-2 rounded-lg border border-slate-200 px-3">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => updateField("satisfactionRating", rating as 1 | 2 | 3 | 4 | 5)}
                    className="focus-ring rounded-full p-1 text-sun"
                    aria-label={`${rating} puan`}
                  >
                    <Star
                      className={rating <= form.satisfactionRating ? "h-6 w-6 fill-current" : "h-6 w-6"}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </Field>

            <ChoiceField
              label="Tekrar çalışır mısınız?"
              value={form.wouldWorkAgain}
              error={errors.wouldWorkAgain}
              onChange={(value) => updateField("wouldWorkAgain", value)}
            />
          </div>

          <div className="mt-5">
            <Field label="Kanıt yükleme alanı">
              <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5 shadow-line">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex gap-3">
                    <FileUp className="mt-1 h-5 w-5 text-trust" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Ekran görüntüsü veya rapor dosyası</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{evidencePrivacyWarning}</p>
                    </div>
                  </div>
                  <input
                    type="file"
                    className="focus-ring w-full text-sm text-slate-600 file:mr-4 file:rounded-full file:border-0 file:bg-trust file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white sm:w-auto"
                  />
                </div>
              </div>
            </Field>
          </div>

          <div className="mt-5">
            <Field label="Açıklama alanı" error={errors.text}>
              <textarea
                value={form.text}
                onChange={(event) => updateField("text", event.target.value)}
                rows={6}
                placeholder="Yayın zamanı, rapor paylaşımı, kanıt durumu ve performans çıktısını tarafsız şekilde anlatın."
                className="input-premium w-full rounded-lg px-4 py-3 leading-6"
              />
            </Field>
            {aiNeedsReview ? (
              <div className="mt-3 flex gap-2 rounded-lg border border-sun/40 bg-sun/15 p-4 text-sm leading-6 text-amber-900 shadow-line">
                <AlertCircle className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold">
                    Yorumunuz doğrudan suçlama veya hakaret içerebilir.
                  </p>
                  <p className="mt-1">
                    TrustAds yalnızca tarafsız, kanıta dayalı deneyimleri yayınlar.
                  </p>
                  {aiModeration.detectedIssues.length > 0 ? (
                    <p className="mt-2">
                      AI tespitleri: {aiModeration.detectedIssues.join(", ")}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}
            {aiNeedsReview ? (
              <div className="mt-3 rounded-lg border border-blue-200 bg-skyline p-4 text-sm leading-6 text-slate-700 shadow-line">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <p className="font-semibold text-ink">AI önerilen tarafsız metin</p>
                    <p className="mt-2">{aiModeration.suggestedRewrite}</p>
                    <p className="mt-2 text-slate-600">{aiModeration.explanation}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateField("text", aiModeration.suggestedRewrite)}
                    className="btn-primary shrink-0 px-4 py-2"
                  >
                    <Wand2 className="h-4 w-4" aria-hidden="true" />
                    Öneriyi kullan
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-slate-500">Gönderimler ilk aşamada inceleme bekleyen kayıt olarak oluşur.</p>
            <button
              type="submit"
              className="btn-primary px-6"
            >
              Deneyimi gönder
            </button>
          </div>

          {submittedStatus ? (
            <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-5 shadow-line">
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge tone={submittedStatus === "moderation_required" ? "amber" : "blue"}>
                  {submittedStatus === "moderation_required"
                    ? "Moderasyon gerekiyor"
                    : "Kanıt incelemesi bekleniyor"}
                </StatusBadge>
                <StatusBadge tone="slate">Mock gönderim oluşturuldu</StatusBadge>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Sanitized açıklama önizlemesi: {sanitizedText || "Açıklama girilmedi."}
              </p>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-800">
        {label}
        {hint ? <span className="text-xs font-medium text-slate-500">{hint}</span> : null}
      </span>
      <span className="mt-2 block">{children}</span>
      {error ? <span className="mt-2 block text-sm leading-5 text-red-700">{error}</span> : null}
    </label>
  );
}

function ChoiceField({
  label,
  value,
  error,
  onChange,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-slate-800">{label}</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {[
          ["yes", "Evet"],
          ["no", "Hayır"],
        ].map(([optionValue, labelText]) => (
          <button
            key={optionValue}
            type="button"
            onClick={() => onChange(optionValue)}
            className={
              value === optionValue
                ? "focus-ring h-12 rounded-lg border border-trust bg-skyline text-sm font-semibold text-trust shadow-line"
                : "focus-ring h-12 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-trust/30 hover:shadow-soft"
            }
          >
            {labelText}
          </button>
        ))}
      </div>
      {error ? <p className="mt-2 text-sm leading-5 text-red-700">{error}</p> : null}
    </div>
  );
}
