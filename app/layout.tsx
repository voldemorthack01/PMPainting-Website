import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { JsonLd } from "@/components/JsonLd";
import { BUSINESS } from "@/lib/business";
import { buildLocalBusinessSchema, buildWebSiteSchema } from "@/lib/schema";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a192f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    template: "%s | PM Painting",
    default: "Painters Sydney & Central Coast | PM Painting",
  },
  description:
    "Licensed & $20M insured residential, commercial & strata painters servicing Sydney Metro, North Shore, Northern Beaches, Eastern Suburbs, Inner West, Hills District & Central Coast.",
  keywords: [
    "Painters Sydney",
    "House Painters North Shore",
    "Strata Painters Sydney",
    "Commercial Painters Sydney",
    "Exterior House Painting Central Coast",
    "Painters Northern Beaches",
    "Roof Painting Sydney",
    "Deck Staining Sydney",
    "PM Painting",
  ],
  authors: [{ name: BUSINESS.name, url: BUSINESS.siteUrl }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/images/favicon/favicon.ico" },
      { url: "/images/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/images/favicon/favicon.ico",
    apple: "/images/favicon/apple-touch-icon.png",
  },
  manifest: "/images/favicon/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: BUSINESS.siteUrl,
    siteName: BUSINESS.name,
    title: "Painters Sydney & Central Coast | PM Painting",
    description:
      "Licensed & $20M insured painters for residential, commercial, strata, roof & deck projects. Free fixed-price quotes across Sydney to Central Coast.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Painters Sydney & Central Coast | PM Painting",
    description:
      "Licensed & $20M insured house, commercial & strata painters servicing Sydney to the Central Coast.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={outfit.variable}>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-white text-navy-900">
        <JsonLd data={buildLocalBusinessSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-gold-400 focus:px-4 focus:py-2 focus:font-bold focus:text-navy-900"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
