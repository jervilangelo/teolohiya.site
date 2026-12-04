"use client";
import { useActionDialog } from "@/components/action-dialog";
import { bookHref, editHref } from "@/lib/routes";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/data";
import { client, fetchPublicListings } from "@/lib/data";
import { toBook, type BookView } from "@/lib/listing";
import { peso } from "@/lib/format";
import { timeAgo } from "@/lib/time";
import { RowsSkeleton } from "@/components/skeletons";

type Row = BookView & { live: boolean };

async function loadRows(): Promise<Row[]> {
  const { userId } = await getCurrentUser();
  const mine = (await client.models.Listing.list()).data.filter((listing) => listing.owner === userId).map(toBook);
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
  if (b.status === "SOLD") return { label: "Sold" };
  if (b.status === "WITHDRAWN") return { label: "Withdrawn" };
  if (b.status === "REJECTED") return { label: "Needs changes", note: b.rejectionReason ?? undefined };
  if (b.status === "REMOVED") return { label: "Removed by a moderator", note: b.rejectionReason ?? undefined };
  if (b.status === "ACTIVE" && b.live) return { label: "Live" };
  return { label: "Draft", note: "Not submitted for review yet." };
}

export function MyListings() {
  const ask = useActionDialog();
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

  async function run(id: string, call: () => Promise<void>, okMsg: string) {
    setMsg("");
    setBusyId(id);
    try {
      await call();
      setRows(await loadRows());
      setMsg(okMsg);
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "That did not work. Please try again.");
    }
    setBusyId("");
  }

  const submit = (b: Row) =>
    run(b.id, () => client.mutations.submitListing({ listingId: b.id }), "Submitted for review.");

  const withdraw = async (b: Row) => {
    if (!await ask({ title: "Withdraw listing?", message: b.title + " will go offline. You can edit and resubmit it later.", action: "Withdraw listing" })) return;
    return run(b.id, () => client.mutations.takeOffline({ listingId: b.id, status: "WITHDRAWN" }), "Your listing is offline.");
  };

  const remove = async (b: Row) => {
    if (!await ask({ title: "Delete listing?", message: b.title + " and its photos will be removed from this browser.", action: "Delete listing" })) return;
    return run(b.id, () => client.mutations.deleteListingSafe({ listingId: b.id }), "Listing deleted.");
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
      {msg && <p key={msg} role="status" className="dashboard-notice mt-6 text-sm">{msg}</p>}
      <Link href="/sell" className="mt-5 inline-block underline underline-offset-4">Create a demo listing</Link>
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
                    <span key={b.status} data-status={b.status} className="dashboard-status fade-in">{d.label}</span>
                    {b.status === "PENDING" && b.submittedAt && (
                      <span className="ml-2 text-xs text-[var(--muted)]">submitted {timeAgo(b.submittedAt).toLowerCase()}</span>
                    )}
                  </p>
                  {d.note && <p className="mt-1 max-w-xl text-sm text-[var(--muted)]">{d.note}</p>}
                </div>
                <div className="flex flex-wrap gap-5 text-sm">
                  {b.live && <Link href={bookHref(b.id)} className={act}>View</Link>}
                  {b.status !== "REMOVED" && <Link href={editHref(b.id)} className={act}>Edit</Link>}
                  {(b.status === "DRAFT" || b.status === "WITHDRAWN") && (
                    <button disabled={busy} onClick={() => submit(b)} className={act}>Submit for review</button>
                  )}
                  {(b.live || b.status === "PENDING") && (
                    <button disabled={busy} onClick={() => withdraw(b)} className={act}>Withdraw</button>
                  )}
                  {b.live && <button disabled={busy} onClick={() => run(b.id, () => client.mutations.takeOffline({ listingId: b.id, status: "SOLD" }), "Marked sold.")} className={act}>Mark sold</button>}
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