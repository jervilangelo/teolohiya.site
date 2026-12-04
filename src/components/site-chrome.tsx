import { ResetDemo } from "./reset-demo";
import Link from "next/link";
import { HeaderNav } from "./header-nav";
import { SITE } from "@/lib/site";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--green)]";

export function SiteHeader() {
  return (
    <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
      <Link
        href="/"
        aria-label="Teolohiya.site, home"
        className={`serif text-[22px] leading-none md:text-2xl ${focus}`}
      >
        Teolohiya<span className="text-[var(--green)]">.site</span>
        <span className="ml-2 align-middle font-sans text-xs text-[var(--muted)]">Demo Mode</span>
      </Link>
      <HeaderNav />
    </header>
  );
}

const footerLink = "underline-offset-4 transition-opacity duration-150 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8fb39c]";

export function SiteFooter() {
  return (
    <footer className="mt-24 overflow-hidden bg-[var(--ink)] px-6 pt-12 pb-5 text-[var(--cream)]">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <p className="serif max-w-sm text-2xl leading-snug">
            An interactive demo for Christian theological book listings in the Philippines.
          </p>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
            <Link href="/guidelines#about" className={footerLink}>About Teolohiya.site</Link>
            <Link href="/guidelines" className={footerLink}>Community guidelines</Link>
            <Link href="/guidelines#safety" className={footerLink}>Safety information</Link>
            <Link href="/guidelines#privacy" className={footerLink}>Privacy</Link>
            <Link href="/guidelines#reporting" className={footerLink}>Report a concern</Link>
            <ResetDemo />
            <a href={"mailto:" + SITE.contactEmail} className={footerLink}>Project contact</a>
          </nav>
        </div>
        <p className="mt-8 max-w-xl text-sm text-[#cfc8b8]">
          Demo only. Listings, accounts and moderation actions are simulated. No real books are offered for sale.
        </p>
        <p aria-hidden className="serif mt-10 -ml-1 whitespace-nowrap text-[11.5vw] leading-[0.8] tracking-tighter">
          Teolohiya<span className="text-[#8fb39c]">.site</span>
        </p>
        <p className="mt-6 text-xs text-[#cfc8b8]">&copy; 2026 Teolohiya.site. All rights reserved.</p>
      </div>
    </footer>
  );
}