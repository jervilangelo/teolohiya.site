import { bookHref } from "@/lib/routes";
import Link from "next/link";
import type { Book } from "@/lib/sample-data";
import { peso } from "@/lib/format";
import { timeAgo, formatDateTime } from "@/lib/time";
import { Photo } from "./photo";

type CardBook = Book & { photoPaths?: string[]; sellerName?: string; postedAt?: string };

export function BookCard({ b, hideSeller = false }: { b: CardBook; hideSeller?: boolean }) {
  const cover = b.photoPaths?.[0];
  const ago = b.postedAt ? timeAgo(b.postedAt) : "";
  const seller = hideSeller ? "" : (b.sellerName ?? "");
  return (
    <Link
      href={bookHref(b.id)}
      className="group block transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1"
    >
      <div className="aspect-[3/4] overflow-hidden" style={{ background: b.color }}>
        {cover ? (
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <Photo path={cover} alt="" className="h-full w-full object-cover" />
          </div>
        ) : (
          <div className="flex h-full flex-col justify-end p-3 text-[var(--cream)]">
            <span className="serif text-lg leading-tight">{b.title}</span>
          </div>
        )}
      </div>
      {cover && <p className="serif mt-2 text-lg leading-tight">{b.title}</p>}
      <div className="mt-2 flex justify-between gap-3 text-sm">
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
