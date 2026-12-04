import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seller listings",
  description: "Browse books from a fictional Teolohiya.site seller.",
  alternates: { canonical: "/seller/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
