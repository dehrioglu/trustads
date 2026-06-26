import { cn } from "@/lib/format";

const tones = {
  blue: "border-trust/25 bg-skyline text-blue-700",
  green: "border-mint/25 bg-mint/10 text-green-700",
  amber: "border-sun/35 bg-sun/15 text-amber-800",
  red: "border-coral/30 bg-coral/10 text-red-700",
  slate: "border-slate-200 bg-slate-100 text-slate-700",
};

export function StatusBadge({
  children,
  tone = "slate",
  className,
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
