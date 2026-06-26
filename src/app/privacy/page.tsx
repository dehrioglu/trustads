import { PolicyPage } from "@/components/PolicyPage";

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Gizlilik taslağı"
      title="Gizlilik Politikası"
      description="TrustAds MVP, yalnızca reklam deneyimi incelemesi için gerekli sınırlı verileri işler ve kullanıcıları özel veri paylaşmadan önce gizlemeye yönlendirir."
      sections={[
        {
          title: "Veri minimizasyonu",
          body: [
            "Kullanıcıdan TC kimlik, açık adres, banka hesap numarası veya gereksiz kişisel veri istenmez.",
            "Kanıt dosyaları yüklenmeden önce özel bilgilerin gizlenmesi gerektiği açıkça hatırlatılır.",
          ],
        },
        {
          title: "Kanıt dosyaları",
          body: [
            "Kanıt dosyaları yalnızca ilgili reklam deneyimi, teslimat ve rapor paylaşımı incelemesi için kullanılır.",
            "Özel bilgi içerdiği fark edilen dosyalar yayına alınmadan önce ek incelemeye yönlendirilir.",
          ],
        },
        {
          title: "İnceleme ve silme başvuruları",
          body: [
            "Kullanıcılar, kendileriyle ilişkili içeriğin incelenmesi veya silinmesi için başvuru yapabilir.",
            "Profil sahiplerinin cevap ve düzeltme talebi iletme hakkı bulunur.",
          ],
        },
      ]}
    />
  );
}
