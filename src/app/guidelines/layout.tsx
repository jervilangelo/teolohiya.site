import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community guidelines",
  description: "How Teolohiya.site works, how to buy and sell safely, and what we expect from our community.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
