"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchAuthSession } from "aws-amplify/auth";
import { client } from "@/lib/data";

export function StaffRemove({ id }: { id: string }) {
  const router = useRouter();
  const [staff, setStaff] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    let live = true;
    fetchAuthSession()
      .then((s) => {
        const g = s.tokens?.accessToken.payload["cognito:groups"];
        if (live) setStaff(Array.isArray(g) && (g.includes("admin") || g.includes("moderator")));
      })
      .catch(() => {});
    return () => { live = false; };
  }, []);

  if (!staff) return null;

  async function remove() {
    const reason = (window.prompt("Why is this listing being removed? The seller will see this reason.") ?? "").trim();
    if (reason.length < 3) { setMsg("Removal cancelled: a reason is required."); return; }
    setMsg("");
    setBusy(true);
    try {
      const r = await client.mutations.removeListingSafe({ listingId: id, reason }, { authMode: "userPool" });
      if (r.errors?.length) throw new Error(r.errors[0].message);
      router.push("/moderate");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "That did not work. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="w-full border border-[var(--ink)]/30 p-3 text-sm">
      <p className="text-[var(--muted)]">Staff</p>
      <button disabled={busy} onClick={remove} className="mt-1 underline underline-offset-4 disabled:opacity-40">
        {busy ? "Removing..." : "Remove this listing"}
      </button>
      {msg && <p role="alert" className="mt-2">{msg}</p>}
    </div>
  );
}