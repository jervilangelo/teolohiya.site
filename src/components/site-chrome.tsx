import Link from "next/link";
import { AuthNav } from "./auth-nav";

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
      <Link href="/" className="serif text-2xl">Teolohiya</Link>
      <nav aria-label="Main" className="flex items-center gap-6 text-sm">
        <Link href="/browse" className="transition-opacity hover:opacity-60">Browse</Link>
        <Link href="/guidelines" className="transition-opacity hover:opacity-60">Guidelines</Link>
        <AuthNav />
        <Link href="/sell" className="bg-[var(--green)] px-4 py-2 text-[var(--cream)] transition-colors hover:bg-[#243a2e]">
          List a book
        </Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-[var(--ink)] px-6 py-8 text-sm text-[var(--cream)]">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3">
        <p>Teolohiya is a listing board. Buyers and sellers arrange deals themselves.</p>
        <Link href="/guidelines" className="underline-offset-4 hover:underline">Guidelines</Link>
      </div>
    </footer>
  );
}
