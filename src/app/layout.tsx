import type { Metadata } from "next";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import AmplifyProvider from "@/components/amplify-provider";
import { RouteProgress } from "@/components/route-progress";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif" });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans" });

const description =
  "Discover and share Christian theological books across the Philippines. Browse listings from Filipino readers, or list a book of your own.";

export const metadata: Metadata = {
  metadataBase: new URL("https://teolohiya.site"),
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  title: {
    default: "Teolohiya.site: Christian Theology Books in the Philippines",
    template: "%s | Teolohiya.site",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Teolohiya.site",
    images: [{ url: "/logo_whitebg.png", alt: "Teolohiya.site logo" }],
    locale: "en_PH",
    url: "https://teolohiya.site",
    title: "Teolohiya.site: Christian Theology Books in the Philippines",
    description,
  },
  twitter: {
    card: "summary",
    images: ["/logo_whitebg.png"],
    title: "Teolohiya.site",
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--green)] focus:px-4 focus:py-2 focus:text-[var(--cream)]">Skip to content</a>
        <RouteProgress />
        <AmplifyProvider>{children}</AmplifyProvider>
      </body>
    </html>
  );
}