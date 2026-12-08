import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SITE_URL } from "@/content/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Benjamin Arthuys — Product Architect",
  description:
    "Je conçois des produits numériques depuis une quinzaine d’années, et j’écris sur ce que l’IA change à nos façons de créer.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Benjamin Arthuys",
    locale: "fr_FR",
    images: ["/benjamin-arthuys.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
