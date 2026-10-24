import Link from "next/link";
import type { Book } from "@/lib/sample-data";
import { peso } from "@/lib/format";

export function BookCard({ b }: { b: Book }) {
  return (
    <Link href={`/book/${b.id}`} className="block transition-transform duration-200 hover:-translate-y-1">
      <div className="flex aspect-[3/4] flex-col justify-between p-3 text-[var(--cream)]" style={{ background: b.color }}>
        <span className="text-[10px] uppercase tracking-widest">Sample</span>
        <span className="serif text-lg leading-tight">{b.title}</span>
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