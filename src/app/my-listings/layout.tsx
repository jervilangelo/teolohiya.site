import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My listings",
  description: "Manage book listings stored in your browser.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
