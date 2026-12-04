"use client";
import { useSearchParams } from "next/navigation";
import { BookDetail } from "./[id]/book-detail";

export function QueryDetail() {
  const id = useSearchParams().get("id") ?? "";
  return <BookDetail id={id} key={id} />;
}
