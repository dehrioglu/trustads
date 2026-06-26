export default function Loading() {
  return (
    <section className="mx-auto min-h-[52vh] max-w-6xl px-6 py-10">
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="premium-card p-5">
            <div className="skeleton-line h-10 w-10" />
            <div className="skeleton-line mt-5 h-4 w-2/3" />
            <div className="skeleton-line mt-3 h-3 w-full" />
            <div className="skeleton-line mt-2 h-3 w-5/6" />
            <div className="skeleton-line mt-6 h-2 w-full" />
          </div>
        ))}
      </div>
    </section>
  );
}
