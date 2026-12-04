import { BookDetailSkeleton } from "@/components/skeletons";
import { Suspense } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { QueryDetail } from "./query-detail";

export default function DetailPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-6 pt-6">
        <Suspense fallback={<BookDetailSkeleton />}><QueryDetail /></Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
