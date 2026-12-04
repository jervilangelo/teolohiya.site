"use client";
import { useActionDialog } from "@/components/action-dialog";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useRole, isStaff } from "@/lib/demo-role";
import { client } from "@/lib/data";

export function StaffRemove({ id }: { id: string }) {
  const ask = useActionDialog();
  const router = useRouter();
  const role = useRole();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  if (!isStaff(role)) return null;

  async function remove() {
    const confirmation = await ask({ title: "Remove listing?", message: "The seller will see the reason in their dashboard.", action: "Remove listing", reason: true });
    if (!confirmation) return;
    const reason = String(confirmation.get("reason")).trim();
    setMsg("");
    setBusy(true);
    try {
      await client.mutations.removeListingSafe({ listingId: id, reason });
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