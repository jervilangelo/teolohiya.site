import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { AuthGate } from "@/components/auth-gate";
import { MyListings } from "./my-listings";

export default function MyListingsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-6 pt-6">
        <h1 className="serif text-5xl tracking-tight">My listings</h1>
        <AuthGate><MyListings /></AuthGate>
      </main>
      <SiteFooter />
    </>
  );
}