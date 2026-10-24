import Link from "next/link";
import { CATEGORIES, SAMPLE_BOOKS } from "@/lib/sample-data";

const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;

export default function Home() {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="serif text-2xl">Teolohiya</Link>
        <nav aria-label="Main" className="flex items-center gap-6 text-sm">
          <Link href="/browse" className="hover:opacity-60 transition-opacity">Browse</Link>
          <Link href="/guidelines" className="hover:opacity-60 transition-opacity">Guidelines</Link>
          <Link href="/sell" className="bg-[var(--green)] px-4 py-2 text-[var(--cream)] transition-colors hover:bg-[#243a2e]">
            List a book
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="pt-12 pb-8">
          <h1 className="serif text-6xl leading-[0.95] tracking-tight md:text-8xl">
            Theology, passed<br />hand to hand.
          </h1>
          <p className="mt-5 max-w-sm">
            A listing board for Christian books in the Philippines. Find your next read, or give a shelf a second life.
          </p>
          <form action="/browse" role="search" className="mt-6 flex max-w-lg border-b border-[var(--ink)]">
            <label htmlFor="q" className="sr-only">Search by title or author</label>
            <input id="q" name="q" placeholder="Search by title or author"
              className="h-11 flex-1 bg-transparent outline-none placeholder:text-[var(--muted)]" />
            <button className="font-medium text-[var(--green)] px-2">Search</button>
          </form>
        </section>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <Link href="/browse" className="border-b border-transparent transition-colors hover:border-[var(--green)]">{c}</Link>
            </li>
          ))}
        </ul>

        <div aria-hidden className="mt-8 flex h-24 items-end gap-[3px] border-b border-[var(--ink)]/25">
          {SAMPLE_BOOKS.concat(SAMPLE_BOOKS, SAMPLE_BOOKS).map((b, i) => (
            <div key={i} className="w-4 transition-transform duration-200 hover:-translate-y-2"
              style={{ background: b.color, height: 46 + ((i * 17) % 26) }} />
          ))}
        </div>

        <div className="flex justify-between py-4 text-sm">
          <h2>Recently listed</h2>
          <span className="text-[var(--green)]">Sample data</span>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 pb-20 md:grid-cols-4">
          {SAMPLE_BOOKS.map((b) => (
            <li key={b.id}>
              <Link href={`/book/${b.id}`} className="group block transition-transform duration-200 hover:-translate-y-1">
                <div className="flex aspect-[3/4] flex-col justify-between p-3 text-[var(--cream)]" style={{ background: b.color }}>
                  <span className="text-[10px] uppercase tracking-widest">Sample</span>
                  <span className="serif text-lg leading-tight">{b.title}</span>
                </div>
                <div className="mt-2 flex justify-between text-sm">
                  <span className="font-medium">{b.author}</span><span>{peso(b.price)}</span>
                </div>
                <div className="flex justify-between text-sm text-[var(--muted)]">
                  <span>{b.condition}</span><span>{b.city}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>

      <footer className="bg-[var(--ink)] px-6 pt-10 pb-4 text-[var(--cream)] overflow-hidden">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm">Teolohiya is a listing board. Buyers and sellers arrange deals themselves.</p>
          <p className="serif mt-8 -ml-1 whitespace-nowrap text-[18vw] leading-[0.8] tracking-tighter">Teolohiya</p>
        </div>
      </footer>
    </>
  );
}