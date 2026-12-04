"use client";
import { useSearchParams } from "next/navigation";
import { SellerListings } from "./[id]/seller-listings";

export function QueryDetail() {
  const id = useSearchParams().get("id") ?? "";
  return <SellerListings ownerId={id} key={id} />;
}
