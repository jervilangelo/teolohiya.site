"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { client, readMode } from "@/lib/data";
import { toBook, safeUrl, type BookView } from "@/lib/listing";
import { peso } from "@/lib/format";
import { Photo } from "@/components/photo";
import { BookDetailSkeleton } from "@/components/skeletons";
import { ReportListing } from "@/components/report-listing";

export function BookDetail({ id }: { id: string }) {
  const [b, setB] = useState<BookView | null | undefined>(undefined);
  const [active, setActive] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        const authMode = await readMode();
        const { data } = await client.models.Listing.get({ id }, { authMode });
        setB(data && data.status !== "REMOVED" ? toBook(data) : null);
      } catch {
        setB(null);
      }
    })();
  }, [id]);

  if (b === undefined) return <BookDetailSkeleton />;
  if (b === null) return <p className="py-20">This listing isn&apos;t available.</p>;
  const contact = safeUrl(b.contactLink);
  const current = b.photoPaths[active];

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <div className="aspect-[3/4] overflow-hidden" style={{ background: b.color }}>
          {current ? (
            <Photo path={current} alt={`${b.title}, photo ${active + 1} from the seller`} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full flex-col justify-end p-6 text-[var(--cream)]">
              <span className="serif text-4xl leading-tight">{b.title}</span>
            </div>
          )}
        </div>
        {b.photoPaths.length > 1 && (
          <ul className="mt-3 flex gap-2">
            {b.photoPaths.map((p, i) => (
              <li key={p}>
                <button
                  onClick={() => setActive(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-current={i === active}
                  className={`h-20 w-16 overflow-hidden bg-[var(--ink)]/10 transition-opacity ${i === active ? "opacity-100 ring-2 ring-[var(--green)]" : "opacity-60 hover:opacity-100"}`}
                >
                  <Photo path={p} alt="" className="h-full w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div>
        <p className="text-sm text-[var(--muted)]">{b.category}</p>
        <h1 className="serif mt-1 text-5xl leading-none tracking-tight">{b.title}</h1>
        <p className="mt-2 text-lg">{b.author}</p>
        <p className="serif mt-6 text-4xl">{peso(b.price)}</p>
        <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 text-sm">
          <dt className="text-[var(--muted)]">Condition</dt><dd>{b.condition}</dd>
          <dt className="text-[var(--muted)]">Location</dt><dd>{b.city}, {b.province}</dd>
          <dt className="text-[var(--muted)]">Transaction</dt><dd>{b.transaction}</dd>
          <dt className="text-[var(--muted)]">Posted</dt><dd>{b.posted}</dd>
        </dl>
        {b.notes && <p className="mt-6 max-w-md whitespace-pre-line">{b.notes}</p>}
        <div className="mt-8 border-t border-[var(--ink)]/20 pt-6">
          <p className="text-sm text-[var(--muted)]">Seller</p>
          <Link href={`/seller/${encodeURIComponent(b.sellerId)}`} className="text-lg underline-offset-4 hover:underline">{b.sellerName}</Link>
          <div className="mt-4 flex flex-wrap items-center gap-5">
            {contact && (
              <a href={contact} target="_blank" rel="noopener noreferrer"
                className="bg-[var(--green)] px-5 py-3 text-[var(--cream)] transition-colors hover:bg-[#243a2e]">Contact seller</a>
            )}
            <ReportListing id={b.id} />
          </div>
          <p className="mt-4 max-w-md text-sm text-[var(--muted)]">
            Teolohiya doesn&apos;t handle payments or shipping. Meet in public places and read the safety guidelines first.
          </p>
        </div>
      </div>
    </div>
  );
}