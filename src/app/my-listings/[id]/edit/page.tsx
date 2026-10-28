import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { AuthGate } from "@/components/auth-gate";
import { EditListing } from "./edit-listing";

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-6 pt-6">
        <h1 className="serif text-5xl tracking-tight">Edit listing</h1>
        <AuthGate><EditListing id={id} /></AuthGate>
      </main>
      <SiteFooter />
    </>
  );
}