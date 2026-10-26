import Link from "next/link";
import { CATEGORIES, SAMPLE_BOOKS } from "@/lib/sample-data";
import { BookCard } from "@/components/book-card";
import { SiteHeader } from "@/components/site-chrome";

export default function Home() {
  return (
    <>
      <SiteHeader />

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
            <button className="px-2 font-medium text-[var(--green)]">Search</button>
          </form>
        </section>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <Link
                href={c.startsWith("All") ? "/browse" : `/browse?category=${encodeURIComponent(c)}`}
                className="border-b border-transparent transition-colors hover:border-[var(--green)]"
              >
                {c}
              </Link>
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
            <li key={b.id}><BookCard b={b} /></li>
          ))}
        </ul>
      </main>

      <footer className="overflow-hidden bg-[var(--ink)] px-6 pt-10 pb-4 text-[var(--cream)]">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm">Teolohiya is a listing board. Buyers and sellers arrange deals themselves.</p>
          <p className="serif mt-8 -ml-1 whitespace-nowrap text-[18vw] leading-[0.8] tracking-tighter">Teolohiya</p>
        </div>
      </footer>
    </>
  );
}
