"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ALL_CATEGORIES, CONDITIONS, TRANSACTIONS, type Condition, type Transaction } from "@/lib/sample-data";
import { client } from "@/lib/data";
import { CONDITION_ENUM, TRANSACTION_ENUM, type BookView } from "@/lib/listing";

const field = "h-11 w-full border border-[var(--ink)]/30 bg-transparent px-3 outline-none focus:border-[var(--green)]";

export function SellForm({ initial }: { initial?: BookView }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "").trim();
    setBusy(true);
    setError("");
    try {
      const base = {
        title: text("title"),
        author: text("author"),
        category: text("category"),
        condition: CONDITION_ENUM[text("condition") as Condition],
        transaction: TRANSACTION_ENUM[text("transaction") as Transaction],
        price: Math.round(Number(text("price"))),
        city: text("city"),
        province: text("province"),
        notes: text("notes"),
        contactLink: text("contact"),
        sellerName: text("sellerName"),
      };
      let id: string | undefined;
      let failed = false;
      if (initial) {
        const r = await client.models.Listing.update({ id: initial.id, ...base }, { authMode: "userPool" });
        failed = !!r.errors || !r.data;
        id = r.data?.id;
      } else {
        const r = await client.models.Listing.create(
          { ...base, photoPaths: [], status: "ACTIVE" },
          { authMode: "userPool" }
        );
        failed = !!r.errors || !r.data;
        id = r.data?.id;
      }
      if (failed || !id) throw new Error("save failed");
      router.push(`/book/${id}`);
    } catch {
      setError("Could not save the listing. Please try again.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4 md:grid-cols-2">
      <div className="md:col-span-2"><label htmlFor="title" className="text-sm">Book title</label><input id="title" name="title" required maxLength={200} defaultValue={initial?.title} className={field} /></div>
      <div><label htmlFor="author" className="text-sm">Author</label><input id="author" name="author" required maxLength={150} defaultValue={initial?.author} className={field} /></div>
      <div>
        <label htmlFor="category" className="text-sm">Category</label>
        <select id="category" name="category" required defaultValue={initial?.category} className={field}>{ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <div>
        <label htmlFor="condition" className="text-sm">Condition</label>
        <select id="condition" name="condition" required defaultValue={initial?.condition} className={field}>{CONDITIONS.map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <div>
        <label htmlFor="transaction" className="text-sm">Transaction preference</label>
        <select id="transaction" name="transaction" required defaultValue={initial?.transaction} className={field}>{TRANSACTIONS.map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <div><label htmlFor="price" className="text-sm">Price (₱)</label><input id="price" name="price" type="number" min="0" max="1000000" required defaultValue={initial?.price} className={field} /></div>
      <div><label htmlFor="sellerName" className="text-sm">Display name (shown publicly)</label><input id="sellerName" name="sellerName" required maxLength={60} defaultValue={initial?.sellerName} className={field} /></div>
      <div><label htmlFor="city" className="text-sm">City or municipality</label><input id="city" name="city" required maxLength={80} defaultValue={initial?.city} className={field} /></div>
      <div><label htmlFor="province" className="text-sm">Province</label><input id="province" name="province" required maxLength={80} defaultValue={initial?.province} className={field} /></div>
      <div className="md:col-span-2">
        <label htmlFor="contact" className="text-sm">Contact link (optional, must start with https://)</label>
        <input id="contact" name="contact" type="url" pattern="https?://.+" placeholder="https://m.me/yourname" maxLength={300} defaultValue={initial?.contactLink} className={field} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="notes" className="text-sm">Notes (optional)</label>
        <textarea id="notes" name="notes" rows={3} maxLength={1000} defaultValue={initial?.notes} className="w-full border border-[var(--ink)]/30 bg-transparent p-3 outline-none focus:border-[var(--green)]" />
      </div>
      <p className="text-sm text-[var(--muted)] md:col-span-2">Photo upload is coming in the next step.</p>
      <div className="md:col-span-2">
        <button disabled={busy} className="h-11 bg-[var(--green)] px-6 text-[var(--cream)] transition-colors hover:bg-[#243a2e] disabled:opacity-60">
          {busy ? "Saving…" : initial ? "Save changes" : "Post listing"}
        </button>
        {error && <p role="alert" className="mt-3 text-sm">{error}</p>}
      </div>
    </form>
  );
}