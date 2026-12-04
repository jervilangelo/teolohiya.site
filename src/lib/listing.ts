import type { Book, Condition, Transaction } from "./sample-data";

export type Status = "DRAFT" | "PENDING" | "ACTIVE" | "REJECTED" | "SOLD" | "WITHDRAWN" | "REMOVED";
type CondEnum = "NEW" | "LIKE_NEW" | "VERY_GOOD" | "GOOD" | "ACCEPTABLE" | "HEAVILY_USED";
type TransEnum = "MEETUP" | "ONLINE" | "BOTH";

export type ListingFields = {
  title: string; author: string; category: string; condition: CondEnum; transaction: TransEnum;
  price: number; city: string; province: string; notes: string; sellerName: string; photoPaths: string[];
};
export type ListingRow = ListingFields & {
  id: string; owner: string; status: Status; rejectionReason?: string;
  submittedAt?: string; createdAt: string; updatedAt: string;
};
export type PublicRow = ListingFields & {
  id: string; sellerId: string; publishedAt: string; createdAt: string;
};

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
const cleanPaths = (list: (string | null)[] | null | undefined) =>
  (list ?? []).filter((p): p is string => typeof p === "string" && p.length > 0);

export type BookView = Book & {
  sellerName: string;
  photoPaths: string[];
  postedAt: string;
  owner?: string | null;
  status?: ListingRow["status"];
  rejectionReason?: string | null;
  submittedAt?: string | null;
  updatedAt?: string;
};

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
    photoPaths: cleanPaths(l.photoPaths),
    owner: l.owner,
    status: l.status,
    rejectionReason: l.rejectionReason,
    submittedAt: l.submittedAt,
    updatedAt: l.updatedAt,
  };
}

export function toPublicBook(p: PublicRow): BookView {
  const when = p.publishedAt ?? p.createdAt ?? "";
  return {
    id: p.id,
    title: p.title,
    author: p.author,
    price: p.price,
    condition: CONDITION_LABEL[p.condition ?? "GOOD"],
    city: p.city,
    province: p.province,
    category: p.category,
    transaction: TRANSACTION_LABEL[p.transaction ?? "BOTH"],
    notes: p.notes ?? "",
    sellerId: p.sellerId,
    color: colorFor(p.title),
    posted: when.slice(0, 10),
    postedAt: when,
    sellerName: p.sellerName,
    photoPaths: cleanPaths(p.photoPaths),
  };
}
