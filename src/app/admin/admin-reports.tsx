"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { fetchAuthSession } from "aws-amplify/auth";
import { client } from "@/lib/data";

type Row = { id: string; targetId: string; reason: string; title: string };

export function AdminReports() {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    try {
      const s = await fetchAuthSession();
      const g = s.tokens?.accessToken.payload["cognito:groups"];
      const ok = Array.isArray(g) && g.includes("admin");
      setAllowed(ok);
      if (!ok) return;
      const reports = await client.models.Report.list({
        authMode: "userPool",
        filter: { status: { eq: "OPEN" } },
      });
      const out: Row[] = [];
      for (const r of reports.data) {
        const l =
          r.targetType === "LISTING"
            ? (await client.models.Listing.get({ id: r.targetId }, { authMode: "userPool" })).data
            : null;
        out.push({
          id: r.id,
          targetId: r.targetId,
          reason: r.reason,
          title: l ? l.title + " (seller: " + l.sellerName + ", " + (l.status ?? "ACTIVE") + ")" : "(listing not found)",
        });
      }
      setRows(out);
    } catch {
      setMsg("Could not load reports.");
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function resolve(r: Row, removeListing: boolean) {
    setMsg("");
    try {
      if (removeListing) {
        await client.models.Listing.update({ id: r.targetId, status: "REMOVED" }, { authMode: "userPool" });
      }
      await client.models.Report.update({ id: r.id, status: "RESOLVED" }, { authMode: "userPool" });
      setRows((x) => x.filter((y) => y.id !== r.id));
    } catch {
      setMsg("Action failed. Check your admin access and try again.");
    }
  }

  if (allowed === null) return <p className="py-10">Loading...</p>;
  if (!allowed) return <p className="py-10">You are not authorized to view this page.</p>;

  return (
    <div className="mt-6">
      {msg && <p role="alert" className="mb-4 text-sm">{msg}</p>}
      {rows.length === 0 ? (
        <p>No open reports.</p>
      ) : (
        <ul className="divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
          {rows.map((r) => (
            <li key={r.id} className="py-4">
              <p className="serif text-xl">{r.title}</p>
              <p className="mt-1 whitespace-pre-line text-sm">{r.reason}</p>
              <div className="mt-3 flex flex-wrap gap-5 text-sm">
                <Link href={"/book/" + r.targetId} className="underline-offset-4 hover:underline">View listing</Link>
                <button onClick={() => resolve(r, true)} className="underline-offset-4 hover:underline">Remove listing</button>
                <button onClick={() => resolve(r, false)} className="underline-offset-4 hover:underline">Dismiss report</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}