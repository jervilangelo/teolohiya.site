import Link from "next/link";
import type { Book } from "@/lib/sample-data";
import { peso } from "@/lib/format";
import { Photo } from "./photo";

export function BookCard({ b }: { b: Book & { photoPaths?: string[] } }) {
  const cover = b.photoPaths?.[0];
  return (
    <Link
      href={`/book/${b.id}`}
      className="group block transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1"
    >
      <div className="aspect-[3/4] overflow-hidden" style={{ background: b.color }}>
        {cover ? (
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <Photo path={cover} alt={`${b.title}, photo from the seller`} className="h-full w-full object-cover" />
          </div>
        ) : (
          <div className="flex h-full flex-col justify-end p-3 text-[var(--cream)]">
            <span className="serif text-lg leading-tight">{b.title}</span>
          </div>
        )}
      </div>
      <div className="mt-2 flex justify-between gap-3 text-sm">
        <span className="font-medium">{b.author}</span>
        <span className="font-medium tabular-nums">{peso(b.price)}</span>
      </div>
      <div className="flex justify-between gap-3 text-sm text-[var(--muted)]">
        <span>{b.condition}</span>
        <span>{b.city}</span>
      </div>
    </Link>
  );
}