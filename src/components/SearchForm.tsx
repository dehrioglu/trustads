import { Search } from "lucide-react";

export function SearchForm({
  defaultValue = "",
  compact = false,
}: {
  defaultValue?: string;
  compact?: boolean;
}) {
  return (
    <form
      action="/explore"
      className={compact ? "flex w-full flex-col gap-3 sm:flex-row" : "mx-auto flex w-full max-w-2xl flex-col gap-3 sm:flex-row"}
    >
      <label className="sr-only" htmlFor={compact ? "compact-search" : "home-search"}>
        Instagram kullanıcı adı veya sayfa adı ara
      </label>
      <div className="relative flex-1">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          id={compact ? "compact-search" : "home-search"}
          name="q"
          defaultValue={defaultValue}
          placeholder="Instagram kullanıcı adı veya sayfa adı ara"
          className="input-premium h-14 w-full rounded-full py-4 pl-12 pr-4"
        />
      </div>
      <button
        type="submit"
        className="btn-primary animate-pulse-glow px-6 py-4"
      >
        Hesap Ara
      </button>
    </form>
  );
}
