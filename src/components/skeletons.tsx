export function CardGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading books</span>
      <ul aria-hidden className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {Array.from({ length: count }).map((_, i) => (
          <li key={i}>
            <div className="skeleton aspect-[3/4]" />
            <div className="skeleton mt-3 h-4 w-3/4" />
            <div className="skeleton mt-2 h-3 w-1/2" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BookDetailSkeleton() {
  return (
    <div role="status" aria-live="polite" className="grid gap-10 md:grid-cols-2">
      <span className="sr-only">Loading book</span>
      <div aria-hidden className="skeleton aspect-[3/4]" />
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

export function RowsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div role="status" aria-live="polite" className="mt-6">
      <span className="sr-only">Loading your listings</span>
      <ul aria-hidden className="divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
        {Array.from({ length: count }).map((_, i) => (
          <li key={i} className="py-4">
            <div className="skeleton h-6 w-1/2" />
            <div className="skeleton mt-2 h-4 w-2/3" />
          </li>
        ))}
      </ul>
    </div>
  );
}