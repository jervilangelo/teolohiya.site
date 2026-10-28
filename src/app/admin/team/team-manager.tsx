"use client";
import { useEffect, useState } from "react";
import { fetchAuthSession } from "aws-amplify/auth";
import { client } from "@/lib/data";
import { formatDate } from "@/lib/time";

type Person = { username: string; email: string; status: string; createdAt: string; role: string };
type Team = { admins: Person[]; moderators: Person[] };

function parse<T>(d: unknown): T {
  return (typeof d === "string" ? JSON.parse(d) : d) as T;
}

async function fetchIsAdmin(): Promise<boolean> {
  const s = await fetchAuthSession();
  const g = s.tokens?.accessToken.payload["cognito:groups"];
  return Array.isArray(g) && g.includes("admin");
}

async function fetchTeam(): Promise<Team> {
  const r = await client.queries.listTeam({ scope: "all" }, { authMode: "userPool" });
  if (r.errors?.length) throw new Error(r.errors[0].message);
  return parse<Team>(r.data);
}

export function TeamManager() {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [team, setTeam] = useState<Team | null>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Person[] | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const ok = await fetchIsAdmin();
        if (!live) return;
        setIsAdmin(ok);
        if (ok) {
          const t = await fetchTeam();
          if (live) setTeam(t);
        }
      } catch (err) {
        console.error("team load failed", err);
        if (live) setMsg("Could not load the team: " + (err instanceof Error ? err.message : String(err)));
      }
    })();
    return () => { live = false; };
  }, []);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    setBusy(true);
    try {
      const r = await client.queries.searchUsers({ query: query.trim() }, { authMode: "userPool" });
      if (r.errors?.length) throw new Error(r.errors[0].message);
      setResults(parse<Person[]>(r.data));
    } catch (err) {
      setResults(null);
      setMsg(err instanceof Error ? err.message : "Search failed.");
    }
    setBusy(false);
  }

  async function change(p: Person, enable: boolean) {
    if (!enable && !confirm("Remove moderator access for " + p.email + "?")) return;
    setMsg("");
    setBusy(true);
    try {
      const r = await client.mutations.setModerator(
        { username: p.username, enable },
        { authMode: "userPool" }
      );
      if (r.errors?.length) throw new Error(r.errors[0].message);
      const role = enable ? "moderator" : "member";
      setResults((x) => x?.map((y) => (y.username === p.username ? { ...y, role } : y)) ?? null);
      setTeam(await fetchTeam());
      setMsg(
        enable
          ? p.email + " is now a moderator. They need to log out and back in."
          : p.email + " is no longer a moderator."
      );
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "That did not work.");
    }
    setBusy(false);
  }

  if (isAdmin === null) return <p className="py-10">{msg || "Loading..."}</p>;
  if (!isAdmin) return <p className="py-10">You are not authorized to view this page.</p>;

  const action = "underline underline-offset-4 transition-opacity duration-150 hover:opacity-60 disabled:opacity-40";

  return (
    <div className="mt-8 space-y-12">
      {msg && <p role="status" className="text-sm">{msg}</p>}

      <section>
        <h2 className="serif text-2xl">Find an account</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Type the start of the person&apos;s email address. They must already be registered.
        </p>
        <form onSubmit={search} className="mt-4 flex max-w-lg border-b border-[var(--ink)]">
          <label htmlFor="team-q" className="sr-only">Email address</label>
          <input
            id="team-q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="name@example.com"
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
                  {p.role === "moderator" && (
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
          <p className="mt-3 text-sm">Loading...</p>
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
                      <button disabled={busy} onClick={() => change(p, false)} className={action}>Remove</button>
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