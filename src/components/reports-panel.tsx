"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { client } from "@/lib/data";
import { timeAgo } from "@/lib/time";

type Row = { id: string; targetId: string; reason: string; title: string; live: boolean; createdAt: string };

async function loadReports(): Promise<Row[]> {
  const reports = await client.models.Report.list({
    authMode: "userPool",
    filter: { status: { eq: "OPEN" } },
  });
  const rows: Row[] = [];
  for (const r of reports.data) {
    let title = "(listing not found)";
    let live = false;
    if (r.targetType === "LISTING") {
      const l = (await client.models.Listing.get({ id: r.targetId }, { authMode: "userPool" })).data;
      if (l) title = l.title + " (seller: " + l.sellerName + ", " + (l.status ?? "draft") + ")";
      live = !!(await client.models.PublicListing.get({ id: r.targetId }, { authMode: "userPool" })).data;
    }
    rows.push({ id: r.id, targetId: r.targetId, reason: r.reason, title, live, createdAt: r.createdAt });
  }
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function ReportsPanel() {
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
      reason = (window.prompt("Why is this listing being removed? The seller will see this reason.") ?? "").trim();
      if (reason.length < 3) { setMsg("Removal cancelled: a reason is required."); return; }
    }
    setBusy(true);
    try {
      if (removeListing) {
        const x = await client.mutations.removeListingSafe({ listingId: r.targetId, reason }, { authMode: "userPool" });
        if (x.errors?.length) throw new Error(x.errors[0].message);
      }
      const u = await client.models.Report.update({ id: r.id, status: "RESOLVED" }, { authMode: "userPool" });
      if (u.errors?.length) throw new Error(u.errors[0].message);
      setRows(await loadReports());
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Action failed. Please try again.");
    }
    setBusy(false);
  }

  if (rows === null) return msg ? <p role="alert" className="py-6">{msg}</p> : <p className="py-6">Loading...</p>;

  return (
    <div className="mt-4">
      {msg && <p role="alert" className="mb-4 text-sm">{msg}</p>}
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
                {r.live && <Link href={"/book/" + r.targetId} className="underline-offset-4 hover:underline">View listing</Link>}
                <button disabled={busy} onClick={() => resolve(r, true)} className="underline-offset-4 hover:underline disabled:opacity-40">Remove listing</button>
                <button disabled={busy} onClick={() => resolve(r, false)} className="underline-offset-4 hover:underline disabled:opacity-40">Dismiss report</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}