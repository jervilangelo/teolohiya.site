"use client";
import { useActionDialog } from "@/components/action-dialog";
import { bookHref } from "@/lib/routes";
import { useEffect, useState } from "react";
import Link from "next/link";
import { client } from "@/lib/data";
import { RowsSkeleton } from "./skeletons";
import { timeAgo } from "@/lib/time";

type Row = { id: string; targetId: string; reason: string; title: string; live: boolean; createdAt: string };

async function loadReports(): Promise<Row[]> {
  const reports = await client.models.Report.list();
  const rows: Row[] = [];
  for (const r of reports.data) {
    let title = "(listing not found)";
    let live = false;
    if (r.targetType === "LISTING") {
      const l = (await client.models.Listing.get({ id: r.targetId })).data;
      if (l) title = l.title + " (seller: " + l.sellerName + ", " + (l.status ?? "draft") + ")";
      live = !!(await client.models.PublicListing.get({ id: r.targetId })).data;
    }
    rows.push({ id: r.id, targetId: r.targetId, reason: r.reason, title, live, createdAt: r.createdAt });
  }
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function ReportsPanel() {
  const ask = useActionDialog();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    loadReports()
      .then((r) => { if (live) setRows(r); })
      .catch(() => { if (live) setMsg("Could not load reports."); });
    return () => { live = false; };
  }, []);

  async function resolve(r: Row, removeListing: boolean) {
    setMsg("");
    let reason = "";
    if (removeListing) {
      const confirmation = await ask({ title: "Remove listing?", message: "The seller will see the reason in their dashboard.", action: "Remove listing", reason: true });
      if (!confirmation) return;
      reason = String(confirmation.get("reason")).trim();
    }
    setBusy(true);
    try {
      await client.mutations.resolveReport({ id: r.id, removalReason: removeListing ? reason : undefined });
      setRows(await loadReports());
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Action failed. Please try again.");
    }
    setBusy(false);
  }

  if (rows === null) return msg ? <p role="alert" className="py-6">{msg}</p> : <RowsSkeleton label="Loading reports" />;

  return (
    <div className="mt-4">
      {msg && <p key={msg} role="alert" className="dashboard-notice mb-4 text-sm">{msg}</p>}
      {rows.length === 0 ? (
        <p>No open reports.</p>
      ) : (
        <ul className="divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
          {rows.map((r) => (
            <li key={r.id} className="py-4">
              <p className="serif text-xl">{r.title}</p>
              <p className="mt-1 whitespace-pre-line text-sm">{r.reason}</p>
              <p className="mt-1 text-xs text-[var(--muted)]">Reported {timeAgo(r.createdAt).toLowerCase()}</p>
              <div className="mt-3 flex flex-wrap gap-5 text-sm">
                {r.live && <Link href={bookHref(r.targetId)} className="underline-offset-4 hover:underline">View listing</Link>}
                <button disabled={busy || !r.live} onClick={() => resolve(r, true)} className="underline-offset-4 hover:underline disabled:opacity-40">Remove listing</button>
                <button disabled={busy} onClick={() => resolve(r, false)} className="underline-offset-4 hover:underline disabled:opacity-40">Dismiss report</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}