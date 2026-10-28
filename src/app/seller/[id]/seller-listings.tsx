"use client";
import { useEffect, useState } from "react";
import { fetchActiveListings } from "@/lib/data";
import { toBook, type BookView } from "@/lib/listing";
import { BookCard } from "@/components/book-card";
import { CardGridSkeleton } from "@/components/skeletons";

export function SellerListings({ ownerId }: { ownerId: string }) {
  const [books, setBooks] = useState<BookView[] | null>(null);

  useEffect(() => {
    fetchActiveListings()
      .then((r) => setBooks(r.filter((l) => l.owner === ownerId).map(toBook)))
      .catch(() => setBooks([]));
  }, [ownerId]);

  if (books === null) return <CardGridSkeleton count={4} />;
  if (books.length === 0) return <p className="py-10">This seller has no active listings.</p>;
  return (
    <>
      <h1 className="serif text-5xl tracking-tight">{books[0].sellerName}</h1>
      <p className="mt-2 text-[var(--muted)]">{books[0].city}, {books[0].province}</p>
      <h2 className="mt-12 mb-4 text-sm text-[var(--muted)]">Listings ({books.length})</h2>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {books.map((b) => <li key={b.id}><BookCard b={b} hideSeller /></li>)}
      </ul>
    </>
  );
}