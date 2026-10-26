import type { Metadata } from "next";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import AmplifyProvider from "@/components/amplify-provider";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif" });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Teolohiya: Christian books in the Philippines",
  description: "A listing board for Christian and theological books in the Philippines.",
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
