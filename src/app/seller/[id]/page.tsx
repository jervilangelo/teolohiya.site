import type { Metadata } from "next";
import { SELLERS } from "@/lib/sample-data";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { SellerListings } from "./seller-listings";

export function generateStaticParams() {
  return SELLERS.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const seller = SELLERS.find((entry) => entry.id === id);
  return {
    title: seller?.name,
    alternates: { canonical: "/seller/" + id + "/" },
  };
}

export default async function SellerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-6 pt-6">
        <SellerListings ownerId={id} />
      </main>
      <SiteFooter />
    </>
  );
}