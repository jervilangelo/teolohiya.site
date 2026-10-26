"use client";
import { useEffect, useState } from "react";
import { fetchActiveListings } from "@/lib/data";
import { toBook, type BookView } from "@/lib/listing";
import { BookCard } from "@/components/book-card";

type Filters = { q: string; category: string; condition: string; location: string; min: number; max: number };

export function BrowseResults(f: Filters) {
  const [books, setBooks] = useState<BookView[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchActiveListings()
      .then((r) => setBooks(r.map(toBook).sort((a, b) => b.posted.localeCompare(a.posted))))
      .catch(() => setFailed(true));
  }, []);

  if (failed) return <p className="py-16">Couldn&apos;t load books. Please refresh.</p>;
  if (books === null) return <p className="py-16">Loading…</p>;

  const q = f.q.toLowerCase();
  const loc = f.location.toLowerCase();
  const results = books.filter((b) =>
    (!q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)) &&
    (!f.category || b.category === f.category) &&
    (!f.condition || b.condition === f.condition) &&
    (!loc || b.city.toLowerCase().includes(loc) || b.province.toLowerCase().includes(loc)) &&
    b.price >= f.min && (!f.max || b.price <= f.max)
  );

  return (
    <>
      <p className="mt-8 mb-4 text-sm text-[var(--muted)]">{results.length} {results.length === 1 ? "book" : "books"}</p>
      {results.length === 0 ? (
        <p className="py-16">No books match those filters. Try clearing one.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {results.map((b) => <li key={b.id}><BookCard b={b} /></li>)}
        </ul>
      )}
    </>
  );
}
