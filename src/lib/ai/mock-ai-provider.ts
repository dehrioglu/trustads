import type {
  AIInfluencerRiskAnalysis,
  AIInfluencerRiskInput,
  AIProvider,
  AIReviewModerationInput,
  AIReviewModerationResult,
} from "@/lib/ai/ai-types";
import { sanitizeReviewText, checkModerationRequired } from "@/lib/scoring";

const legalDisclaimer =
  "Bu AI analizi kesin hüküm, garanti veya hukuki tespit değildir. Platformdaki deneyimler, kanıt durumu ve manuel girilen metrikler üzerinden oluşturulan bilgilendirme amaçlı risk değerlendirmesidir.";

const defaultRecommendedActions = [
  "Güncel story görüntülenme ekranı talep edin.",
  "Son 3 kampanya raporunu inceleyin.",
  "Hedef kitle ülke/şehir dağılımını isteyin.",
  "Reklam paylaşım tarihi ve formatını yazılı netleştirin.",
  "Ödeme ve iptal koşullarını kampanya başlamadan önce kayda alın.",
];

const profileAnalyses: Record<string, AIInfluencerRiskAnalysis> = {
  acc_moda_vitrini: {
    overallRiskLevel: "low",
    confidenceLevel: "high",
    trustSummary:
      "Bu hesapta reklam teslimatına dair olumlu ve kanıtla desteklenen deneyimler bulunuyor.",
    audienceQualitySummary:
      "Manuel girilen metrikler, takipçi sayısına göre makul etkileşim ve güçlü kitle uyumu sinyali veriyor.",
    performanceSummary:
      "Yayın zamanı, rapor paylaşımı ve tekrar çalışma isteği kayıtlarında düzenli bir görünüm var.",
    riskSignals: ["AI analizi yine de güncel kampanya raporlarının talep edilmesini önerir."],
    positiveSignals: [
      "Düzenli rapor paylaşımı görünüyor.",
      "Doğrulanmış kanıtlı reklam deneyimleri mevcut.",
      "Profil sahibi tarafından doğrulanmış kayıt var.",
    ],
    missingDataWarnings: ["Kampanya öncesinde güncel story ekranı yeniden istenmeli."],
    recommendedActions: defaultRecommendedActions,
    legalDisclaimer,
  },
  acc_ege_firsat: {
    overallRiskLevel: "medium",
    confidenceLevel: "medium",
    trustSummary:
      "Bu profil için olumlu deneyimler bulunmakla birlikte rapor paylaşımı ve zamanlama tarafında dikkat edilmesi gereken kayıtlar var.",
    audienceQualitySummary:
      "Etkileşim kabul edilebilir görünse de kitle kalitesi için analiz güven seviyesi orta düzeydedir.",
    performanceSummary:
      "Bazı deneyimlerde yayın tamamlanmış, bazı kayıtlarda rapor paylaşımı sınırlı kalmış görünüyor.",
    riskSignals: [
      "Bir anlaşmazlık bildirimi için taraf cevabı veya güncel durum kontrol edilmeli.",
      "Rapor paylaşımı geçmişi kampanya öncesinde netleştirilmeli.",
    ],
    positiveSignals: [
      "Admin tarafından doğrulanmış deneyim kaydı bulunuyor.",
      "Yakın tarihli deneyimlerden birinde rapor paylaşımı yapılmış.",
    ],
    missingDataWarnings: ["Son kampanya raporları ve güncel story görüntülenme ekranı istenmeli."],
    recommendedActions: defaultRecommendedActions,
    legalDisclaimer,
  },
  acc_trend_kadin: {
    overallRiskLevel: "high",
    confidenceLevel: "medium",
    trustSummary:
      "Reklam teslimatı için sınırlı olumlu sinyal var; rapor paylaşımı ve kanıt durumu dikkatle incelenmeli.",
    audienceQualitySummary:
      "Takipçi sayısına kıyasla etkileşim oranı düşük görünüyor. Bu analiz kesin otomatik hesap tespiti değildir.",
    performanceSummary:
      "Yayın yapılmış olsa da kampanya sonrası rapor paylaşımı sınırlı görünüyor.",
    riskSignals: [
      "Takipçiye göre etkileşim düşük görünüyor.",
      "Story verisi ve güncel insight kanıtı istenmeli.",
      "Son dönem büyüme sinyali ayrıca doğrulanmalı.",
    ],
    positiveSignals: ["Reklam yayınına dair kayıt mevcut.", "Profil sahiplenme talebi inceleme aşamasında."],
    missingDataWarnings: [
      "Kitle verisi doğrulanmamış.",
      "Güncel story görüntülenme ve hedef kitle ekranları eksik.",
    ],
    recommendedActions: defaultRecommendedActions,
    legalDisclaimer,
  },
  acc_yerel_lezzetler: {
    overallRiskLevel: "unknown",
    confidenceLevel: "low",
    trustSummary:
      "Bu profil için platformdaki veri sınırlı olduğu için reklam güveni hakkında güçlü bir yorum üretilemiyor.",
    audienceQualitySummary:
      "Kitle kalitesi için bazı manuel metrikler var ancak kanıt ve story görüntülenme verisi eksik.",
    performanceSummary:
      "Az sayıda deneyim bulunduğu için performans değerlendirmesi düşük güven seviyesinde kalıyor.",
    riskSignals: ["Veri yetersizliği nedeniyle karar öncesi ek kanıt istenmeli."],
    positiveSignals: ["Küçük bütçeli bir reklam yayını kaydı bulunuyor."],
    missingDataWarnings: [
      "Daha fazla kanıtlı deneyim gerekli.",
      "Güncel insight ekranı ve story verisi paylaşılmalı.",
    ],
    recommendedActions: defaultRecommendedActions,
    legalDisclaimer,
  },
  acc_mega_cekilis: {
    overallRiskLevel: "high",
    confidenceLevel: "medium",
    trustSummary:
      "Bu profil için reklam teslimatı tarafında dikkat edilmesi gereken bildirimler ve sınırlı olumlu sinyal var.",
    audienceQualitySummary:
      "Kitle kalitesi için manuel metrikler orta-yüksek risk sinyali üretiyor; bu kesin tespit değildir.",
    performanceSummary:
      "Bazı deneyimlerde rapor paylaşımı ve yayın zamanlaması konusunda inceleme ihtiyacı görünüyor.",
    riskSignals: [
      "Anlaşmazlık bildirimi mevcut, inceleme durumunu kontrol edin.",
      "Taraf cevabı bekleyen veya kısmen doğrulanan süreçler var.",
      "Rapor paylaşımı geçmişi sınırlı görünüyor.",
    ],
    positiveSignals: ["Kanıt yüklenmiş deneyim kayıtları mevcut."],
    missingDataWarnings: [
      "Taraf cevabı ve anlaşmazlık güncel durumu istenmeli.",
      "Son kampanya raporları ve hedef kitle dağılımı talep edilmeli.",
    ],
    recommendedActions: defaultRecommendedActions,
    legalDisclaimer,
  },
};

