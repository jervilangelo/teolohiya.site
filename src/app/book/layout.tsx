import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book details",
  description: "View sample book photos, price, condition, and fictional seller details.",
  alternates: { canonical: "/book/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
