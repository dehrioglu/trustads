import { compactRiskLabels, riskLabels } from "@/lib/constants";
import { cn, riskTone } from "@/lib/format";
import type { RiskLevel } from "@/lib/types";

export function RiskBadge({
  level,
  compact = false,
  className,
}: {
  level: RiskLevel;
  compact?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        riskTone(level),
        className,
      )}
    >
      {compact ? compactRiskLabels[level] : riskLabels[level]}
    </span>
  );
}
