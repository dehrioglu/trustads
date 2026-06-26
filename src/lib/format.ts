import type { RiskLevel } from "@/lib/types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("tr-TR").format(value);
}

export function formatCompactNumber(value: number) {
  return new Intl.NumberFormat("tr-TR", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function percent(value: number) {
  return `${value.toFixed(value >= 10 ? 0 : 1)}%`;
}

export function clampScore(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function riskTone(level: RiskLevel) {
  if (level === "low") {
    return "border-mint/25 bg-mint/10 text-green-700";
  }

  if (level === "medium") {
    return "border-sun/35 bg-sun/15 text-amber-800";
  }

  if (level === "high") {
    return "border-coral/30 bg-coral/10 text-red-700";
  }

  return "border-slate-300 bg-slate-100 text-slate-700";
}
