import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { BookDetail } from "./book-detail";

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