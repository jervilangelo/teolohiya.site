export function CardGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading books</span>
      <ul aria-hidden className="catalog-grid">
        {Array.from({ length: count }).map((_, i) => (
          <li key={i}>
            <div className="catalog-stage is-placeholder"><div className="skeleton h-full w-3/4" /></div>
            <div className="skeleton mt-3 h-10 w-4/5" />
            <div className="skeleton mt-2 h-3 w-1/2" />
            <div className="skeleton mt-2 h-3 w-2/3" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BookDetailSkeleton() {
  return (
    <div role="status" aria-live="polite" className="mt-11 grid gap-8 md:grid-cols-2 md:gap-12">
      <span className="sr-only">Loading book</span>
      <div aria-hidden className="catalog-stage is-placeholder"><div className="skeleton h-full w-3/4" /></div>
      <div aria-hidden>
        <div className="skeleton h-4 w-1/3" />
        <div className="skeleton mt-4 h-12 w-4/5" />
        <div className="skeleton mt-4 h-5 w-1/2" />
        <div className="skeleton mt-8 h-10 w-1/3" />
        <div className="skeleton mt-8 h-4 w-2/3" />
        <div className="skeleton mt-3 h-4 w-1/2" />
        <div className="skeleton mt-3 h-4 w-3/5" />
      </div>
    </div>
  );
}

export function RowsSkeleton({ count = 3, label = "Loading listings" }: { count?: number; label?: string }) {
  return (
    <div role="status" aria-live="polite" className="mt-6">
      <span className="sr-only">{label}</span>
      <ul aria-hidden className="divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
        {Array.from({ length: count }).map((_, i) => (
          <li key={i} className="flex items-center justify-between gap-5 py-4">
            <div className="w-2/3">
              <div className="skeleton h-6 w-3/4" />
              <div className="skeleton mt-2 h-4 w-full" />
              <div className="skeleton mt-2 h-4 w-1/3" />
            </div>
            <div className="skeleton h-4 w-1/5" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SellerSkeleton() {
  return (
    <div>
      <div aria-hidden className="skeleton h-12 w-56 max-w-full" />
      <div aria-hidden className="skeleton mt-2 h-5 w-40" />
      <div className="mt-12"><CardGridSkeleton count={4} /></div>
    </div>
  );
}

export function BrowseSkeleton() {
  return (
    <>
      <div aria-hidden className="filter-panel mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 7 }, (_, index) => (
          <div key={index} className={index === 0 ? "sm:col-span-2" : ""}>
            <div className="skeleton mb-1 h-4 w-20" />
            <div className="skeleton h-11" />
          </div>
        ))}
      </div>
      <div className="mt-6">
        <div aria-hidden className="skeleton mb-4 h-5 w-16" />
        <CardGridSkeleton />
      </div>
    </>
  );
}

export function DashboardSkeleton() {
  return (
    <>
      <div aria-hidden className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
        {[0, 1, 2, 3].map(i => <div key={i}><div className="skeleton h-4 w-3/4" /><div className="skeleton mt-2 h-10 w-12" /></div>)}
      </div>
      <div className="mt-10"><RowsSkeleton label="Loading the moderation dashboard" /></div>
    </>
  );
}
