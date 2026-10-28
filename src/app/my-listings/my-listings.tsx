"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getCurrentUser } from "aws-amplify/auth";
import { client, fetchPublicListings } from "@/lib/data";
import { toBook, type BookView } from "@/lib/listing";
import { peso } from "@/lib/format";
import { timeAgo } from "@/lib/time";
import { RowsSkeleton } from "@/components/skeletons";

type Row = BookView & { live: boolean };

async function loadRows(): Promise<Row[]> {
  const { userId } = await getCurrentUser();
  const mine: BookView[] = [];
  let nextToken: string | null | undefined;
  do {
    const res = await client.models.Listing.list({ authMode: "userPool", nextToken });
    mine.push(...res.data.filter((l) => l.owner?.startsWith(userId)).map(toBook));
    nextToken = res.nextToken;
  } while (nextToken);
  const live = new Set((await fetchPublicListings()).map((p) => p.id));
  return mine
    .map((b) => ({ ...b, live: live.has(b.id) }))
    .sort((a, b) => b.postedAt.localeCompare(a.postedAt));
}

function describe(b: Row): { label: string; note?: string } {
  if (b.status === "PENDING") {
    return {
      label: "Waiting for review",
      note: b.live ? "Your previous version stays live until this is approved." : undefined,
    };
  }
  if (b.status === "REJECTED") return { label: "Needs changes", note: b.rejectionReason ?? undefined };
  if (b.status === "REMOVED") return { label: "Removed by a moderator", note: b.rejectionReason ?? undefined };
  if (b.status === "ACTIVE" && b.live) return { label: "Live" };
  return { label: "Draft", note: "Not submitted for review yet." };
}

export function MyListings() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [msg, setMsg] = useState("");
  const [busyId, setBusyId] = useState("");

  useEffect(() => {
    let live = true;
    loadRows()
      .then((r) => { if (live) setRows(r); })
      .catch(() => { if (live) setMsg("Couldn't load your listings. Please refresh."); });
    return () => { live = false; };
  }, []);

  async function run(id: string, call: () => Promise<{ errors?: readonly { message: string }[] | null }>, okMsg: string) {
    setMsg("");
    setBusyId(id);
    try {
      const r = await call();
      if (r.errors?.length) throw new Error(r.errors[0].message);
      setRows(await loadRows());
      setMsg(okMsg);
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "That did not work. Please try again.");
    }
    setBusyId("");
  }

  const submit = (b: Row) =>
    run(b.id, () => client.mutations.submitListing({ listingId: b.id }, { authMode: "userPool" }), "Submitted for review.");

  const withdraw = (b: Row) => {
    if (!confirm('Take "' + b.title + '" offline? You can edit it and submit it again later.')) return;
    return run(b.id, () => client.mutations.withdrawListingSafe({ listingId: b.id }, { authMode: "userPool" }), "Your listing is offline.");
  };

  const remove = (b: Row) => {
    if (!confirm('Delete "' + b.title + '"? This also deletes its photos and can\'t be undone.')) return;
    return run(b.id, () => client.mutations.deleteListingSafe({ listingId: b.id }, { authMode: "userPool" }), "Listing deleted.");
  };

  if (rows === null) return msg ? <p role="alert" className="py-10">{msg}</p> : <RowsSkeleton />;
  if (rows.length === 0)
    return (
      <div className="fade-in py-10">
        <p className="serif text-2xl">You have no listings yet.</p>
        <Link href="/sell" className="mt-3 inline-block underline underline-offset-4">List your first book</Link>
      </div>
    );

  const act = "underline-offset-4 hover:underline disabled:opacity-40";

  return (
    <div className="fade-in">
      {msg && <p role="status" className="mt-6 text-sm">{msg}</p>}
      <ul className="mt-6 divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
        {rows.map((b) => {
          const d = describe(b);
          const busy = busyId === b.id;
          return (
            <li key={b.id} className="py-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="serif text-xl">{b.title}</p>
                  <p className="text-sm text-[var(--muted)]">
                    {b.author} &middot; {peso(b.price)} &middot; {b.condition} &middot; {b.city}
                  </p>
                  <p className="mt-1 text-sm">
                    <span className="border border-[var(--ink)]/30 px-2 py-0.5 text-xs">{d.label}</span>
                    {b.status === "PENDING" && b.submittedAt && (
                      <span className="ml-2 text-xs text-[var(--muted)]">submitted {timeAgo(b.submittedAt).toLowerCase()}</span>
                    )}
                  </p>
                  {d.note && <p className="mt-1 max-w-xl text-sm text-[var(--muted)]">{d.note}</p>}
                </div>
                <div className="flex flex-wrap gap-5 text-sm">
                  {b.live && <Link href={"/book/" + b.id} className={act}>View</Link>}
                  {b.status !== "REMOVED" && <Link href={"/my-listings/" + b.id + "/edit"} className={act}>Edit</Link>}
                  {(b.status == null || (b.status === "ACTIVE" && !b.live)) && (
                    <button disabled={busy} onClick={() => submit(b)} className={act}>Submit for review</button>
                  )}
                  {b.live && b.status !== "REMOVED" && (
                    <button disabled={busy} onClick={() => withdraw(b)} className={act}>Take offline</button>
                  )}
                  <button disabled={busy} onClick={() => remove(b)} className={act}>Delete</button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}