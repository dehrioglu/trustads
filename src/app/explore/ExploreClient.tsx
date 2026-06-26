"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarClock, Search, SearchX, ShieldCheck, Users } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { RiskBadge } from "@/components/RiskBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { compactRiskLabels } from "@/lib/constants";
import { formatCompactNumber, formatDate } from "@/lib/format";
import type { AdAccount } from "@/lib/types";

export function ExploreClient({
  accounts,
  initialQuery,
}: {
  accounts: AdAccount[];
  initialQuery: string;
}) {
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => {
    const normalized = query.trim().replace("@", "").toLocaleLowerCase("tr-TR");

    if (!normalized) {
      return accounts;
    }

    return accounts.filter((account) =>
      [account.username, account.displayName, account.category]
        .join(" ")
        .toLocaleLowerCase("tr-TR")
        .includes(normalized),
    );
  }, [accounts, query]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="dashboard-panel p-6">
            <div className="icon-surface mb-5">
              <Search className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="text-3xl font-semibold text-ink">Hesap ara</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Instagram kullanıcı adı, sayfa adı veya kategoriye göre mock veri setindeki reklam
              profillerini inceleyin.
            </p>

            <label className="mt-6 block text-sm font-semibold text-slate-800" htmlFor="explore-search">
              Arama
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="explore-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Instagram kullanıcı adı veya sayfa adı ara"
                className="input-premium h-14 w-full rounded-full pl-12 pr-4"
              />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 shadow-line">
                <p className="text-xl font-semibold text-ink">{accounts.length}</p>
                <p className="mt-1 text-xs text-slate-500">Profil</p>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 shadow-line">
                <p className="text-xl font-semibold text-ink">23</p>
                <p className="mt-1 text-xs text-slate-500">Deneyim</p>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 shadow-line">
                <p className="text-xl font-semibold text-ink">3</p>
                <p className="mt-1 text-xs text-slate-500">Bildirim</p>
              </div>
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-trust">Explore</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                {results.length} sonuç listeleniyor
              </h2>
            </div>
            <StatusBadge tone="blue">Platformdaki veriler sınırlıdır</StatusBadge>
          </div>

          {results.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Eşleşen hesap bulunamadı"
              description="Farklı bir kullanıcı adı, kategori veya sayfa adı deneyebilirsiniz. MVP veri seti hayali örnek profillerden oluşur."
            />
          ) : (
            <div className="grid gap-4">
              {results.map((account) => (
                <Link
                  key={account.id}
                  href={`/accounts/${account.username}`}
                  className="premium-card premium-card-hover focus-ring group p-5"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-semibold text-ink">@{account.username}</h3>
                        <RiskBadge level={account.riskLevel} compact />
                        {account.isClaimed ? (
                          <StatusBadge tone="green">Profil sahibi tarafından doğrulandı</StatusBadge>
                        ) : (
                          <StatusBadge>Profil sahiplenilmedi</StatusBadge>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-slate-600">{account.category}</p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:w-[560px] lg:grid-cols-4">
                      <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 shadow-line">
                        <p className="text-xs text-slate-500">TrustAds Güven Skoru</p>
                        <p className="mt-1 text-xl font-semibold text-ink">{account.trustScore}</p>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full rounded-full bg-trust" style={{ width: `${account.trustScore}%` }} />
                        </div>
                      </div>
                      <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 shadow-line">
                        <p className="text-xs text-slate-500">Kitle Kalitesi</p>
                        <p className="mt-1 text-xl font-semibold text-ink">
                          {account.audienceQualityScore}
                        </p>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full rounded-full bg-mint" style={{ width: `${account.audienceQualityScore}%` }} />
                        </div>
                      </div>
                      <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 shadow-line">
                        <p className="text-xs text-slate-500">Deneyim</p>
                        <p className="mt-1 text-xl font-semibold text-ink">
                          {account.verifiedExperienceCount}
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 shadow-line">
                        <p className="text-xs text-slate-500">Risk etiketi</p>
                        <p className="mt-1 text-xl font-semibold text-ink">
                          {compactRiskLabels[account.riskLevel]}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm text-slate-500">
                    <span className="inline-flex items-center gap-2">
                      <Users className="h-4 w-4" aria-hidden="true" />
                      {formatCompactNumber(account.followerCount)} takipçi
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      {account.disputeCount} anlaşmazlık bildirimi
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CalendarClock className="h-4 w-4" aria-hidden="true" />
                      Son güncelleme {formatDate(account.lastUpdatedAt)}
                    </span>
                    <span className="inline-flex items-center gap-2 font-semibold text-trust transition group-hover:translate-x-1">
                      Profili aç
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
