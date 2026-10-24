import { notFound } from "next/navigation";
import { SAMPLE_BOOKS, SELLERS } from "@/lib/sample-data";
import { BookCard } from "@/components/book-card";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";

export default async function SellerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = SELLERS.find((x) => x.id === id);
  if (!s) notFound();
  const books = SAMPLE_BOOKS.filter((b) => b.sellerId === s.id);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pt-6">
        <h1 className="serif text-5xl tracking-tight">{s.name}</h1>
        <p className="mt-2 text-[var(--muted)]">{s.city}, {s.province}</p>
        <a href={s.contact} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block underline underline-offset-4">Contact</a>
        <h2 className="mt-12 mb-4 text-sm text-[var(--muted)]">Listings ({books.length})</h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {books.map((b) => <li key={b.id}><BookCard b={b} /></li>)}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}