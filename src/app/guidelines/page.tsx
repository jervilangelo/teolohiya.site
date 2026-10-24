import { SiteHeader, SiteFooter } from "@/components/site-chrome";

export default function Guidelines() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-6 pt-6 leading-relaxed">
        <h1 className="serif text-5xl tracking-tight">Guidelines</h1>
        <h2 className="serif mt-10 text-2xl">What Teolohiya is</h2>
        <p className="mt-2">A listing board for Christian books in the Philippines. We don&apos;t handle payments, shipping, or disputes. Buyers and sellers arrange everything themselves.</p>
        <h2 className="serif mt-10 text-2xl">Staying safe</h2>
        <p className="mt-2">Meet in public places during the day. Inspect the book before paying. Be careful with anyone who asks for payment before showing the book or refuses to meet. Never share passwords or one-time codes.</p>
        <h2 className="serif mt-10 text-2xl">Privacy</h2>
        <p className="mt-2">List only your city or municipality and province, never your home address. Your contact link is public, so use one you&apos;re comfortable sharing.</p>
        <h2 className="serif mt-10 text-2xl">What can be listed</h2>
        <p className="mt-2">Christian and theological books you actually own, with real photos of the copy you are selling. No counterfeit or pirated copies.</p>
        <h2 id="reporting" className="serif mt-10 text-2xl">Reporting</h2>
        <p className="mt-2">Use &quot;Report this listing&quot; on any listing that looks fake, misleading, or unsafe. Reports go to a moderator, who can remove listings.</p>
      </main>
      <SiteFooter />
    </>
  );
}