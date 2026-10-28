import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My listings",
  description: "Manage your listings on Teolohiya.site.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
