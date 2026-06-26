import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/format";

const toneMap = {
  blue: "#2563EB",
  green: "#16A34A",
  amber: "#F59E0B",
  coral: "#DC2626",
};

export function ScoreCard({
  title,
  score,
  caption,
  icon: Icon,
  tone = "blue",
  className,
}: {
  title: string;
  score: number;
  caption: string;
  icon: LucideIcon;
  tone?: keyof typeof toneMap;
  className?: string;
}) {
  const color = toneMap[tone];

  return (
    <article className={cn("premium-card premium-card-hover p-5", className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-skyline text-trust">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{caption}</p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${score}%`,
                backgroundColor: color,
              }}
            />
          </div>
        </div>
        <div
          className="grid h-20 w-20 shrink-0 place-items-center rounded-full shadow-line"
          style={{
            background: `conic-gradient(${color} ${score * 3.6}deg, #E2E8F0 0deg)`,
          }}
          aria-label={`${title}: ${score}/100`}
        >
          <div className="grid h-16 w-16 place-items-center rounded-full bg-white text-center shadow-line">
            <span className="text-xl font-semibold text-ink">{score}</span>
            <span className="-mt-2 text-[10px] font-semibold text-slate-500">/100</span>
          </div>
        </div>
      </div>
    </article>
  );
}
