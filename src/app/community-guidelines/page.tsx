import { PolicyPage } from "@/components/PolicyPage";

export default function CommunityGuidelinesPage() {
  return (
    <PolicyPage
      eyebrow="Topluluk kuralları"
      title="Yorum Kuralları"
      description="TrustAds yorumları, reklam deneyimini tarafsız ve kanıtlanabilir biçimde anlatmaya odaklanır."
      sections={[
        {
          title: "Tarafsız anlatım",
          body: [
            "Yorumlarda ödeme, yayın tarihi, rapor paylaşımı, kampanya çıktısı ve kanıt durumu gibi ölçülebilir bilgiler tercih edilmelidir.",
            "Kesin hüküm kuran, küçük düşürücü veya kişisel hakları zedeleyebilecek ifadeler yayına alınmaz.",
          ],
        },
        {
          title: "Kanıt ve özel veri",
          body: [
            "Kanıt dosyalarında telefon, adres, kimlik ve finansal bilgiler gibi özel veriler gizlenmelidir.",
            "Yüklenen kanıtlar admin incelemesi tamamlanmadan doğrulanmış olarak gösterilmez.",
          ],
        },
        {
          title: "Cevap hakkı",
          body: [
            "Profil sahipleri, kendileriyle ilişkili bildirimlere cevap iletebilir ve profil sahiplenme talebi oluşturabilir.",
            "İnceleme süreci, tarafların paylaştığı kanıtlar ve açıklamalar üzerinden yürütülür.",
          ],
        },
      ]}
    />
  );
}
