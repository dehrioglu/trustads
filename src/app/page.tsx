import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  CircleDollarSign,
  ClipboardCheck,
  FilePlus2,
  Handshake,
  LineChart,
  Search,
  ShieldQuestion,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { LegalNotice } from "@/components/LegalNotice";
import { RiskBadge } from "@/components/RiskBadge";
import { SearchForm } from "@/components/SearchForm";
import { StatusBadge } from "@/components/StatusBadge";
import { adAccounts } from "@/lib/mock-data";
import { formatCompactNumber } from "@/lib/format";

const valueCards = [
  {
    title: "Kanıtlı Reklam Deneyimleri",
    description:
      "Reklam verenlerin teslimat, rapor ve memnuniyet bilgilerini kanıt durumuyla birlikte inceleyin.",
    icon: BadgeCheck,
  },
  {
    title: "Kitle Kalitesi Risk Analizi",
    description:
      "Manuel girilen erişim ve etkileşim metriklerinden bilgilendirme amaçlı risk sinyalleri görün.",
    icon: BarChart3,
  },
  {
    title: "Anlaşmazlık ve Teslimat Geçmişi",
    description:
      "Açık bildirimleri, inceleme durumlarını ve taraf cevabı bekleyen süreçleri tek yerde takip edin.",
    icon: Handshake,
  },
];

const safeLanguageItems: Array<{ label: string; icon: LucideIcon }> = [
  { label: "Şüpheli etkileşim sinyali", icon: LineChart },
  { label: "Anlaşmazlık bildirimi", icon: Handshake },
  { label: "Kanıt incelemesi bekleniyor", icon: CheckCircle2 },
];

const aiFeatureCards: Array<{ title: string; description: string; icon: LucideIcon }> = [
  {
    title: "AI Kitle Kalitesi Analizi",
    description:
      "Manuel girilen etkileşim, story ve kitle uyumu metriklerinden dikkat edilmesi gereken sinyalleri özetler.",
    icon: BrainCircuit,
  },
  {
    title: "AI Yorum ve Kanıt Moderasyonu",
    description:
      "Yorum dilini tarafsızlık, kişisel veri riski ve kanıt odaklı anlatım açısından inceler.",
    icon: ClipboardCheck,
  },
  {
    title: "AI Reklam Riski Özeti",
    description:
      "Deneyim kayıtları, kanıt durumu ve anlaşmazlık süreçlerini reklam veren için anlaşılır bir özete dönüştürür.",
    icon: ShieldQuestion,
  },
];

const dashboardScores = [
  { label: "Güven", value: 89, colorClass: "bg-trust" },
  { label: "Kitle", value: 84, colorClass: "bg-mint" },
  { label: "Performans", value: 86, colorClass: "bg-sun" },
];

const dashboardInsightCards: Array<{
  title: string;
  value: string;
  detail: string;
  icon: LucideIcon;
}> = [
  {
    title: "AI reklam riski",
    value: "Düşük risk",
    detail: "Kanıtlı deneyimler ve düzenli rapor paylaşımı olumlu görünüyor.",
    icon: Sparkles,
  },
  {
    title: "Moderasyon",
    value: "İnceleme aktif",
    detail: "Riskli ifadeler yayın öncesi tarafsız metne dönüştürülür.",
    icon: ClipboardCheck,
  },
  {
    title: "Kitle kalitesi",
    value: "84/100",
    detail: "Manuel metrikler ve insight kanıtı birlikte değerlendirilir.",
    icon: BarChart3,
  },
  {
    title: "Anlaşmazlık",
    value: "0 açık kayıt",
    detail: "Açık bildirim yok; yine de güncel kampanya raporu istenir.",
    icon: Handshake,
  },
];

const featuredAccounts = adAccounts.slice(0, 3);