export function getMockReviewModerationResult(
  input: AIReviewModerationInput,
): AIReviewModerationResult {
  const text = input.text.trim();
  const normalized = text.toLocaleLowerCase("tr-TR");
  const detectedIssues: string[] = [];

  if (text.length < 12) {
    return {
      moderationStatus: "safe",
      detectedIssues: [],
      suggestedRewrite: "",
      explanation: "AI moderasyonu için yeterli metin henüz girilmedi.",
    };
  }

  if (checkModerationRequired(text)) detectedIssues.push("Kesin suçlama");
  if (/\b\d{11}\b/.test(text) || /\b(?:\+?90)?\s?5\d{2}\s?\d{3}\s?\d{2}\s?\d{2}\b/.test(text)) {
    detectedIssues.push("Kişisel veri riski");
  }
  if (["rezil", "herkes duysun", "ifşa", "mahvetti"].some((phrase) => normalized.includes(phrase))) {
    detectedIssues.push("Agresif ifşa dili");
  }
  if (["aptal", "berbat insan"].some((phrase) => normalized.includes(phrase))) {
    detectedIssues.push("Hakaret");
  }
  if (
    !input.hasEvidence &&
    !["kanıt", "ekran", "rapor", "konuşma", "ödeme", "yayın", "tarih"].some((phrase) =>
      normalized.includes(phrase),
    )
  ) {
    detectedIssues.push("Kanıt yetersizliği");
  }

  const riskyIssues = ["Hakaret", "Kesin suçlama", "Kişisel veri riski"];
  const moderationStatus = detectedIssues.some((issue) => riskyIssues.includes(issue))
    ? "risky"
    : detectedIssues.length > 0
      ? "needs_review"
      : "safe";

  const suggestedRewrite =
    moderationStatus === "safe"
      ? sanitizeReviewText(text)
      : "Ödeme yaptıktan sonra reklamın belirtilen tarihte yayınlanmadığını belirtiyorum. Konuşma ve ödeme kanıtlarını inceleme için ekledim.";

  return {
    moderationStatus,
    detectedIssues,
    suggestedRewrite,
    explanation:
      moderationStatus === "safe"
        ? "Metin tarafsız deneyim anlatımına yakın görünüyor."
        : "Yorum doğrudan suçlama, özel veri veya kanıt yerine kişisel yorum ağırlığı içerebilir. TrustAds tarafsız ve kanıta dayalı anlatımı tercih eder.",
  };
}

