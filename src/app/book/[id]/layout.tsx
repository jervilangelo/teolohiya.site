import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book details",
  description: "Photos, price, condition, and seller details for a Christian book listed on Teolohiya.site.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
