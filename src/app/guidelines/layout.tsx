import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community guidelines",
  description: "Learn how the Teolohiya.site demo works and read the original community standards.",
  alternates: { canonical: "/guidelines/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
