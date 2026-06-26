import { PolicyPage } from "@/components/PolicyPage";

export default function ScoreMethodologyPage() {
  return (
    <PolicyPage
      eyebrow="Skor metodolojisi"
      title="Skorlar Nasıl Oluşur?"
      description="TrustAds skorları, kesin hüküm değil; platforma girilen kanıtlı deneyim, metrik ve inceleme durumlarından türetilen bilgilendirme amaçlı risk göstergeleridir."
      sections={[
        {
          title: "TrustAds Güven Skoru",
          body: [
            "Kanıtlı deneyim sayısı, reklamın yayınlanma durumu, zamanlama, rapor paylaşımı, memnuniyet ve açık anlaşmazlık bildirimleri birlikte değerlendirilir.",
            "Açık bildirimler skoru düşürebilir ancak tek başına kesin sonuca dönüştürülmez.",
          ],
        },
        {
          title: "Kitle Kalitesi Skoru",
          body: [
            "Engagement rate = (ortalama beğeni + ortalama yorum) / takipçi sayısı * 100 formülüyle hesaplanır.",
            "Story view rate = story görüntülenme / takipçi sayısı * 100; growth rate = son 30 gün artış / takipçi sayısı * 100 olarak gösterilir.",
            "Insight kanıtı, Türkiye hedef kitle oranı ve reklam verenlerden gelen dönüş performansı yardımcı sinyal olarak kullanılır.",
          ],
        },
        {
          title: "Reklam Performansı Skoru",
          body: [
            "Yayınlanma, rapor paylaşımı, memnuniyet puanı ve tekrar çalışma isteği ana performans sinyalleridir.",
            "DM ve satış sayıları opsiyonel bağlamdır; kampanya hedefleri farklı olabileceği için tek başına belirleyici kabul edilmez.",
          ],
        },
        {
          title: "Risk etiketi",
          body: [
            "Düşük, orta, yüksek ve veri sınırlı etiketleri skorların ağırlıklı birleşiminden oluşur.",
            "Veri sayısı düşük olduğunda platformdaki veriler sınırlıdır uyarısı korunur.",
          ],
        },
        {
          title: "AI analizi nasıl çalışır?",
          body: [
            "AI analizi, platformdaki deneyim kayıtları, kanıt durumu, anlaşmazlık süreçleri ve kullanıcı tarafından girilen manuel kitle metrikleriyle çalışır.",
            "Veri yoksa veya çok sınırlıysa kesin analiz üretmez; bunun yerine eksik veri uyarısı ve istenmesi gereken kanıtları gösterir.",
            "AI çıktıları risk sinyali üretir, kesin suçlama yapmaz ve hukuki tespit veya garanti anlamına gelmez.",
            "Kitle kalitesi analizi kesin otomatik hesap tespiti değil, manuel metriklere dayalı şüpheli sinyal değerlendirmesidir.",
            "İnsan moderasyonu her zaman önceliklidir; AI önerileri admin kararını destekleyen yardımcı açıklamalardır.",
          ],
        },
      ]}
    />
  );
}
