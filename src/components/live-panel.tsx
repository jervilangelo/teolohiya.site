"use client";
import { useActionDialog } from "@/components/action-dialog";
import { bookHref } from "@/lib/routes";
import { useEffect, useState } from "react";
import Link from "next/link";
import { client, fetchPublicListings } from "@/lib/data";
import { toPublicBook, type BookView } from "@/lib/listing";
import { peso } from "@/lib/format";
import { timeAgo } from "@/lib/time";
import { RowsSkeleton } from "@/components/skeletons";

export function LivePanel() {
  const ask = useActionDialog();
  const [rows, setRows] = useState<BookView[] | null>(null);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    fetchPublicListings()
      .then((r) => {
        if (live) setRows(r.map(toPublicBook).sort((a, b) => b.postedAt.localeCompare(a.postedAt)));
      })
      .catch(() => { if (live) setMsg("Could not load live listings."); });
    return () => { live = false; };
  }, []);

  async function remove(b: BookView) {
    const confirmation = await ask({ title: "Remove listing?", message: "The seller will see the reason in their dashboard.", action: "Remove listing", reason: true });
    if (!confirmation) return;
    const reason = String(confirmation.get("reason")).trim();
    setMsg("");
    setBusy(true);
    try {
      await client.mutations.removeListingSafe({ listingId: b.id, reason });
      setRows((x) => x?.filter((y) => y.id !== b.id) ?? null);
      setMsg('"' + b.title + '" was removed. The seller can see your reason.');
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "That did not work. Please try again.");
    }
    setBusy(false);
  }

  if (rows === null) return msg ? <p role="alert" className="py-6">{msg}</p> : <RowsSkeleton />;

  const term = q.trim().toLowerCase();
  const shown = rows.filter(
    (b) =>
      !term ||
      b.title.toLowerCase().includes(term) ||
      b.author.toLowerCase().includes(term) ||
      b.sellerName.toLowerCase().includes(term)
  );

  return (
    <div className="mt-4">
      <label htmlFor="live-q" className="sr-only">Search live listings</label>
      <input
        id="live-q"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by title, author or seller"
        className="h-11 w-full max-w-md border border-[var(--ink)]/30 bg-transparent px-3 outline-none focus:border-[var(--green)]"
      />
      {msg && <p key={msg} role="status" className="dashboard-notice mt-4 text-sm">{msg}</p>}
      {shown.length === 0 ? (
        <p className="py-8">No live listings match.</p>
      ) : (
        <ul className="mt-4 divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
          {shown.map((b) => (
            <li key={b.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="serif text-lg">{b.title}</p>
                <p className="text-sm text-[var(--muted)]">
                  {b.author} &middot; {peso(b.price)} &middot; Seller: {b.sellerName} &middot; {timeAgo(b.postedAt).toLowerCase()}
                </p>
              </div>
              <div className="flex gap-5 text-sm">
                <Link href={bookHref(b.id)} className="underline-offset-4 hover:underline">View</Link>
                <button disabled={busy} onClick={() => remove(b)} className="underline-offset-4 hover:underline disabled:opacity-40">Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}