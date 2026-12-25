import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Helpers } from "@/components/Helpers";
import { SvgDefs } from "@/components/SvgDefs";
import { TopNav } from "@/components/TopNav";
import { GAMES } from "@/data/games";
import { isPlayable } from "@/lib/playable";
import { ROOM_FIRST } from "@/lib/room";

// The font is served from this site, so no child's browser ever contacts a font company.
const nunito = localFont({ src: "../../public/fonts/nunito-latin.woff2", weight: "200 1000", variable: "--font-nunito", display: "swap" });

const description = "Safe Islamic games for children, with no ads and no chat. Play KanzQuest Chapter 1 free in your browser, earn Noor Gems and dress up your explorer.";

export const metadata: Metadata = {
  metadataBase: new URL("https://noorslanterns.com"),
  title: { default: "Noor's Lanterns: Islamic games for children", template: "%s | Noor's Lanterns" },
  description,
  icons: { icon: "/images/icon-48.png", apple: "/images/icon-180.png" },
  openGraph: { type: "website", siteName: "Noor's Lanterns", description, images: [{ url: "/images/share.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ded5ef", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={nunito.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: ROOM_FIRST }} /></head>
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
