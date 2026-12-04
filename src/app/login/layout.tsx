import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Demo roles",
  description: "Choose a simulated role to explore Teolohiya.site.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
