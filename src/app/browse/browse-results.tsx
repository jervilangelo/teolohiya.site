"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchPublicListings } from "@/lib/data";
import { toPublicBook, type BookView } from "@/lib/listing";
import { BookCard } from "@/components/book-card";
import { CardGridSkeleton } from "@/components/skeletons";

type Filters = { back: string; q: string; category: string; condition: string; location: string; min: number; max: number | null };

export function BrowseResults(f: Filters) {
  const [books, setBooks] = useState<BookView[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchPublicListings()
      .then((r) => setBooks(r.map(toPublicBook).sort((a, b) => b.postedAt.localeCompare(a.postedAt))))
      .catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    if (books === null) return;
    let position: string | null = null;
    try {
      position = sessionStorage.getItem(f.back);
      sessionStorage.removeItem(f.back);
    } catch {}
    if (position === null) return;
    const frame = requestAnimationFrame(() => window.scrollTo({ top: Number(position), behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, [books, f.back]);

  const chips = [
    f.q && "Search: " + f.q,
    f.category && "Category: " + f.category,
    f.condition && "Condition: " + f.condition,
    f.location && "Place: " + f.location,
    f.min > 0 && "From \u20B1" + f.min,
    f.max !== null && "Up to \u20B1" + f.max,
  ].filter((c): c is string => typeof c === "string" && c.length > 0);

  if (failed)
    return (
      <div role="alert" className="py-16">
        <p>We could not load the books right now.</p>
        <button onClick={() => window.location.reload()} className="mt-3 underline underline-offset-4">Try again</button>
      </div>
    );
  if (books === null)
    return (
      <div className="mt-8">
        <CardGridSkeleton count={8} />
      </div>
    );

  const q = f.q.toLowerCase();
  const loc = f.location.toLowerCase();
  const results = books.filter((b) =>
    (!q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)) &&
    (!f.category || b.category === f.category) &&
    (!f.condition || b.condition === f.condition) &&
    (!loc || b.city.toLowerCase().includes(loc) || b.province.toLowerCase().includes(loc)) &&
    b.price >= f.min && (f.max === null || b.price <= f.max)
  );

  return (
    <div className="fade-in">
      {chips.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
          <ul aria-label="Active filters" className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <li key={c} className="border border-[var(--ink)]/30 px-2 py-1">{c}</li>
            ))}
          </ul>
          <Link href="/browse" className="underline underline-offset-4">Clear all</Link>
        </div>
      )}
      <p aria-live="polite" className="mt-6 mb-4 text-sm text-[var(--muted)]">
        {results.length} {results.length === 1 ? "book" : "books"}
      </p>
      {results.length === 0 ? (
        <div className="py-12">
          <p className="serif text-2xl">No books match those filters.</p>
          <p className="mt-2 text-[var(--muted)]">Try a shorter search, or clear a filter.</p>
          {chips.length > 0 && (
            <Link href="/browse" className="mt-4 inline-block underline underline-offset-4">Clear all filters</Link>
          )}
        </div>
      ) : (
        <ul className="catalog-grid" key={f.back}>
          {results.map((b, i) => <li key={b.id} className="rise" style={{ "--d": Math.min(i, 7) } as React.CSSProperties}><BookCard b={b} back={f.back} eager={i < 2} /></li>)}
        </ul>
      )}
    </div>
  );
}