function createFallbackAnalysis(input: AIInfluencerRiskInput): AIInfluencerRiskAnalysis {
  const hasEnoughData = input.reviews.length >= 2 && Boolean(input.metrics);

  return {
    overallRiskLevel: hasEnoughData ? "medium" : "unknown",
    confidenceLevel: hasEnoughData ? "medium" : "low",
    trustSummary:
      "Bu profil için AI analizi, mevcut deneyim ve kanıt kayıtlarını tarafsız risk sinyali olarak özetler.",
    audienceQualitySummary:
      "Kitle kalitesi yorumu yalnızca manuel girilen metriklere dayanır ve kesin tespit değildir.",
    performanceSummary:
      "Performans yorumu yayın, rapor ve memnuniyet kayıtlarının birlikte değerlendirilmesiyle oluşur.",
    riskSignals: hasEnoughData ? ["Kampanya öncesinde güncel rapor kanıtları istenmeli."] : [],
    positiveSignals: input.reviews.length > 0 ? ["Reklam deneyimi kaydı mevcut."] : [],
    missingDataWarnings: hasEnoughData
      ? ["Güncel kampanya metrikleri doğrulanmalı."]
      : ["AI analizi için yeterli veri bulunmuyor."],
    recommendedActions: defaultRecommendedActions,
    legalDisclaimer,
  };
}

export const mockAIProvider: AIProvider = {
  async analyzeInfluencerRisk(input) {
    return profileAnalyses[input.account.id] ?? createFallbackAnalysis(input);
  },

  async analyzeReviewText(input) {
    return getMockReviewModerationResult(input);
  },

  async generateAdvertiserSummary(input) {
    const analysis = profileAnalyses[input.account.id] ?? createFallbackAnalysis(input);

    if (analysis.overallRiskLevel === "low") {
      return "Mevcut kayıtlar bu profilin reklam teslimatı ve raporlama tarafında olumlu sinyaller taşıdığını gösteriyor. Yine de kampanya başlamadan önce güncel story ekranı, rapor formatı ve ödeme koşulları netleştirilmelidir.";
    }

    if (analysis.overallRiskLevel === "unknown") {
      return "Bu profil için veri sınırlı olduğu için karar öncesinde ek kanıt, güncel kitle ekranı ve daha fazla reklam deneyimi talep edilmesi önerilir.";
    }

    return "Bu profil için karar verirken veri eksikliği, rapor paylaşımı ve açık inceleme süreçleri birlikte değerlendirilmelidir. Ek kanıt talep edilmesi ve kampanya koşullarının yazılı netleştirilmesi önerilir.";
  },

  async generateAdminModerationSuggestion(input) {
    const result = getMockReviewModerationResult(input);

    if (result.moderationStatus === "safe") {
      return "AI, metnin yayına alınmadan önce standart kanıt kontrolünden geçirilmesini yeterli görür.";
    }

    return "AI, metnin doğrudan yayına alınmadan önce tarafsızlaştırılmasını ve kanıt durumunun admin tarafından kontrol edilmesini önerir.";
  },
};
