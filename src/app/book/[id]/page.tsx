import Link from "next/link";
import { notFound } from "next/navigation";
import { SAMPLE_BOOKS, SELLERS } from "@/lib/sample-data";
import { peso } from "@/lib/format";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";

export default async function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = SAMPLE_BOOKS.find((x) => x.id === id);
  if (!b) notFound();
  const seller = SELLERS.find((s) => s.id === b.sellerId)!;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto grid max-w-6xl gap-10 px-6 pt-6 md:grid-cols-2">
        <div className="flex aspect-[3/4] flex-col justify-between p-6 text-[var(--cream)]" style={{ background: b.color }}>
          <span className="text-xs uppercase tracking-widest">Sample, seller photos appear here</span>
          <span className="serif text-4xl leading-tight">{b.title}</span>
        </div>
        <div>
          <p className="text-sm text-[var(--muted)]">{b.category}</p>
          <h1 className="serif mt-1 text-5xl leading-none tracking-tight">{b.title}</h1>
          <p className="mt-2 text-lg">{b.author}</p>
          <p className="serif mt-6 text-4xl">{peso(b.price)}</p>
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 text-sm">
            <dt className="text-[var(--muted)]">Condition</dt><dd>{b.condition}</dd>
            <dt className="text-[var(--muted)]">Location</dt><dd>{b.city}, {b.province}</dd>
            <dt className="text-[var(--muted)]">Transaction</dt><dd>{b.transaction}</dd>
            <dt className="text-[var(--muted)]">Posted</dt><dd>{b.posted}</dd>
          </dl>
          {b.notes && <p className="mt-6 max-w-md">{b.notes}</p>}
          <div className="mt-8 border-t border-[var(--ink)]/20 pt-6">
            <p className="text-sm text-[var(--muted)]">Seller</p>
            <Link href={`/seller/${seller.id}`} className="text-lg underline-offset-4 hover:underline">{seller.name}</Link>
            <div className="mt-4 flex flex-wrap items-center gap-5">
              <a href={seller.contact} target="_blank" rel="noopener noreferrer"
                className="bg-[var(--green)] px-5 py-3 text-[var(--cream)] transition-colors hover:bg-[#243a2e]">Contact seller</a>
              <Link href="/guidelines#reporting" className="text-sm underline-offset-4 hover:underline">Report this listing</Link>
            </div>
            <p className="mt-4 max-w-md text-sm text-[var(--muted)]">
              Teolohiya doesn&apos;t handle payments or shipping. Meet in public places and read the safety guidelines first.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}