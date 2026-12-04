import { Suspense } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { AuthGate } from "@/components/auth-gate";
import { QueryEditListing } from "./edit-listing";

export default function EditPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-6 pt-6">
        <h1 className="serif text-5xl tracking-tight">Edit listing</h1>
        <AuthGate><Suspense fallback={<p>Loading...</p>}><QueryEditListing /></Suspense></AuthGate>
      </main>
      <SiteFooter />
    </>
  );
}