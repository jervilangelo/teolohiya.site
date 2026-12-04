import { assetPath } from "@/lib/routes";
import Link from "next/link";
import { CATEGORIES, SAMPLE_BOOKS } from "@/lib/sample-data";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { RecentListings } from "@/components/recent-listings";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="mx-auto max-w-6xl px-6">
        <section className="pt-14 pb-10">
          <h1 className="rise serif max-w-4xl text-balance text-4xl leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
            Christian books in the Philippines.
          </h1>
          <p style={{ "--d": 1 } as React.CSSProperties} className="rise mt-6 max-w-md text-lg leading-relaxed">
            Explore sample theological books or try listing one as a demo member.
          </p>
          <form action={assetPath("/browse/")} role="search" style={{ "--d": 2 } as React.CSSProperties} className="rise mt-8 flex max-w-lg border-b border-[var(--ink)]">
            <label htmlFor="q" className="sr-only">Search by title or author</label>
            <input
              id="q"
              name="q"
              placeholder="Search by title or author"
              className="h-12 flex-1 bg-transparent outline-none placeholder:text-[var(--muted)]"
            />
            <button className="px-2 font-medium text-[var(--green)]">Search</button>
          </form>
          <div style={{ "--d": 3 } as React.CSSProperties} className="rise mt-6 flex flex-wrap items-center gap-6">
            <Link
              href="/browse"
              className="bg-[var(--green)] px-6 py-3 text-[var(--cream)] transition-colors duration-150 hover:bg-[#243a2e]"
            >
              Browse books
            </Link>
            <Link href="/sell" className="underline underline-offset-4 transition-opacity duration-150 hover:opacity-60">
              List a book
            </Link>
          </div>
        </section>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <Link
                href={c.startsWith("All") ? "/browse" : `/browse?category=${encodeURIComponent(c)}`}
                className="border-b border-transparent transition-colors duration-150 hover:border-[var(--green)]"
              >
                {c}
              </Link>
            </li>
          ))}
        </ul>

        <div aria-hidden className="mt-10 flex h-24 items-end gap-[3px] border-b border-[var(--ink)]/25">
          {SAMPLE_BOOKS.concat(SAMPLE_BOOKS, SAMPLE_BOOKS).map((b, i) => (
            <div
              key={i}
              className="w-4 transition-transform duration-200 hover:-translate-y-2"
              style={{ background: b.color, height: 46 + ((i * 17) % 26) }}
            />
          ))}
        </div>

        <div className="flex justify-between py-4 text-sm">
          <h2>Recently listed</h2>
        </div>

        <RecentListings />
        <section className="mt-16 max-w-2xl border-t border-[var(--ink)]/20 pt-6">
          <h2 className="serif text-2xl">Teolohiya.site Interactive Demo</h2>
          <p className="mt-3 text-[var(--muted)]">
            Teolohiya.site began as a fully functional Christian theological book-listing platform on AWS.
            To make the project sustainable, this browser-based demo preserves its design and main workflows without ongoing AWS hosting costs.
          </p>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}