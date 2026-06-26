import { ShieldCheck } from "lucide-react";

export type PolicySection = {
  title: string;
  body: string[];
};

export function PolicyPage({
  eyebrow,
  title,
  description,
  sections,
}: {
  eyebrow: string;
  title: string;
  description: string;
  sections: PolicySection[];
}) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="premium-card p-6 md:p-8">
        <div className="icon-surface mb-6">
          <ShieldCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-trust">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold text-ink">{title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{description}</p>
      </div>

      <div className="mt-6 grid gap-4">
        {sections.map((section) => (
          <article key={section.title} className="premium-card premium-card-hover p-6">
            <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
