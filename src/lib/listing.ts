import type { Schema } from "../../amplify/data/resource";
import type { Book, Condition, Transaction } from "./sample-data";

export type ListingRow = Schema["Listing"]["type"];
type CondEnum = NonNullable<ListingRow["condition"]>;
type TransEnum = NonNullable<ListingRow["transaction"]>;

export const CONDITION_ENUM: Record<Condition, CondEnum> = {
  "New": "NEW", "Like New": "LIKE_NEW", "Very Good": "VERY_GOOD",
  "Good": "GOOD", "Acceptable": "ACCEPTABLE", "Heavily Used": "HEAVILY_USED",
};
export const TRANSACTION_ENUM: Record<Transaction, TransEnum> = {
  "Meetup": "MEETUP", "Online Transaction": "ONLINE", "Both": "BOTH",
};
const CONDITION_LABEL: Record<CondEnum, Condition> = {
  NEW: "New", LIKE_NEW: "Like New", VERY_GOOD: "Very Good",
  GOOD: "Good", ACCEPTABLE: "Acceptable", HEAVILY_USED: "Heavily Used",
};
const TRANSACTION_LABEL: Record<TransEnum, Transaction> = {
  MEETUP: "Meetup", ONLINE: "Online Transaction", BOTH: "Both",
};

const COLORS = ["#6B2D2A", "#1F2F4A", "#2F4B3C", "#8A6A2F", "#4A4F2A", "#24221E", "#7A5A3A", "#3A4A5A"];
const colorFor = (s: string) => COLORS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];

export type BookView = Book & { sellerName: string; contactLink: string; photoPaths: string[]; postedAt: string };

export function toBook(l: ListingRow): BookView {
  return {
    id: l.id,
    title: l.title,
    author: l.author,
    price: l.price,
    condition: CONDITION_LABEL[l.condition ?? "GOOD"],
    city: l.city,
    province: l.province,
    category: l.category,
    transaction: TRANSACTION_LABEL[l.transaction ?? "BOTH"],
    notes: l.notes ?? "",
    sellerId: l.owner ?? "",
    color: colorFor(l.title),
    posted: (l.createdAt ?? "").slice(0, 10),
    postedAt: l.createdAt ?? "",
    sellerName: l.sellerName,
    contactLink: l.contactLink ?? "",
    photoPaths: (l.photoPaths ?? []).filter((p): p is string => !!p),
  };
}

export function safeUrl(u: string): string | null {
  try {
    const x = new URL(u);
    return x.protocol === "https:" || x.protocol === "http:" ? x.href : null;
  } catch {
    return null;
  }
}
