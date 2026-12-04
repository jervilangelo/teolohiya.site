import type { Metadata } from "next";
import { SAMPLE_BOOKS } from "@/lib/sample-data";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { BookDetail } from "./book-detail";

export function generateStaticParams() {
  return SAMPLE_BOOKS.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const book = SAMPLE_BOOKS.find((entry) => entry.id === id);
  return {
    title: book?.title,
    alternates: { canonical: "/book/" + id + "/" },
  };
}

export default async function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-6 pt-6">
        <BookDetail id={id} />
      </main>
      <SiteFooter />
    </>
  );
}