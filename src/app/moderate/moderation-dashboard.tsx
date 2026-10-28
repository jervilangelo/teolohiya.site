"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchAuthSession, getCurrentUser } from "aws-amplify/auth";
import { client, fetchPublicListings } from "@/lib/data";
import { toBook, safeUrl, type BookView } from "@/lib/listing";
import { peso } from "@/lib/format";
import { timeAgo, formatDateTime } from "@/lib/time";
import { PhotoGallery } from "@/components/photo-gallery";
import { ReportsPanel } from "@/components/reports-panel";
import { LivePanel } from "@/components/live-panel";
import { RowsSkeleton } from "@/components/skeletons";

type Log = {
  id: string;
  action: string;
  listingId?: string | null;
  actorName?: string | null;
  actorId: string;
  reason?: string | null;
  createdAt: string;
};
type Data = { me: string; isAdmin: boolean; listings: BookView[]; liveIds: Set<string>; logs: Log[] };
type Tab = "queue" | "live" | "reports" | "history";

const ACTION_LABEL: Record<string, string> = {
  SUBMITTED: "Submitted for review",
  APPROVED: "Approved",
  REJECTED: "Rejected",
  REMOVED: "Removed",
  WITHDRAWN: "Taken offline by seller",
  DELETED: "Deleted by seller",
  ROLE_GRANTED: "Moderator added",
  ROLE_REVOKED: "Moderator removed",
  MIGRATED: "Existing listing carried over",
};

async function loadAll(): Promise<Data | null> {
  const s = await fetchAuthSession();
  const g = s.tokens?.accessToken.payload["cognito:groups"];
  const groups = Array.isArray(g) ? g : [];
  const isAdmin = groups.includes("admin");
  if (!isAdmin && !groups.includes("moderator")) return null;
  const { userId } = await getCurrentUser();

  const listings: BookView[] = [];
  let token: string | null | undefined;
  do {
    const r = await client.models.Listing.list({ authMode: "userPool", nextToken: token });
    listings.push(...r.data.map(toBook));
    token = r.nextToken;
  } while (token && listings.length < 2000);

  const liveIds = new Set((await fetchPublicListings()).map((p) => p.id));

  const logs: Log[] = [];
  let t2: string | null | undefined;
  do {
    const r = await client.models.ModerationLog.list({ authMode: "userPool", nextToken: t2 });
    logs.push(...r.data.map((x) => ({
      id: x.id,
      action: x.action ?? "",
      listingId: x.listingId,
      actorName: x.actorName,
      actorId: x.actorId,
      reason: x.reason,
      createdAt: x.createdAt,
    })));
    t2 = r.nextToken;
  } while (t2 && logs.length < 1000);

  return { me: userId, isAdmin, listings, liveIds, logs };
}

