import type { Metadata } from "next";
import { El_Messiri, Cairo } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site.config";

const elMessiri = El_Messiri({
  subsets: ["arabic", "latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} | ${siteConfig.brand.tagline}`,
  description: siteConfig.brand.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${elMessiri.variable} ${cairo.variable} font-body bg-bune-charcoal text-bune-cream antialiased`}
      >
        {children}
      </body>
    </html>
  );
}