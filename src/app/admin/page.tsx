import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { AuthGate } from "@/components/auth-gate";
import { AdminReports } from "./admin-reports";

export default function AdminPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-6 pt-6">
        <h1 className="serif text-5xl tracking-tight">Reports</h1>
        <AuthGate><AdminReports /></AuthGate>
      </main>
      <SiteFooter />
    </>
  );
}