"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, ShieldCheck } from "lucide-react";
import { productName } from "@/lib/constants";
import { cn } from "@/lib/format";

const navItems = [
  { href: "/explore", label: "Hesap Ara" },
  { href: "/reviews/new", label: "Deneyim Ekle" },
  { href: "/audience-analysis", label: "Kitle Analizi" },
  { href: "/admin", label: "Admin" },
];

export function Header() {
  const pathname = usePathname();

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 shadow-line backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-full">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-white shadow-soft">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-base font-semibold text-ink">{productName}</span>
            <span className="hidden text-xs text-slate-500 sm:block">Reklam güven platformu</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Ana menü">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "focus-ring rounded-full px-4 py-2 text-sm font-semibold transition duration-200",
                isActive(item.href)
                  ? "bg-skyline text-trust shadow-line"
                  : "text-slate-600 hover:bg-slate-50 hover:text-navy",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/score-methodology"
          className={cn(
            "focus-ring hidden items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold shadow-line transition duration-200 hover:-translate-y-0.5 sm:flex",
            isActive("/score-methodology")
              ? "border-trust/30 bg-skyline text-trust"
              : "border-slate-200 bg-white text-navy hover:border-trust/30 hover:text-trust",
          )}
        >
          <BarChart3 className="h-4 w-4" aria-hidden="true" />
          Skor Metodolojisi
        </Link>
      </div>
      <nav className="grid w-full grid-cols-4 gap-1 border-t border-slate-100 bg-white px-2 py-2 md:hidden">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "focus-ring min-w-0 rounded-full px-1 py-2 text-center text-xs font-semibold transition",
              isActive(item.href) ? "bg-skyline text-trust" : "text-slate-600",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
