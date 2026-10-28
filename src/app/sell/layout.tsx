import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "List a book",
  description: "List a Christian book on Teolohiya.site.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
