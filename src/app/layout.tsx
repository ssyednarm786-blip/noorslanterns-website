import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./blocktown.css";
import { Footer } from "@/components/Footer";
import { Helpers } from "@/components/Helpers";
import { SvgDefs } from "@/components/SvgDefs";
import { TopNav } from "@/components/TopNav";
import { GAMES } from "@/data/games";
import { isPlayable } from "@/lib/playable";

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
const rubik = localFont({ src: "../../public/fonts/rubik-latin.woff2", weight: "300 900", variable: "--font-rubik", display: "swap" });
const pixelify = localFont({ src: "../../public/fonts/pixelify-sans-latin.woff2", weight: "400 700", variable: "--font-pixelify", display: "swap" });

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
    <html lang="en" className={`${baloo.variable} ${alegreya.variable} ${rubik.variable} ${pixelify.variable}`}>
      <body className="font-sans antialiased">
        <SvgDefs />
        <TopNav />
        <main>{children}</main>
        <Footer />
        <Helpers games={GAMES.filter((g) => isPlayable(g.slug)).map(({ slug, title }) => ({ slug, title }))} />
      </body>
    </html>
  );
}
