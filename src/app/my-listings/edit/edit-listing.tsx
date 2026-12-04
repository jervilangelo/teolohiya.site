"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { actorId, getRole } from "@/lib/demo-role";
import { client } from "@/lib/data";
import { toBook, type BookView } from "@/lib/listing";
import { SellForm } from "@/app/sell/sell-form";

function EditListing({ id }: { id: string }) {
  const [b, setB] = useState<BookView | null | undefined>(undefined);

  useEffect(() => {
    client.models.Listing.get({ id })
      .then(({ data }) => setB(data?.owner === actorId(getRole()) ? toBook(data) : null))
      .catch(() => setB(null));
  }, [id]);

  if (b === undefined) return <p className="py-10">Loading...</p>;
  if (b === null) return <p className="py-10">Listing not found.</p>;
  if (b.status === "REMOVED") {
    return (
      <div className="py-10">
        <p className="serif text-2xl">This listing was removed by a moderator.</p>
        {b.rejectionReason && <p className="mt-2">Reason: {b.rejectionReason}</p>}
        <p className="mt-2 text-[var(--muted)]">It can&apos;t be edited. You can delete it from My listings.</p>
      </div>
    );
  }
  return (
    <>
      {b.status === "REJECTED" && b.rejectionReason && (
        <p role="note" className="mt-6 border border-[var(--ink)]/30 p-3 text-sm">
          A reviewer asked for changes: {b.rejectionReason}
        </p>
      )}
      <SellForm initial={b} />
    </>
  );
}
export function QueryEditListing() {
  const id = useSearchParams().get("id") ?? "";
  return <EditListing key={id} id={id} />;
}
