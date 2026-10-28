import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seller listings",
  description: "Christian books listed by this seller on Teolohiya.site.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
