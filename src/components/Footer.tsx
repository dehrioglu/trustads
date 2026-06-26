import Link from "next/link";
import { productName } from "@/lib/constants";

const links = [
  { href: "/privacy", label: "Gizlilik" },
  { href: "/terms", label: "Kullanım Şartları" },
  { href: "/community-guidelines", label: "Yorum Kuralları" },
  { href: "/score-methodology", label: "Skor Metodolojisi" },
  { href: "mailto:hello@trustads.local", label: "İletişim" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/95">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 text-sm text-slate-600 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="font-semibold text-ink">{productName}</p>
            <p className="mt-1 max-w-2xl">
              Profesyonel reklam iş birlikleri için kanıtlı deneyim ve bilgilendirme amaçlı risk
              göstergeleri.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="focus-ring rounded-full px-2 py-1 transition hover:bg-skyline hover:text-trust"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <p className="text-xs text-slate-500">
          TrustAds bir ifşa alanı değildir; reklam verenler ve sayfa sahipleri arasında daha şeffaf
          iş birlikleri kurulmasına yardımcı olur.
        </p>
      </div>
    </footer>
  );
}
