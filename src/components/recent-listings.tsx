"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchPublicListings } from "@/lib/data";
import { toPublicBook, type BookView } from "@/lib/listing";
import { BookCard } from "./book-card";
import { CardGridSkeleton } from "./skeletons";

export function RecentListings() {
  const [books, setBooks] = useState<BookView[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchPublicListings()
      .then((r) => setBooks(r.map(toPublicBook).sort((a, b) => b.postedAt.localeCompare(a.postedAt)).slice(0, 8)))
      .catch(() => setFailed(true));
  }, []);

  if (failed)
    return (
      <div role="alert" className="pb-8">
        <p>We could not load the latest books right now.</p>
        <button onClick={() => window.location.reload()} className="mt-2 underline underline-offset-4">Try again</button>
      </div>
    );
  if (books === null)
    return (
      <div className="pb-8">
        <CardGridSkeleton count={8} />
      </div>
    );
  if (books.length === 0)
    return (
      <p className="fade-in pb-8">
        No books listed yet.{" "}
        <Link href="/sell" className="underline underline-offset-4">Be the first to list one.</Link>
      </p>
    );
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 pb-8 md:grid-cols-4">
      {books.map((b, i) => <li key={b.id} className="rise" style={{ "--d": Math.min(i, 7) } as React.CSSProperties}><BookCard b={b} eager={i < 2} /></li>)}
    </ul>
  );
}