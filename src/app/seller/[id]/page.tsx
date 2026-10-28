import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { SellerListings } from "./seller-listings";

export default async function SellerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let ownerId = id;
  try { ownerId = decodeURIComponent(id); } catch {}
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-6 pt-6">
        <SellerListings ownerId={ownerId} />
      </main>
      <SiteFooter />
    </>
  );
}