function HeroSignalScene() {
  return (
    <div className="pointer-events-none absolute inset-y-8 right-0 hidden w-[48%] min-w-[520px] lg:block">
      <div className="dashboard-panel absolute right-10 top-0 h-full w-full overflow-hidden bg-white/10 text-white shadow-2xl">
        <div className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">Canlı risk panosu</p>
              <p className="mt-1 text-xs text-sky-100">Mock veri ile gezilebilir MVP</p>
            </div>
            <StatusBadge tone="blue">Kanıt incelemesi aktif</StatusBadge>
          </div>
        </div>

        <div className="grid gap-4 p-6">
          {featuredAccounts.map((account) => (
            <div key={account.id} className="rounded-lg border border-white/10 bg-white p-4 text-ink shadow-soft transition duration-300">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">@{account.username}</p>
                  <p className="mt-1 text-xs text-slate-500">{account.category}</p>
                </div>
                <RiskBadge level={account.riskLevel} compact />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div>
                  <p className="text-xs text-slate-500">Güven</p>
                  <p className="text-lg font-semibold">{account.trustScore}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Kitle</p>
                  <p className="text-lg font-semibold">{account.audienceQualityScore}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Takipçi</p>
                  <p className="text-lg font-semibold">{formatCompactNumber(account.followerCount)}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="grid grid-cols-3 gap-4">
            {[
              ["23", "Doğrulanmış deneyim"],
              ["5", "İnceleme süreci"],
              ["0", "Otomatik kazıma"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg border border-white/15 bg-navy/50 p-4 text-white">
                <p className="text-2xl font-semibold">{value}</p>
                <p className="mt-1 text-xs text-sky-100">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <HeroSignalScene />
        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center px-4 py-12 sm:px-6 lg:grid-cols-[0.94fr_1.06fr] lg:px-8">
          <div className="relative z-10 max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-sky-100">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Profesyonel reklam güven platformu
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-6xl">
              Reklam vermeden önce hesabı kontrol et.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-sky-100">
              TrustAds, Instagram reklam sayfaları ve influencerlar için kanıtlı deneyim, kitle
              kalitesi ve reklam teslimat risklerini tek ekranda gösterir.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/explore"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-navy shadow-soft transition duration-200 hover:-translate-y-0.5 hover:scale-[1.01] hover:bg-skyline"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                Hesap Ara
              </Link>
              <Link
                href="/reviews/new"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:scale-[1.01] hover:bg-white/15"
              >
                <FilePlus2 className="h-4 w-4" aria-hidden="true" />
                Reklam Deneyimi Ekle
              </Link>
            </div>

          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="dashboard-panel p-4">
            <SearchForm />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold text-trust">TrustAds Dashboard</p>
              <h2 className="mt-2 text-3xl font-semibold text-ink">Reklam kararını tek panelden yönet.</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
                Güven skoru, kitle kalitesi, anlaşmazlık durumu ve AI önerileri yatırımcıya
                gösterilebilir netlikte bir kontrol panelinde birleşir.
              </p>
            </div>
            <StatusBadge tone="blue" className="badge-pulse w-fit">
              Yeni AI analiz katmanı
            </StatusBadge>
          </div>

          <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="premium-card premium-card-hover p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Seçili profil</p>
                  <h3 className="mt-2 text-2xl font-semibold text-ink">@moda_vitrini_reklam</h3>
                  <p className="mt-2 text-sm text-slate-600">Moda ve stil · profil sahibi doğrulandı</p>
                </div>
                <RiskBadge level="low" compact />
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {dashboardScores.map(({ colorClass, label, value }) => (
                  <div key={label} className="rounded-lg border border-slate-100 bg-slate-50 p-4 shadow-line">
                    <p className="text-xs font-semibold text-slate-500">{label}</p>
                    <p className="mt-2 text-3xl font-semibold text-ink">{value}</p>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                      <div className={`h-full rounded-full ${colorClass}`} style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {dashboardInsightCards.map(({ detail, icon: Icon, title, value }) => (
                <div key={title} className="premium-card premium-card-hover p-5">
                  <Icon className="h-5 w-5 text-trust" aria-hidden="true" />
                  <p className="mt-4 text-sm font-semibold text-slate-500">{title}</p>
                  <p className="mt-1 text-xl font-semibold text-ink">{value}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <div className="icon-surface mb-5">
              <BrainCircuit className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-trust">AI Analysis Engine</p>
            <h2 className="mt-2 text-3xl font-semibold text-ink">
              AI destekli reklam güven analizi
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              TrustAds; deneyim kayıtları, kanıt durumu, kitle metrikleri ve performans verilerini
              analiz ederek reklam vermeden önce riskleri daha net görmenize yardımcı olur.
            </p>
            <div className="mt-5 rounded-lg border border-blue-200 bg-skyline p-4 text-sm leading-6 text-slate-700 shadow-line">
              AI analizleri bilgilendirme amaçlıdır; kesin hukuki tespit veya garanti anlamına
              gelmez.
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {aiFeatureCards.map((card) => (
              <article key={card.title} className="premium-card premium-card-hover p-5">
                <card.icon className="h-6 w-6 text-trust" aria-hidden="true" />
                <h3 className="mt-4 text-base font-semibold text-ink">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {valueCards.map((card) => (
              <article key={card.title} className="premium-card premium-card-hover p-6">
                <div className="icon-surface mb-5">
                  <card.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-semibold text-ink">{card.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-skyline py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-trust shadow-line badge-pulse">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Güvenli dil ilkesi
            </div>
            <h2 className="mt-5 text-3xl font-semibold text-ink">
              TrustAds kesin suçlama yapmaz; risk sinyallerini tarafsızlaştırır.
            </h2>
          </div>
          <div className="space-y-4">
            <LegalNotice text="TrustAds kesin suçlama yapmaz; yalnızca kanıtlı deneyimler ve risk sinyalleri üzerinden bilgilendirme sağlar." />
            <div className="grid gap-4 sm:grid-cols-3">
              {safeLanguageItems.map(({ label, icon: Icon }) => (
                <div key={label} className="premium-card premium-card-hover p-4">
                  <Icon className="h-5 w-5 text-trust" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-slate-800">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-green-100 bg-mint/10 text-mint shadow-line">
              <CircleDollarSign className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-semibold text-ink">
              Profilini sahiplen, güvenilirliğini göster, daha fazla reklam al.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Sayfa sahipleri profillerini doğrulayabilir, kanıtlanabilir raporlama düzenlerini
              gösterebilir ve reklam verenlerle daha şeffaf bir başlangıç yapabilir.
            </p>
            <Link
              href="/accounts/moda_vitrini_reklam"
              className="btn-primary mt-7"
            >
              Örnek profili incele
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="premium-card premium-card-hover p-6">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm font-semibold text-slate-900">@moda_vitrini_reklam</p>
                <p className="mt-1 text-sm text-slate-500">Profil sahibi tarafından doğrulandı</p>
              </div>
              <StatusBadge tone="green">Doğrulanmış profil</StatusBadge>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                ["Güven", "89"],
                ["Kitle", "84"],
                ["Performans", "86"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-slate-100 bg-slate-50 p-4 shadow-line">
                  <p className="text-xs font-semibold text-slate-500">{label}</p>
                  <p className="mt-2 text-3xl font-semibold text-ink">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
