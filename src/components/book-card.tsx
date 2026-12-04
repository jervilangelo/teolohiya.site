"use client";

import { bookHref } from "@/lib/routes";
import Link from "next/link";
import type { Book } from "@/lib/sample-data";
import { peso } from "@/lib/format";
import { timeAgo, formatDateTime } from "@/lib/time";
import { EditionCover } from "./edition-cover";
import { editionFor } from "@/lib/editions";

type CardBook = Book & { photoPaths?: string[]; sellerName?: string; postedAt?: string };

export function BookCard({ b, hideSeller = false, back, eager }: { b: CardBook; hideSeller?: boolean; back?: string; eager?: boolean }) {
  const cover = editionFor(b.id)?.path ?? b.photoPaths?.[0];
  const href = bookHref(b.id);
  const detailHref = back ? href + (href.includes("?") ? "&" : "?") + "back=" + encodeURIComponent(back) : href;
  const ago = b.postedAt ? timeAgo(b.postedAt) : "";
  const seller = hideSeller ? "" : (b.sellerName ?? "");
  return (
    <Link
      href={detailHref}
      onNavigate={back ? () => {
        try { sessionStorage.setItem(back, String(window.scrollY)); } catch {}
      } : undefined}
      className="catalog-card group block"
    >
      <div className="catalog-stage">
        <EditionCover title={b.title} author={b.author} path={cover} color={b.color} eager={eager} />
      </div>
      <p className="catalog-title serif mt-3 text-xl leading-tight">{b.title}</p>
      <div className="mt-1.5 flex justify-between gap-2 text-sm">
        <span className="font-medium">{b.author}</span>
        <span className="font-medium tabular-nums">{peso(b.price)}</span>
      </div>
      <div className="flex justify-between gap-3 text-sm text-[var(--muted)]">
        <span>{b.condition}</span>
        <span>{b.city}</span>
      </div>
      {(seller || ago) && (
        <div className="mt-1 flex gap-3 text-xs text-[var(--muted)]">
          {seller && <span className="min-w-0 truncate">{seller}</span>}
          {ago && (
            <time dateTime={b.postedAt} title={formatDateTime(b.postedAt ?? "")} className="ml-auto shrink-0">
              {ago}
            </time>
          )}
        </div>
      )}
    </Link>
  );
}
