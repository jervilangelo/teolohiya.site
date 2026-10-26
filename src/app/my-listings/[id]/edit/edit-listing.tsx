"use client";
import { useEffect, useState } from "react";
import { client } from "@/lib/data";
import { toBook, type BookView } from "@/lib/listing";
import { SellForm } from "@/app/sell/sell-form";

export function EditListing({ id }: { id: string }) {
  const [b, setB] = useState<BookView | null | undefined>(undefined);

  useEffect(() => {
    client.models.Listing.get({ id }, { authMode: "userPool" })
      .then(({ data }) => setB(data ? toBook(data) : null))
      .catch(() => setB(null));
  }, [id]);

  if (b === undefined) return <p className="py-10">Loading…</p>;
  if (b === null) return <p className="py-10">Listing not found.</p>;
  return <SellForm initial={b} />;
}