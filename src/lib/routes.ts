import { SAMPLE_BOOKS, SELLERS } from "./sample-data";

export const assetPath = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;

export function bookHref(id: string) {
  return SAMPLE_BOOKS.some((book) => book.id === id) ? "/book/" + id + "/" : "/book/?id=" + encodeURIComponent(id);
}

export function sellerHref(id: string) {
  return SELLERS.some((seller) => seller.id === id) ? "/seller/" + id + "/" : "/seller/?id=" + encodeURIComponent(id);
}

export const editHref = (id: string) => "/my-listings/edit/?id=" + encodeURIComponent(id);
