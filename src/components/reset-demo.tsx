"use client";
import { useActionDialog } from "./action-dialog";
import { useState } from "react";
import { resetDemo } from "@/lib/data";
import { setRole } from "@/lib/demo-role";

export function ResetDemo() {
  const ask = useActionDialog();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function reset() {
    if (!await ask({ title: "Reset demo?", message: "This restores sample listings and clears changes in this browser.", action: "Reset demo" })) return;
    setBusy(true);
    try {
      await resetDemo();
      setRole("guest");
      window.location.reload();
    } catch {
      setStatus("The demo could not be reset. Check browser storage settings and try again.");
      setBusy(false);
    }
  }

  return (
    <div>
      <button type="button" disabled={busy} onClick={reset} className="text-sm underline-offset-4 hover:underline disabled:opacity-50">
        {busy ? "Resetting..." : "Reset Demo"}
      </button>
      {status && <p role="alert" className="mt-2 text-sm">{status}</p>}
    </div>
  );
}
