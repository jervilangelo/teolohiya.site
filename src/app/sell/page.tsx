import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { SellGate } from "./sell-gate";

export default function Sell() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-6 pt-6">
        <h1 className="serif text-5xl tracking-tight">List a book</h1>
        <p className="mt-2 text-[var(--muted)]">Use fictional details and sample photos. Changes stay in this browser.</p>
        <SellGate />
      </main>
      <SiteFooter />
    </>
  );
}
