import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
