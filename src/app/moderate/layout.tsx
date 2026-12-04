import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Moderation",
  description: "Review fictional submissions as a demo moderator.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}