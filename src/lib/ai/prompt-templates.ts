import type { AIInfluencerRiskInput, AIReviewModerationInput } from "@/lib/ai/ai-types";

const safeLanguageSystemRules = [
  "Kesin suçlama, hakaret, küçük düşürücü dil veya garanti iddiası kurma.",
  "Skorları hukuki tespit değil, bilgilendirme amaçlı risk göstergesi olarak anlat.",
  "Instagram verisinin otomatik kazınmadığını ve manuel girilen metriklerle çalışıldığını açık tut.",
  "Kitle kalitesi yorumlarını kesin otomatik hesap tespiti gibi konumlandırma.",
  "Eksik veri olduğunda net sonuç yerine hangi kanıtların istenmesi gerektiğini belirt.",
];

export function influencerRiskPromptTemplate(input: AIInfluencerRiskInput) {
  return [
    "TrustAds AI Analysis Engine için influencer/sayfa reklam riskini değerlendir.",
    `Profil: @${input.account.username}`,
    `Kategori: ${input.account.category}`,
    `Deneyim sayısı: ${input.reviews.length}`,
    `Anlaşmazlık bildirimi: ${input.disputes.length}`,
    `Kitle metriği: ${input.metrics ? "manuel veri var" : "veri yok"}`,
    "Dil kuralları:",
    ...safeLanguageSystemRules.map((rule) => `- ${rule}`),
  ].join("\n");
}

export function reviewModerationPromptTemplate(input: AIReviewModerationInput) {
  return [
    "TrustAds yorum moderasyonu için metni tarafsızlık ve kanıt dili açısından değerlendir.",
    `Kanıt eklendi mi: ${input.hasEvidence ? "evet" : "hayır / bilinmiyor"}`,
    `Metin uzunluğu: ${input.text.trim().length}`,
    "Kontroller: hakaret, kesin suçlama, kişisel veri riski, agresif ifşa dili, kanıt yerine yorum ağırlığı.",
    "Gerekirse kullanıcıya tarafsız ve kanıta dayalı yeniden yazım öner.",
    "Dil kuralları:",
    ...safeLanguageSystemRules.map((rule) => `- ${rule}`),
  ].join("\n");
}

export function advertiserSummaryPromptTemplate(input: AIInfluencerRiskInput) {
  return [
    `@${input.account.username} için reklam veren karar özeti üret.`,
    "Özet; istenecek kanıtlar, dikkat edilecek noktalar ve genel yorumu içersin.",
    "Kesin hüküm kurma, güvenli ve profesyonel dil kullan.",
  ].join("\n");
}
