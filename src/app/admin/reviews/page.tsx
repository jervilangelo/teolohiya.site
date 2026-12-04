import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { AuthGate } from "@/components/auth-gate";
import { ModerationDashboard } from "@/app/moderate/moderation-dashboard";

export default function AdminReviews() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-5xl px-6 pt-6">
        <h1 className="serif text-5xl tracking-tight">Administrative reviews</h1>
        <nav aria-label="Admin sections" className="mt-4 flex flex-wrap gap-6 text-sm">
          <Link href="/admin" className="underline-offset-4 hover:underline">Reports</Link>
          <Link href="/admin/team" className="underline-offset-4 hover:underline">Team</Link>
          <Link href="/admin/reviews" aria-current="page" className="underline underline-offset-4">Reviews &amp; audit</Link>
        </nav>
        <AuthGate access="admin"><ModerationDashboard auditOnly /></AuthGate>
      </main>
      <SiteFooter />
    </>
  );
}
