"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { client, readMode } from "@/lib/data";
import { toPublicBook, safeUrl, type BookView } from "@/lib/listing";
import { peso } from "@/lib/format";
import { BookDetailSkeleton } from "@/components/skeletons";
import { PhotoGallery } from "@/components/photo-gallery";
import { ReportListing } from "@/components/report-listing";
import { StaffRemove } from "@/components/staff-remove";

export function BookDetail({ id }: { id: string }) {
  const [b, setB] = useState<BookView | null | undefined>(undefined);

  useEffect(() => {
    (async () => {
      try {
        const authMode = await readMode();
        const { data } = await client.models.PublicListing.get({ id }, { authMode });
        setB(data ? toPublicBook(data) : null);
      } catch {
        setB(null);
      }
    })();
  }, [id]);

  if (b === undefined) return <BookDetailSkeleton />;
  if (b === null)
    return (
      <div className="py-16">
        <p className="serif text-3xl">This listing isn&apos;t available.</p>
        <p className="mt-2 text-[var(--muted)]">It may be waiting for review, or it may have been sold or removed.</p>
        <Link href="/browse" className="mt-4 inline-block underline underline-offset-4">Browse other books</Link>
      </div>
    );
  const contact = safeUrl(b.contactLink);

  return (
    <div>
      <Link href="/browse" className="text-sm underline-offset-4 hover:underline">&larr; Browse books</Link>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <PhotoGallery paths={b.photoPaths} title={b.title} color={b.color} />
        <div>
          <p className="text-sm text-[var(--muted)]">{b.category}</p>
          <h1 className="serif mt-1 text-5xl leading-none tracking-tight">{b.title}</h1>
          <p className="mt-2 text-lg">{b.author}</p>
          <p className="serif mt-6 text-4xl tabular-nums">{peso(b.price)}</p>
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 text-sm">
            <dt className="text-[var(--muted)]">Condition</dt><dd>{b.condition}</dd>
            <dt className="text-[var(--muted)]">Location</dt><dd>{b.city}, {b.province}</dd>
            <dt className="text-[var(--muted)]">Transaction</dt><dd>{b.transaction}</dd>
            <dt className="text-[var(--muted)]">Posted</dt><dd>{b.posted}</dd>
          </dl>
          {b.notes && <p className="mt-6 max-w-md whitespace-pre-line">{b.notes}</p>}
          <div className="mt-8 border-t border-[var(--ink)]/20 pt-6">
            <p className="text-sm text-[var(--muted)]">Seller</p>
            <Link href={"/seller/" + encodeURIComponent(b.sellerId)} className="text-lg underline-offset-4 hover:underline">{b.sellerName}</Link>
            <div className="mt-4 flex flex-wrap items-center gap-5">
              {contact && (
                <a
                  href={contact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[var(--green)] px-5 py-3 text-[var(--cream)] transition-colors duration-150 hover:bg-[#243a2e]"
                >
                  Contact seller
                </a>
              )}
              <ReportListing id={b.id} />
              <StaffRemove id={b.id} />
            </div>
            <p className="mt-4 max-w-md text-sm text-[var(--muted)]">
              Teolohiya.site doesn&apos;t handle payments or shipping. Meet in public places and read the{" "}
              <Link href="/guidelines#safety" className="underline underline-offset-4">safety guidelines</Link> first.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}