export function ModerationDashboard() {
  const [data, setData] = useState<Data | null | undefined>(undefined);
  const [tab, setTab] = useState<Tab>("queue");
  const [openId, setOpenId] = useState("");
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    loadAll()
      .then((d) => { if (live) setData(d); })
      .catch(() => { if (live) setMsg("Could not load the dashboard."); });
    return () => { live = false; };
  }, []);

  async function decide(b: BookView, decision: "APPROVE" | "REJECT") {
    setMsg("");
    if (decision === "REJECT" && reason.trim().length < 3) {
      setMsg("Please write a reason for the seller (at least 3 characters).");
      return;
    }
    setBusy(true);
    try {
      const r = await client.mutations.reviewListing(
        {
          listingId: b.id,
          decision,
          reason: decision === "REJECT" ? reason.trim() : undefined,
          seenUpdatedAt: b.updatedAt ?? "",
        },
        { authMode: "userPool" }
      );
      if (r.errors?.length) throw new Error(r.errors[0].message);
      setOpenId("");
      setReason("");
      setData(await loadAll());
      setMsg(decision === "APPROVE" ? "Approved and published." : "Rejected. The seller can see your reason.");
    } catch (err) {
      const m = err instanceof Error ? err.message : "That did not work. Please try again.";
      setMsg(m);
      if (m.includes("changed after")) {
        setOpenId("");
        setData(await loadAll());
      }
    }
    setBusy(false);
  }

  if (data === undefined) return msg ? <p role="alert" className="py-10">{msg}</p> : <RowsSkeleton />;
  if (data === null) return <p className="py-10">You are not authorized to view this page.</p>;

  const byId = new Map(data.listings.map((l) => [l.id, l]));
  const queue = data.listings
    .filter((l) => l.status === "PENDING")
    .sort((a, b) => (a.submittedAt ?? "").localeCompare(b.submittedAt ?? ""));
  const counts = [
    ["Waiting for review", queue.length],
    ["Live", data.liveIds.size],
    ["Needs changes", data.listings.filter((l) => l.status === "REJECTED").length],
    ["Removed", data.listings.filter((l) => l.status === "REMOVED").length],
  ] as const;
  const logs = data.logs
    .filter((l) => data.isAdmin || !l.action.startsWith("ROLE_"))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 100);

  const tabBtn = (t: Tab, label: string) => (
    <button
      onClick={() => setTab(t)}
      aria-current={tab === t ? "page" : undefined}
      className={"underline-offset-4 hover:underline " + (tab === t ? "underline" : "")}
    >
      {label}
    </button>
  );

  return (
    <div className="fade-in">
      <dl className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
        {counts.map(([label, n]) => (
          <div key={label}>
            <dt className="text-sm text-[var(--muted)]">{label}</dt>
            <dd className="serif text-4xl tabular-nums">{n}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex gap-6 border-b border-[var(--ink)]/20 pb-3 text-sm">
        {tabBtn("queue", "Review queue (" + queue.length + ")")}
        {tabBtn("live", "Live listings")}
        {tabBtn("reports", "Reports")}
        {tabBtn("history", "History")}
      </div>

      {msg && <p role="status" className="mt-4 text-sm">{msg}</p>}

      {tab === "queue" && (
        queue.length === 0 ? (
          <p className="py-10">Nothing is waiting for review.</p>
        ) : (
          <ul className="divide-y divide-[var(--ink)]/15">
            {queue.map((b) => {
              const own = (b.owner ?? "").startsWith(data.me);
              const blocked = own && !data.isAdmin;
              const isOpen = openId === b.id;
              const contact = safeUrl(b.contactLink);
              return (
                <li key={b.id} className="py-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="serif text-xl">{b.title}</p>
                      <p className="text-sm text-[var(--muted)]">
                        {b.author} &middot; {peso(b.price)} &middot; {b.condition}
                      </p>
                      <p className="text-sm">
                        Seller: {b.sellerName}
                        {b.submittedAt && (
                          <span className="text-[var(--muted)]"> &middot; submitted {timeAgo(b.submittedAt).toLowerCase()}</span>
                        )}
                      </p>
                      {data.liveIds.has(b.id) && (
                        <p className="mt-1 text-xs">
                          <span className="border border-[var(--ink)]/30 px-2 py-0.5">Update to a live listing</span>
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => { setOpenId(isOpen ? "" : b.id); setReason(""); setMsg(""); }}
                      aria-expanded={isOpen}
                      className="text-sm underline underline-offset-4"
                    >
                      {isOpen ? "Close" : "Review"}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="fade-in mt-6 grid gap-8 md:grid-cols-[minmax(0,17rem)_1fr]">
                      <PhotoGallery paths={b.photoPaths} title={b.title} color={b.color} />
                      <div>
                        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
                          <dt className="text-[var(--muted)]">Category</dt><dd>{b.category}</dd>
                          <dt className="text-[var(--muted)]">Condition</dt><dd>{b.condition}</dd>
                          <dt className="text-[var(--muted)]">Transaction</dt><dd>{b.transaction}</dd>
                          <dt className="text-[var(--muted)]">Location</dt><dd>{b.city}, {b.province}</dd>
                          <dt className="text-[var(--muted)]">Contact</dt>
                          <dd>{contact ? <a href={contact} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{contact}</a> : "None"}</dd>
                        </dl>
                        {b.notes && <p className="mt-4 whitespace-pre-line text-sm">{b.notes}</p>}

                        {blocked ? (
                          <p className="mt-6 text-sm">This is your own listing. Another reviewer needs to approve it.</p>
                        ) : (
                          <div className="mt-6 space-y-4">
                            {own && <p className="text-xs text-[var(--muted)]">This is your own listing. Approving it will be recorded in the audit log.</p>}
                            <button
                              disabled={busy}
                              onClick={() => decide(b, "APPROVE")}
                              className="h-11 bg-[var(--green)] px-6 text-[var(--cream)] transition-colors duration-150 hover:bg-[#243a2e] disabled:opacity-60"
                            >
                              {busy ? "Working..." : "Approve"}
                            </button>
                          </div>
                        )}

                        <div className="mt-6">
                          <label htmlFor={"reason-" + b.id} className="text-sm">Reject with a reason (the seller will see it)</label>
                          <textarea
                            id={"reason-" + b.id}
                            rows={2}
                            maxLength={500}
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            className="mt-1 w-full border border-[var(--ink)]/30 bg-transparent p-3 outline-none focus:border-[var(--green)]"
                          />
                          <button
                            disabled={busy}
                            onClick={() => decide(b, "REJECT")}
                            className="mt-2 text-sm underline underline-offset-4 disabled:opacity-40"
                          >
                            Reject listing
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )
      )}

      {tab === "live" && <LivePanel />}

      {tab === "reports" && <ReportsPanel />}

      {tab === "history" && (
        logs.length === 0 ? (
          <p className="py-10">No activity yet.</p>
        ) : (
          <ul className="divide-y divide-[var(--ink)]/15">
            {logs.map((l) => {
              const book = l.listingId ? byId.get(l.listingId) : undefined;
              return (
                <li key={l.id} className="py-3 text-sm">
                  <p>
                    <span className="font-medium">{ACTION_LABEL[l.action] ?? l.action}</span>
                    {l.listingId && (
                      <span> &middot; {book ? book.title : "(deleted listing)"}</span>
                    )}
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    by {l.actorName || l.actorId} &middot;{" "}
                    <time dateTime={l.createdAt} title={formatDateTime(l.createdAt)}>{timeAgo(l.createdAt)}</time>
                    {l.reason ? " · " + l.reason : ""}
                  </p>
                </li>
              );
            })}
          </ul>
        )
      )}

      <p className="mt-10 text-sm text-[var(--muted)]">
        {data.isAdmin ? <Link href="/admin/team" className="underline underline-offset-4">Manage the team</Link> : null}
      </p>
    </div>
  );
}