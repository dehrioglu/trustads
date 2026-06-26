# TrustAds

TrustAds, Instagram reklam sayfaları ve influencer iş birlikleri için kanıtlı deneyim, kitle kalitesi ve reklam teslimat risklerini gösteren modern bir MVP web uygulamasıdır.

Platform bir ifşa alanı olarak konumlanmaz. Skorlar kesin hüküm veya hukuki tespit değildir; platforma eklenen deneyimler, kanıt durumu ve manuel girilen metriklerden oluşan bilgilendirme amaçlı risk göstergeleridir.

## Özellikler

- Landing page: değer önerisi, arama, güvenli dil bölümü ve profil sahiplenme anlatısı.
- Explore: kullanıcı adı, sayfa adı veya kategoriye göre mock hesap arama.
- Profil detay: skor kartları, risk sinyalleri, deneyimler, anlaşmazlık bildirimleri ve CTA alanları.
- Deneyim ekleme: form validasyonu, kanıt uyarısı, hassas ifade moderasyonu ve kişisel veri maskeleme.
- Kitle analizi: manuel metriklerle engagement rate, story view rate, growth rate ve kitle kalitesi skoru.
- AI Analysis Engine: profil, yorum, kanıt ve metrikleri mock AI provider ile yorumlayan analiz katmanı.
- Admin panel: bekleyen yorumlar, kanıtlar, anlaşmazlıklar, profil talepleri, skor ayarları ve hassas ifade kuralları.
- Politika sayfaları: gizlilik, kullanım şartları, yorum kuralları ve skor metodolojisi.

## Teknik yapı

- Next.js App Router
- TypeScript
- Tailwind CSS
- Component bazlı UI
- Mock data ile gezilebilir MVP
- Supabase/PostgreSQL entegrasyonuna hazır domain tipleri ve ayrılmış utility fonksiyonları

Önemli dosyalar:

- `src/lib/types.ts`: temel veri modelleri
- `src/lib/mock-data.ts`: hayali hesaplar, deneyimler, kanıtlar ve admin kayıtları
- `src/lib/scoring.ts`: skor hesaplama, risk sinyali ve moderasyon fonksiyonları
- `src/lib/ai`: AI provider arayüzü, mock provider, prompt taslakları ve risk açıklayıcıları
- `src/components`: ortak UI bileşenleri
- `src/app`: App Router sayfaları

## AI Analysis Engine

AI Analysis Engine, mevcut kural tabanlı skorları kaldırmaz. Bu skorların üzerine açıklama, risk sinyali, eksik veri uyarısı ve reklam veren için karar yardımcısı üretir.

AI katmanı şu kaynaklarla çalışır:

- Profil bilgileri
- Reklam deneyimleri
- Kanıt durumu
- Anlaşmazlık kayıtları
- Manuel girilen kitle metrikleri

Profil detay sayfasında “AI Reklam Güven Analizi” bölümü; genel risk seviyesi, güven özeti, kitle kalitesi özeti, performans özeti, pozitif sinyaller, risk sinyalleri, eksik veri uyarıları ve reklam vermeden önce önerilen kontrolleri gösterir.

## Mock AI Provider

İlk sprintte gerçek API bağlantısı yoktur. `src/lib/ai/mock-ai-provider.ts` içinde mock provider kullanılır.

Provider arayüzü:

```ts
AIProvider.analyzeInfluencerRisk(input)
AIProvider.analyzeReviewText(input)
AIProvider.generateAdvertiserSummary(input)
AIProvider.generateAdminModerationSuggestion(input)
```

Bu yapı ileride OpenAI, Gemini veya başka bir LLM sağlayıcısı ile değiştirilebilecek şekilde ayrılmıştır.

## Gerçek AI Provider Entegrasyonu İçin Hazırlık

Gerçek sağlayıcı entegrasyonunda `AIProvider` arayüzünü uygulayan yeni bir provider dosyası eklenebilir. Sayfaların büyük bölümü `aiAnalysisEngine` üzerinden çalıştığı için UI tarafında minimum değişiklik gerekir.

Önerilen yaklaşım:

- API anahtarlarını `.env.local` içinde tutun.
- Prompt taslaklarını `src/lib/ai/prompt-templates.ts` üzerinden yönetin.
- Provider çıktısını `AIInfluencerRiskAnalysis` ve `AIReviewModerationResult` tiplerine normalize edin.
- Gerçek kullanıcı verilerini göndermeden önce kişisel veri maskeleme ve açık rıza kontrollerini ekleyin.

## AI'nin Sınırları

AI analizleri bilgilendirme amaçlıdır. Kesin hukuki tespit, garanti veya nihai doğruluk iddiası taşımaz.

AI:

- Instagram scraping yapmaz.
- İzinsiz otomatik veri toplamaz.
- Kitle kalitesi analizini kesin otomatik hesap tespiti olarak sunmaz.
- Veri eksikse güçlü sonuç üretmek yerine eksik veri uyarısı gösterir.

## Neden Kesin Suçlama Dili Kullanılmıyor?

TrustAds profesyonel bir reklam güven platformu olarak konumlanır. Amaç, tarafları ifşa etmek değil; reklam veren ve profil sahibi arasında daha şeffaf, kanıtlı ve güvenli iş birlikleri kurulmasına yardımcı olmaktır.

Bu nedenle platform:

- Kesin suçlama dili kullanmaz.
- Skorları hukuki tespit gibi sunmaz.
- Risk seviyelerini kanıt, deneyim ve metrik bağlamıyla açıklar.
- Profil sahiplerine cevap ve sahiplenme hakkı tanır.

## AI + İnsan Moderasyonu Mantığı

AI yorumları ön inceleme ve öneri katmanı olarak çalışır. Riskli metinlerde:

- AI risk etiketi üretir.
- Olası sorunları listeler.
- Tarafsız metin önerir.
- Admin panelde insan moderasyonuna yardımcı olur.

Nihai yayın, red, düzenleme isteği ve kanıt doğrulama kararları insan moderasyonu ile verilmelidir.

## Kurulum

```bash
npm install
npm run dev
```

Uygulama varsayılan olarak `http://localhost:3000` adresinde çalışır.

## Kontroller

```bash
npm run typecheck
npm run build
```

## Veri ve entegrasyon notları

İlk MVP mock data ile çalışır. Gerçek veritabanı entegrasyonunda mevcut TypeScript modelleri doğrudan Supabase tablolarına eşlenebilir:

- `ad_accounts`
- `reviews`
- `review_evidence`
- `disputes`
- `account_claims`
- `audience_metric_snapshots`
- `admin_actions`

MVP otomatik Instagram veri kazıma yapmaz. Kitle metrikleri manuel girilen bilgiler, kullanıcı kanıtları ve ileride yalnızca izinli resmi API akışları ile genişletilebilecek yapı üzerinden kurgulanır.

## Güvenli dil ilkesi

TrustAds yorumları ve skorları kesin hüküm kurmaz. Kullanıcılar yalnızca doğru, kanıtlanabilir ve tarafsız reklam deneyimi paylaşmalıdır. Hakaret, iftira, doğrudan suçlama ve özel veri paylaşımı moderasyon sürecine alınır.
