import { Suspense } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { CardGridSkeleton } from "@/components/skeletons";
import { BrowseFilters } from "./browse-filters";

export default function Browse() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-6">
        <h1 className="serif pt-6 text-5xl tracking-tight">Browse books</h1>
        <Suspense fallback={<CardGridSkeleton count={8} />}><BrowseFilters /></Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
