import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { AuthGate } from "@/components/auth-gate";
import { TeamManager } from "./team-manager";

export default function TeamPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-6 pt-6">
        <h1 className="serif text-5xl tracking-tight">Admin</h1>
        <nav aria-label="Admin sections" className="mt-4 flex flex-wrap gap-6 text-sm">
          <Link href="/admin" className="underline-offset-4 hover:underline">Reports</Link>
          <Link href="/admin/team" aria-current="page" className="underline underline-offset-4">Team</Link>
          <Link href="/admin/reviews" className="underline-offset-4 hover:underline">Reviews &amp; audit</Link>
        </nav>
        <AuthGate access="admin"><TeamManager /></AuthGate>
      </main>
      <SiteFooter />
    </>
  );
}