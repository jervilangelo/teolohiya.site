import type { Metadata } from "next";
import localFont from "next/font/local";
import { assetPath } from "@/lib/routes";
import { ActionDialogProvider } from "@/components/action-dialog";
import { RouteProgress } from "@/components/route-progress";
import { InitialLoader, InitialLoaderBootstrap } from "@/components/initial-loader";
import "./globals.css";

const serif = localFont({ src: "./fonts/newsreader.woff2", weight: "200 800", variable: "--font-serif" });
const sans = localFont({ src: "./fonts/hanken.woff2", weight: "100 900", variable: "--font-sans" });

const description =
  "Explore a browser-only demo of Teolohiya.site, a Christian theological book-listing project originally built on AWS.";

export const metadata: Metadata = {
  metadataBase: new URL("https://teolohiya.site"),
  manifest: assetPath("/site.webmanifest"),
  icons: {
    icon: [
      { url: assetPath("/favicon-16x16.png"), sizes: "16x16", type: "image/png" },
      { url: assetPath("/favicon-32x32.png"), sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: assetPath("/apple-touch-icon.png"), sizes: "180x180", type: "image/png" }],
  },
  title: {
    default: "Teolohiya.site | Interactive Demo",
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
    title: "Teolohiya.site | Interactive Demo",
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
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <InitialLoaderBootstrap />
      </head>
      <body>
        <InitialLoader logo={assetPath("/logo-loading.webp")} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--green)] focus:px-4 focus:py-2 focus:text-[var(--cream)]">Skip to content</a>
        <RouteProgress />
        <ActionDialogProvider>{children}</ActionDialogProvider>
      </body>
    </html>
  );
}
