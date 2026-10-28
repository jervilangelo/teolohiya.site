import type { Metadata } from "next";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import AmplifyProvider from "@/components/amplify-provider";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif" });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans" });

const description =
  "Discover and share Christian theological books across the Philippines. Browse listings from Filipino readers, or list a book of your own.";

export const metadata: Metadata = {
  metadataBase: new URL("https://teolohiya.site"),
  title: {
    default: "Teolohiya.site: Christian Theology Books in the Philippines",
    template: "%s | Teolohiya.site",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Teolohiya.site",
    locale: "en_PH",
    url: "https://teolohiya.site",
    title: "Teolohiya.site: Christian Theology Books in the Philippines",
    description,
  },
  twitter: {
    card: "summary",
    title: "Teolohiya.site",
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <AmplifyProvider>{children}</AmplifyProvider>
      </body>
    </html>
  );
}