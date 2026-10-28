"use client";
import { useEffect, useState } from "react";
import { fetchAuthSession } from "aws-amplify/auth";
import { ReportsPanel } from "@/components/reports-panel";

async function isAdmin(): Promise<boolean> {
  const s = await fetchAuthSession();
  const g = s.tokens?.accessToken.payload["cognito:groups"];
  return Array.isArray(g) && g.includes("admin");
}

export function AdminReports() {
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    let live = true;
    isAdmin()
      .then((ok) => { if (live) setAllowed(ok); })
      .catch(() => { if (live) setAllowed(false); });
    return () => { live = false; };
  }, []);

  if (allowed === null) return <p className="py-10">Loading...</p>;
  if (!allowed) return <p className="py-10">You are not authorized to view this page.</p>;
  return <ReportsPanel />;
}