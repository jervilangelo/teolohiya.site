"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { getCurrentUser } from "aws-amplify/auth";
import { client } from "@/lib/data";
import { deletePhotos } from "@/lib/photos";
import { toBook, type BookView } from "@/lib/listing";
import { peso } from "@/lib/format";
import { RowsSkeleton } from "@/components/skeletons";

export function MyListings() {
  const [rows, setRows] = useState<BookView[] | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const { userId } = await getCurrentUser();
      const out: BookView[] = [];
      let nextToken: string | null | undefined;
      do {
        const res = await client.models.Listing.list({ authMode: "userPool", nextToken });
        out.push(...res.data.filter((l) => l.owner?.startsWith(userId)).map(toBook));
        nextToken = res.nextToken;
      } while (nextToken);
      setRows(out.sort((a, b) => b.posted.localeCompare(a.posted)));
    } catch {
      setError("Couldn't load your listings. Please refresh.");
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function remove(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This can't be undone.`)) return;
    try {
      const row = rows?.find((x) => x.id === id);
      await client.models.Listing.delete({ id }, { authMode: "userPool" });
      if (row) await deletePhotos(row.photoPaths);
      setRows((r) => r?.filter((x) => x.id !== id) ?? null);
    } catch {
      setError("Could not delete. Please try again.");
    }
  }

  if (error) return <p role="alert" className="py-10">{error}</p>;
  if (rows === null) return <RowsSkeleton />;
  if (rows.length === 0)
    return <p className="py-10">You have no listings yet. <Link href="/sell" className="underline underline-offset-4">List your first book.</Link></p>;

  return (
    <ul className="mt-6 divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
      {rows.map((b) => (
        <li key={b.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
          <div>
            <p className="serif text-xl">{b.title}</p>
            <p className="text-sm text-[var(--muted)]">{b.author} · {peso(b.price)} · {b.condition} · {b.city}</p>
          </div>
          <div className="flex gap-5 text-sm">
            <Link href={`/book/${b.id}`} className="underline-offset-4 hover:underline">View</Link>
            <Link href={`/my-listings/${b.id}/edit`} className="underline-offset-4 hover:underline">Edit</Link>
            <button onClick={() => remove(b.id, b.title)} className="underline-offset-4 hover:underline">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
