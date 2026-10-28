import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Browse books",
  description: "Search Christian and theological books listed by Filipino readers. Filter by category, condition, location, and price.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
