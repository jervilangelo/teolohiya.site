import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { AuthGate } from "@/components/auth-gate";
import { ModerationDashboard } from "./moderation-dashboard";

export default function ModeratePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-5xl px-6 pt-6">
        <h1 className="serif text-5xl tracking-tight">Moderation</h1>
        <AuthGate access="staff"><ModerationDashboard /></AuthGate>
      </main>
      <SiteFooter />
    </>
  );
}