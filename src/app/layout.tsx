import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import type { ReactNode } from "react";
import "../styles/base.css";
import "../styles/app.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const ui = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ui",
});

export const metadata: Metadata = {
  title: "Reducto",
  description:
    "A warm-paper editorial site for Reducto, the agentic document platform for AI teams.",
  metadataBase: new URL("https://reducto.pages.dev"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Reducto — Agentic document platform",
    description: "Parse, split, extract, edit, and classify complex documents for AI teams.",
    url: "https://reducto.pages.dev/",
    siteName: "Reducto",
    type: "website",
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${display.variable} ${ui.variable}`}>
      <body>{children}</body>
    </html>
  );
}
