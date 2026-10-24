"use client";
import { useState } from "react";
import { ALL_CATEGORIES, CONDITIONS, TRANSACTIONS } from "@/lib/sample-data";

const field = "h-11 w-full border border-[var(--ink)]/30 bg-transparent px-3 outline-none focus:border-[var(--green)]";

export function SellForm() {
  const [done, setDone] = useState(false);
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setDone(true); }}
      className="mt-8 grid gap-4 md:grid-cols-2"
    >
      <div className="md:col-span-2"><label htmlFor="title" className="text-sm">Book title</label><input id="title" required className={field} /></div>
      <div><label htmlFor="author" className="text-sm">Author</label><input id="author" required className={field} /></div>
      <div>
        <label htmlFor="category" className="text-sm">Category</label>
        <select id="category" required className={field}>{ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <div>
        <label htmlFor="condition" className="text-sm">Condition</label>
        <select id="condition" required className={field}>{CONDITIONS.map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <div>
        <label htmlFor="transaction" className="text-sm">Transaction preference</label>
        <select id="transaction" required className={field}>{TRANSACTIONS.map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <div><label htmlFor="price" className="text-sm">Price (₱)</label><input id="price" type="number" min="0" required className={field} /></div>
      <div><label htmlFor="city" className="text-sm">City or municipality</label><input id="city" required className={field} /></div>
      <div><label htmlFor="province" className="text-sm">Province</label><input id="province" required className={field} /></div>
      <div><label htmlFor="contact" className="text-sm">Contact link (optional)</label><input id="contact" type="url" placeholder="https://m.me/yourname" className={field} /></div>
      <div className="md:col-span-2">
        <label htmlFor="photos" className="text-sm">Photos of your actual copy (at least one)</label>
        <input id="photos" type="file" accept="image/*" multiple required className="block w-full pt-2 text-sm" />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="notes" className="text-sm">Notes (optional)</label>
        <textarea id="notes" rows={3} className="w-full border border-[var(--ink)]/30 bg-transparent p-3 outline-none focus:border-[var(--green)]" />
      </div>
      <div className="md:col-span-2">
        <button className="h-11 bg-[var(--green)] px-6 text-[var(--cream)] transition-colors hover:bg-[#243a2e]">Post listing</button>
        {done && <p role="status" className="mt-3 text-sm">Form works. Saving and photo upload connect to AWS in Milestone 3.</p>}
      </div>
    </form>
  );
}