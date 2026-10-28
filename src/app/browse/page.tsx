import { ALL_CATEGORIES, CONDITIONS } from "@/lib/sample-data";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { BrowseResults } from "./browse-results";

type SP = Promise<Record<string, string | string[] | undefined>>;
const get = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const field = "h-11 w-full border border-[var(--ink)]/30 bg-transparent px-3 outline-none focus:border-[var(--green)]";

export default async function Browse({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = get(sp.q).trim();
  const category = get(sp.category);
  const condition = get(sp.condition);
  const location = get(sp.location).trim();
  const min = Number(get(sp.min)) || 0;
  const max = Number(get(sp.max)) || 0;

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-6">
        <h1 className="serif pt-6 text-5xl tracking-tight">Browse books</h1>
        <form className="mt-6 grid gap-3 md:grid-cols-4" role="search">
          <div className="md:col-span-2">
            <label htmlFor="q" className="text-sm">Title or author</label>
            <input id="q" name="q" defaultValue={get(sp.q)} className={field} />
          </div>
          <div>
            <label htmlFor="category" className="text-sm">Category</label>
            <select id="category" name="category" defaultValue={category} className={field}>
              <option value="">All categories</option>
              {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="condition" className="text-sm">Condition</label>
            <select id="condition" name="condition" defaultValue={condition} className={field}>
              <option value="">Any condition</option>
              {CONDITIONS.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="location" className="text-sm">City or province</label>
            <input id="location" name="location" defaultValue={get(sp.location)} className={field} />
          </div>
          <div>
            <label htmlFor="min" className="text-sm">Min price (₱)</label>
            <input id="min" name="min" type="number" min="0" defaultValue={get(sp.min)} className={field} />
          </div>
          <div>
            <label htmlFor="max" className="text-sm">Max price (₱)</label>
            <input id="max" name="max" type="number" min="0" defaultValue={get(sp.max)} className={field} />
          </div>
          <div className="flex items-end gap-4">
            <button className="h-11 bg-[var(--green)] px-5 text-[var(--cream)] transition-colors hover:bg-[#243a2e]">Apply filters</button>
            <a href="/browse" className="pb-2 text-sm underline-offset-4 hover:underline">Clear</a>
          </div>
        </form>
        <BrowseResults q={q} category={category} condition={condition} location={location} min={min} max={max} />
      </main>
      <SiteFooter />
    </>
  );
}
