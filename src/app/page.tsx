import Form from "next/form";
import Link from "next/link";
import { editionFor } from "@/lib/editions";
import { EditionCover } from "@/components/edition-cover";
import { Reveal } from "@/components/reveal";
import { CATEGORIES, SAMPLE_BOOKS } from "@/lib/sample-data";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { RecentListings } from "@/components/recent-listings";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="mx-auto max-w-6xl px-6">
        <section className="grid items-center gap-7 pt-10 pb-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pt-16 lg:pb-12">
          <div>
            <h1 className="rise serif max-w-4xl text-balance text-[clamp(2.65rem,6vw,5.1rem)] leading-[0.99] tracking-tight">
              Christian books in the Philippines.
            </h1>
            <p style={{ "--d": 1 } as React.CSSProperties} className="rise mt-6 max-w-md text-lg leading-relaxed">
              Explore sample theological books or try listing one as a demo member.
            </p>
            <Form action="/browse/" role="search" style={{ "--d": 2 } as React.CSSProperties} className="rise mt-8 flex max-w-lg border-b border-[var(--ink)]">
              <label htmlFor="q" className="sr-only">Search by title or author</label>
              <input
                id="q"
                name="q"
                placeholder="Search by title or author"
                className="h-12 min-w-0 flex-1 bg-transparent outline-none placeholder:text-[var(--muted)]"
              />
              <button className="px-2 font-medium text-[var(--green)]">Search</button>
            </Form>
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
          </div>
          <div className="hero-shelf rise" style={{ "--d": 2 } as React.CSSProperties} aria-hidden>
            {[SAMPLE_BOOKS[0], SAMPLE_BOOKS[2], SAMPLE_BOOKS[7]].map((book) => (
              <div key={book.id}>
                <EditionCover title={book.title} author={book.author} path={editionFor(book.id)?.path} color={book.color} eager />
              </div>
            ))}
          </div>
        </section>

        <ul className="flex flex-wrap gap-x-6 gap-y-3 border-y border-[var(--ink)]/20 py-4 text-sm">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <Link
                href={c.startsWith("All") ? "/browse" : `/browse?category=${encodeURIComponent(c)}`}
                className="text-link"
              >
                {c}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 mb-5 flex flex-wrap items-baseline justify-between gap-3 sm:mt-14">
          <h2 className="serif text-3xl tracking-tight sm:text-4xl">Recently listed</h2>
          <Link href="/browse" className="text-link text-sm">View all books</Link>
        </div>

        <RecentListings />
        <Reveal><section className="mt-10 max-w-2xl border-t border-[var(--ink)]/20 pt-6">
          <h2 className="serif text-2xl">Teolohiya.site Interactive Demo</h2>
          <p className="mt-3 text-[var(--muted)]">
            Teolohiya.site began as a fully functional Christian theological book-listing platform on AWS.
            To make the project sustainable, this browser-based demo preserves its design and main workflows without ongoing AWS hosting costs.
          </p>
        </section></Reveal>
      </main>

      <SiteFooter />
    </>
  );
}