"use client";
import { useEffect, useState } from "react";
import { fetchActiveListings } from "@/lib/data";
import { toBook, type BookView } from "@/lib/listing";
import { BookCard } from "./book-card";

export function RecentListings() {
  const [books, setBooks] = useState<BookView[] | null>(null);

  useEffect(() => {
    fetchActiveListings()
      .then((r) => setBooks(r.map(toBook).sort((a, b) => b.posted.localeCompare(a.posted)).slice(0, 8)))
      .catch(() => setBooks([]));
  }, []);

  if (books === null) return <p className="pb-20">Loading…</p>;
  if (books.length === 0)
    return (
      <p className="pb-20">
        No books listed yet. <a href="/sell" className="underline underline-offset-4">Be the first to list one.</a>
      </p>
    );
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 pb-20 md:grid-cols-4">
      {books.map((b) => <li key={b.id}><BookCard b={b} /></li>)}
    </ul>
  );
}
