import type {
  CampaignType,
  DisputeStatus,
  EvidenceStatus,
  ModerationStatus,
  PaymentRange,
  RiskLevel,
} from "@/lib/types";

export const productName = "TrustAds";

export const profileScoreDisclaimer =
  "TrustAds skorları kesin hüküm veya hukuki tespit değildir. Skorlar, platforma eklenen deneyimler, kanıt durumu ve girilen metrikler üzerinden oluşturulan bilgilendirme amaçlı risk göstergeleridir.";

export const evidencePrivacyWarning =
  "Lütfen özel telefon, adres, TC kimlik, banka hesap numarası gibi kişisel verileri paylaşmadan önce gizleyin.";

export const moderationWarning =
  "Lütfen kesin suçlama yerine yaşadığınız deneyimi kanıtlarıyla ve tarafsız şekilde anlatın.";

export const campaignTypes: CampaignType[] = [
  "Story",
  "Post",
  "Reels",
  "Çekiliş",
  "Link paylaşımı",
  "Diğer",
];

export const paymentRanges: PaymentRange[] = [
  "0-1000 TL",
  "1000-5000 TL",
  "5000-15000 TL",
  "15000+ TL",
];

export const riskLabels: Record<RiskLevel, string> = {
  low: "Düşük risk",
  medium: "Orta risk",
  high: "Yüksek risk",
  insufficient: "Veri sınırlı",
};

export const compactRiskLabels: Record<RiskLevel, string> = {
  low: "Düşük",
  medium: "Orta",
  high: "Yüksek",
  insufficient: "Veri sınırlı",
};

export const evidenceLabels: Record<EvidenceStatus, string> = {
  none: "Kanıt yok",
  uploaded: "Kanıt yüklendi",
  admin_verified: "Admin tarafından doğrulandı",
};

export const moderationLabels: Record<ModerationStatus, string> = {
  pending: "İnceleme bekliyor",
  approved: "Yayına uygun",
  moderation_required: "Moderasyon gerekiyor",
  rejected: "Yayına alınmadı",
};

export const disputeLabels: Record<DisputeStatus, string> = {
  reviewing: "İnceleniyor",
  insufficient_evidence: "Kanıt yetersiz",
  resolved: "Çözüldü",
  partially_verified: "Kısmen doğrulandı",
  waiting_for_response: "Taraf cevabı bekleniyor",
};

export const neutralReviewRules = [
  "Yalnızca yaşadığınız reklam deneyimini anlatın.",
  "Ödeme, teslimat, rapor ve performans bilgisini kanıt durumuyla birlikte paylaşın.",
  "Hakaret, doğrudan suçlama ve özel veri içeren ifadeler yayına alınmaz.",
];
