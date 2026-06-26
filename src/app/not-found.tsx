import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[58vh] max-w-4xl flex-col items-center justify-center px-6 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg border border-blue-100 bg-skyline text-trust shadow-line">
        <SearchX className="h-7 w-7" aria-hidden="true" />
      </div>
      <h1 className="text-3xl font-semibold text-ink">Aradığınız kayıt bulunamadı</h1>
      <p className="mt-3 max-w-xl text-slate-600">
        Bu profil mock veri setinde yer almıyor olabilir. Arama sayfasından örnek hesapları
        inceleyebilirsiniz.
      </p>
      <Link
        href="/explore"
        className="btn-primary mt-8"
      >
        Aramaya dön
      </Link>
    </section>
  );
}
