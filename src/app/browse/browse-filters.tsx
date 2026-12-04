"use client";
import { ALL_CATEGORIES, CONDITIONS } from "@/lib/sample-data";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { BrowseResults } from "./browse-results";

const field = "h-11 w-full border border-[var(--ink)]/30 bg-transparent px-3 outline-none focus:border-[var(--green)]";

export function BrowseFilters() {
  const sp = useSearchParams();
  const router = useRouter();
  const back = "/browse/?" + sp.toString();
  const get = (name: string) => sp.get(name) ?? "";
  const q = get("q").trim();
  const category = get("category");
  const condition = get("condition");
  const location = get("location").trim();
  const min = Number(get("min")) || 0;
  const max = get("max") ? Math.max(0, Number(get("max")) || 0) : null;

  return (
    <>
        <form key={sp.toString()} className="filter-panel mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="search" onSubmit={(event) => {
          event.preventDefault();
          const query = new URLSearchParams();
          for (const [key, value] of new FormData(event.currentTarget)) {
            if (typeof value === "string" && value.trim()) query.set(key, value.trim());
          }
          router.push("/browse/?" + query.toString(), { scroll: false });
        }}>
          <div className="sm:col-span-2">
            <label htmlFor="q" className="text-sm">Title or author</label>
            <input id="q" name="q" defaultValue={get("q")} className={field} />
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
            <input id="location" name="location" defaultValue={get("location")} className={field} />
          </div>
          <div>
            <label htmlFor="min" className="text-sm">Min price (₱)</label>
            <input id="min" name="min" type="number" min="0" defaultValue={get("min")} className={field} />
          </div>
          <div>
            <label htmlFor="max" className="text-sm">Max price (₱)</label>
            <input id="max" name="max" type="number" min="0" defaultValue={get("max")} className={field} />
          </div>
          <div className="flex items-end gap-4">
            <button className="h-11 bg-[var(--green)] px-5 text-[var(--cream)] transition-colors hover:bg-[#243a2e]">Apply filters</button>
            <Link href="/browse" className="pb-2 text-sm underline-offset-4 hover:underline">Clear</Link>
          </div>
        </form>
        <BrowseResults back={back} q={q} category={category} condition={condition} location={location} min={min} max={max} />
    </>
  );
}
