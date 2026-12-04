import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Browse books",
  description: "Browse demo theology books and filter by title, author, category, condition, location, or price.",
  alternates: { canonical: "/browse/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
