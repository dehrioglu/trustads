import { PolicyPage } from "@/components/PolicyPage";

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Kullanım şartları taslağı"
      title="Kullanım Şartları"
      description="TrustAds, reklam verenler ve profil sahipleri arasında daha şeffaf iş birlikleri kurulmasına yardımcı olan bilgilendirme amaçlı bir platformdur."
      sections={[
        {
          title: "Platformun kapsamı",
          body: [
            "TrustAds kesin hüküm veya hukuki tespit vermez. Skorlar, platforma eklenen deneyimler, kanıt durumu ve girilen metriklerden oluşan risk göstergeleridir.",
            "Platform, kullanıcıların doğru ve kanıtlanabilir reklam deneyimleri paylaşmasını bekler.",
          ],
        },
        {
          title: "Kullanıcı sorumlulukları",
          body: [
            "Kullanıcılar yalnızca kendi yaşadıkları ya da temsil yetkisine sahip oldukları reklam deneyimlerini paylaşmalıdır.",
            "Hakaret, iftira, doğrudan suçlama ve özel veri paylaşımı yasaktır.",
          ],
        },
        {
          title: "Veri kaynakları",
          body: [
            "MVP, Instagram üzerinden otomatik veri kazıma yapmaz ve üçüncü taraf hesaplardan izinsiz veri toplamaz.",
            "Metrikler manuel girilen bilgiler, kullanıcı kanıtları ve ileride izinli resmi API akışları ile genişletilebilecek yapı üzerinden kurgulanır.",
          ],
        },
      ]}
    />
  );
}
