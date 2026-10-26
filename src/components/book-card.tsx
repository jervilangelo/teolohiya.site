import Link from "next/link";
import type { Book } from "@/lib/sample-data";
import { peso } from "@/lib/format";
import { Photo } from "./photo";

export function BookCard({ b }: { b: Book & { photoPaths?: string[] } }) {
  const cover = b.photoPaths?.[0];
  return (
    <Link href={`/book/${b.id}`} className="block transition-transform duration-200 hover:-translate-y-1">
      <div className="aspect-[3/4] overflow-hidden" style={{ background: b.color }}>
        {cover ? (
          <Photo path={cover} alt={`${b.title}, photo from the seller`} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full flex-col justify-end p-3 text-[var(--cream)]">
            <span className="serif text-lg leading-tight">{b.title}</span>
          </div>
        )}
      </div>
      <div className="mt-2 flex justify-between text-sm">
        <span className="font-medium">{b.author}</span><span>{peso(b.price)}</span>
      </div>
      <div className="flex justify-between text-sm text-[var(--muted)]">
        <span>{b.condition}</span><span>{b.city}</span>
      </div>
    </Link>
  );
}