"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ALL_CATEGORIES, CONDITIONS, TRANSACTIONS, type Condition, type Transaction } from "@/lib/sample-data";
import { saveListing } from "@/lib/data";
import { CONDITION_ENUM, TRANSACTION_ENUM, type BookView } from "@/lib/listing";
import { MAX_PHOTOS, validateFile, preparePhoto } from "@/lib/photos";
import { Photo } from "@/components/photo";

const field = "h-11 w-full border border-[var(--ink)]/30 bg-transparent px-3 outline-none focus:border-[var(--green)]";

export function SellForm({ initial }: { initial?: BookView }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState("");
  const [kept, setKept] = useState<string[]>(initial?.photoPaths ?? []);

  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  function selectPhotos(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    const issue = selected.map(validateFile).find(Boolean);
    if (issue || selected.length + kept.length > MAX_PHOTOS) {
      event.target.value = "";
      setFiles([]);
      setPreviews([]);
      setError(issue ?? "Up to " + MAX_PHOTOS + " photos per listing.");
      return;
    }
    setFiles(selected);
    setPreviews(selected.map((file) => URL.createObjectURL(file)));
    setError("");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "").trim();
    const submitter = (e.nativeEvent as SubmitEvent).submitter;
    const submitNow = !(submitter instanceof HTMLButtonElement && submitter.value === "draft");

    if (submitNow && kept.length + files.length < 1) { setError("Add at least one sample photo."); return; }
    if (kept.length + files.length > MAX_PHOTOS) { setError(`Up to ${MAX_PHOTOS} photos per listing.`); return; }
    for (const file of files) {
      const msg = validateFile(file);
      if (msg) { setError(msg); return; }
    }

    setBusy(true);
    setError("");
    try {
      setProgress("Preparing photos...");
      const photoPaths = [...new Set([...kept, ...await Promise.all(files.map(preparePhoto))])];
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
        sellerName: text("sellerName"),
        photoPaths,
      };
      if (!base.title || !base.author || !base.sellerName || !base.city || !base.province) throw new Error("Complete the required fields.");
      setProgress("Saving listing...");
      await saveListing(base, submitNow, initial);
      router.push("/my-listings");
    } catch (err) {
      console.error("Save failed:", err);
      setError("Could not save the listing: " + (err instanceof Error ? err.name + ": " + err.message : String(err)));
      setBusy(false);
      setProgress("");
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
      <div><label htmlFor="sellerName" className="text-sm">Display name (shown publicly)</label><input id="sellerName" name="sellerName" required maxLength={60} defaultValue={initial?.sellerName ?? "Demo Bookshop"} className={field} /></div>
      <div><label htmlFor="city" className="text-sm">City or municipality</label><input id="city" name="city" required maxLength={80} defaultValue={initial?.city} className={field} /></div>
      <div><label htmlFor="province" className="text-sm">Province</label><input id="province" name="province" required maxLength={80} defaultValue={initial?.province} className={field} /></div>
      <div className="md:col-span-2">
        <label htmlFor="notes" className="text-sm">Notes (optional)</label>
        <textarea id="notes" name="notes" rows={3} maxLength={1000} defaultValue={initial?.notes} className="w-full border border-[var(--ink)]/30 bg-transparent p-3 outline-none focus:border-[var(--green)]" />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="photos" className="text-sm">Sample book photos (up to {MAX_PHOTOS})</label>
        {kept.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-3">
            {kept.map((p) => (
              <li key={p} className="w-24">
                <div className="aspect-[3/4] overflow-hidden bg-[var(--ink)]/10">
                  <Photo path={p} alt="Current photo" className="h-full w-full object-cover" />
                </div>
                <button type="button" onClick={() => setKept((k) => k.filter((x) => x !== p))} className="mt-1 text-xs underline underline-offset-4">Remove</button>
              </li>
            ))}
          </ul>
        )}
        {previews.length > 0 && (
          <ul aria-label="Photo previews" className="mt-2 flex flex-wrap gap-3">
            {previews.map((url, index) => (
              <li key={url} className="aspect-[3/4] w-24 overflow-hidden bg-[var(--ink)]/10">
                <Photo path={url} alt={"Photo preview " + (index + 1)} className="h-full w-full object-cover" />
              </li>
            ))}
          </ul>
        )}
        <input onChange={selectPhotos} id="photos" name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple className="block w-full pt-2 text-sm file:mr-3 file:cursor-pointer file:border file:border-[var(--ink)]/40 file:bg-transparent file:px-4 file:py-2 file:text-sm hover:file:bg-[var(--ink)]/5" />
        <p className="mt-1 text-xs text-[var(--muted)]">Photos are resized in your browser, and location data in them is removed.</p>
      </div>
      <div className="md:col-span-2">
        <p className="mb-3 max-w-xl text-sm text-[var(--muted)]">
          A demo moderator reviews new listings and edits before publication.
          {initial ? " If your listing is already live, the current version stays visible while your changes are reviewed." : ""}
        </p>
        <button disabled={busy} className="h-11 bg-[var(--green)] px-6 text-[var(--cream)] transition-colors hover:bg-[#243a2e] disabled:opacity-60">
          {busy ? progress || "Saving..." : initial ? "Save and submit for review" : "Submit for review"}
        </button>
        {(!initial || initial.status === "DRAFT") && (
          <button value="draft" disabled={busy} className="ml-4 underline underline-offset-4 disabled:opacity-60">Save draft</button>
        )}
        {error && <p role="alert" className="mt-3 text-sm">{error}</p>}
      </div>
    </form>
  );
}