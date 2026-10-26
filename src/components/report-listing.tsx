"use client";
import { useState } from "react";
import Link from "next/link";
import { getCurrentUser } from "aws-amplify/auth";
import { client } from "@/lib/data";

export function ReportListing({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error" | "login">("idle");

  async function start() {
    try {
      await getCurrentUser();
      setOpen(true);
    } catch {
      setState("login");
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    try {
      const r = await client.models.Report.create(
        { targetType: "LISTING", targetId: id, reason: reason.trim(), status: "OPEN" },
        { authMode: "userPool" }
      );
      if (r.errors) throw new Error("report failed");
      setState("done");
      setOpen(false);
    } catch {
      setState("error");
    }
  }

  if (state === "done") return <p role="status" className="text-sm">Thanks. A moderator will review this listing.</p>;
  if (state === "login")
    return (
      <p className="text-sm">
        <Link href="/login" className="underline underline-offset-4">Log in</Link> to report a listing.
      </p>
    );

  return (
    <div>
      {!open && (
        <button onClick={start} className="text-sm underline-offset-4 hover:underline">Report this listing</button>
      )}
      {open && (
        <form onSubmit={submit} className="mt-2 grid max-w-md gap-2">
          <label htmlFor="reason" className="text-sm">What is wrong with this listing?</label>
          <textarea
            id="reason" required minLength={5} maxLength={500} rows={3}
            value={reason} onChange={(e) => setReason(e.target.value)}
            className="border border-[var(--ink)]/30 bg-transparent p-3 outline-none focus:border-[var(--green)]"
          />
          <div className="flex gap-4">
            <button disabled={state === "busy"} className="h-10 bg-[var(--green)] px-5 text-[var(--cream)] disabled:opacity-60">
              {state === "busy" ? "Sending..." : "Send report"}
            </button>
            <button type="button" onClick={() => setOpen(false)} className="text-sm underline-offset-4 hover:underline">Cancel</button>
          </div>
          {state === "error" && <p role="alert" className="text-sm">Could not send the report. Please try again.</p>}
        </form>
      )}
    </div>
  );
}