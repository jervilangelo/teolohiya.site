"use client";
import { useActionDialog } from "@/components/action-dialog";
import { useEffect, useState } from "react";
import { client } from "@/lib/data";
import { RowsSkeleton } from "@/components/skeletons";
import { formatDate } from "@/lib/time";

type Person = { username: string; email: string; status: string; createdAt: string; role: string };
export function TeamManager() {
  const ask = useActionDialog();
  const [team, setTeam] = useState<Awaited<ReturnType<typeof client.queries.listTeam>>["data"] | null>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Person[] | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    client.queries.listTeam().then(({ data }) => { if (live) setTeam(data); })
      .catch(() => { if (live) setMsg("Could not load the demo team."); });
    return () => { live = false; };
  }, []);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    setBusy(true);
    try {
      const r = await client.queries.searchUsers({ query: query.trim() });
      setResults(r.data);
    } catch (err) {
      setResults(null);
      setMsg(err instanceof Error ? err.message : "Search failed.");
    }
    setBusy(false);
  }

  async function change(p: Person, enable: boolean) {
    if (!enable && !await ask({ title: "Remove moderator access?", message: p.email + " will return to the Member role.", action: "Remove access" })) return;
    setMsg("");
    setBusy(true);
    try {
      await client.mutations.setModerator(
        { username: p.username, enable }
      );
      const role = enable ? "moderator" : "member";
      setResults((x) => x?.map((y) => (y.username === p.username ? { ...y, role } : y)) ?? null);
      setTeam((await client.queries.listTeam()).data);
      setMsg(
        enable
          ? p.email + " is now a moderator."
          : p.email + " is no longer a moderator."
      );
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "That did not work.");
    }
    setBusy(false);
  }


  const action = "underline underline-offset-4 transition-opacity duration-150 hover:opacity-60 disabled:opacity-40";

  return (
    <div className="mt-8 space-y-12">
      {msg && <p role="status" className="text-sm">{msg}</p>}

      <section>
        <h2 className="serif text-2xl">Find an account</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Search fictional accounts by email prefix, such as member or reader.
        </p>
        <form onSubmit={search} className="mt-4 flex max-w-lg border-b border-[var(--ink)]">
          <label htmlFor="team-q" className="sr-only">Email address</label>
          <input
            id="team-q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="reader@example.invalid"
            className="h-12 flex-1 bg-transparent outline-none placeholder:text-[var(--muted)]"
          />
          <button disabled={busy} className="px-2 font-medium text-[var(--green)] disabled:opacity-50">Search</button>
        </form>
        {results && (
          results.length === 0 ? (
            <p className="mt-4 text-sm">No accounts found.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
              {results.map((p) => (
                <li key={p.username} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p>{p.email}</p>
                    <p className="text-xs text-[var(--muted)]">
                      {p.role} &middot; joined {formatDate(p.createdAt)}
                    </p>
                  </div>
                  {p.role === "member" && (
                    <button disabled={busy} onClick={() => change(p, true)} className={action}>Make moderator</button>
                  )}
                  {p.role === "moderator" && p.username !== "moderator" && (
                    <button disabled={busy} onClick={() => change(p, false)} className={action}>Remove moderator</button>
                  )}
                </li>
              ))}
            </ul>
          )
        )}
      </section>

      <section>
        <h2 className="serif text-2xl">Current team</h2>
        {!team ? (
          <RowsSkeleton count={2} label="Loading the team" />
        ) : (
          <div className="mt-3 space-y-6">
            <div>
              <h3 className="text-sm text-[var(--muted)]">Admins</h3>
              <ul className="mt-1">
                {team.admins.map((p) => <li key={p.username}>{p.email}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-sm text-[var(--muted)]">Moderators</h3>
              {team.moderators.length === 0 ? (
                <p className="mt-1 text-sm">No moderators yet.</p>
              ) : (
                <ul className="mt-1 divide-y divide-[var(--ink)]/15">
                  {team.moderators.map((p) => (
                    <li key={p.username} className="flex items-center justify-between gap-3 py-2">
                      <span>{p.email}</span>
                      {p.username !== "moderator" && <button disabled={busy} onClick={() => change(p, false)} className={action}>Remove</button>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}