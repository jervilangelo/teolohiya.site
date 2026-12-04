import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reports",
  description: "Explore simulated administration, reports, user roles and review history.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
