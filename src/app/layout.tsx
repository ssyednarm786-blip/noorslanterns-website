import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { SvgDefs } from "@/components/SvgDefs";
import { TopNav } from "@/components/TopNav";

// Fonts are served from this site, so no child's browser ever contacts a font company.
const baloo = localFont({ src: "../../public/fonts/baloo-bhaijaan-2-latin.woff2", weight: "400 800", variable: "--font-baloo", display: "swap" });
const alegreya = localFont({
  src: [
    { path: "../../public/fonts/alegreya-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../../public/fonts/alegreya-sans-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-alegreya",
  display: "swap",
});

const description = "Safe Islamic games for children, with no ads and no chat. Play KanzQuest Chapter 1 free in your browser, earn Noor Gems and dress up your explorer.";

export const metadata: Metadata = {
  metadataBase: new URL("https://noorslanterns.com"),
  title: { default: "Noor's Lanterns: Islamic games for children", template: "%s | Noor's Lanterns" },
  description,
  icons: { icon: "/images/icon-48.png", apple: "/images/icon-180.png" },
  openGraph: { type: "website", siteName: "Noor's Lanterns", description, images: [{ url: "/images/share.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a1c33", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${baloo.variable} ${alegreya.variable}`}>
      <body className="font-sans antialiased">
        <SvgDefs />
        <TopNav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
