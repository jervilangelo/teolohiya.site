"use client";
import { useEffect, useState } from "react";
import { fetchPublicListings } from "@/lib/data";
import { toPublicBook, type BookView } from "@/lib/listing";
import { BookCard } from "@/components/book-card";
import { CardGridSkeleton } from "@/components/skeletons";

export function SellerListings({ ownerId }: { ownerId: string }) {
  const [books, setBooks] = useState<BookView[] | null>(null);
  const sellerId = ownerId.split("::")[0];

  useEffect(() => {
    fetchPublicListings()
      .then((r) =>
        setBooks(
          r
            .filter((l) => l.sellerId === sellerId)
            .map(toPublicBook)
            .sort((a, b) => b.postedAt.localeCompare(a.postedAt))
        )
      )
      .catch(() => setBooks([]));
  }, [sellerId]);

  if (books === null) return <CardGridSkeleton count={4} />;
  if (books.length === 0) return <p className="py-10">This seller has no listings right now.</p>;
  return (
    <>
      <h1 className="serif text-5xl tracking-tight">{books[0].sellerName}</h1>
      <p className="mt-2 text-[var(--muted)]">{books[0].city}, {books[0].province}</p>
      <h2 className="mt-12 mb-4 text-sm text-[var(--muted)]">Listings ({books.length})</h2>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {books.map((b, i) => <li key={b.id} className="rise" style={{ "--d": Math.min(i, 7) } as React.CSSProperties}><BookCard b={b} hideSeller /></li>)}
      </ul>
    </>
  );
}