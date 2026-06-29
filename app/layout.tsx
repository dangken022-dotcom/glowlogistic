import type { Metadata } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Glow Logistics | K-Beauty Fulfillment in Mexico",
  description: "End-to-end fulfillment for Korean beauty brands entering Mexico. Warehousing, customs clearance, IOR, and last-mile delivery — operated from Mexico City.",
  openGraph: {
    title: "Glow Logistics | K-Beauty Fulfillment in Mexico",
    description: "End-to-end fulfillment for Korean beauty brands entering Mexico.",
    url: "https://musamx.net",
    siteName: "Glow Logistics",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <body>{children}</body>
    </html>
  );
}
