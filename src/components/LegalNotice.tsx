import { ShieldAlert } from "lucide-react";
import { profileScoreDisclaimer } from "@/lib/constants";

export function LegalNotice({ text = profileScoreDisclaimer }: { text?: string }) {
  return (
    <aside className="rounded-lg border border-blue-200 bg-skyline p-4 text-sm leading-6 text-slate-700 shadow-line">
      <div className="flex gap-3">
        <ShieldAlert className="mt-1 h-5 w-5 shrink-0 text-trust" aria-hidden="true" />
        <p>{text}</p>
      </div>
    </aside>
  );
}
