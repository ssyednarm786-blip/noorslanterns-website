import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Helpers } from "@/components/Helpers";
import { QaBar } from "@/components/QaBar";
import { SideRail } from "@/components/SideRail";
import { SvgDefs } from "@/components/SvgDefs";
import { TopNav } from "@/components/TopNav";
import { GAMES } from "@/data/games";
import { APP_FIRST } from "@/lib/in-app";
import { isPlayable } from "@/lib/playable";
import { ROOM_FIRST } from "@/lib/room";

// Fonts are served from this site, so no child's browser ever contacts a font company.
const rubik = localFont({ src: "../../public/fonts/rubik-latin.woff2", weight: "300 900", variable: "--font-rubik", display: "swap" });
const pixelify = localFont({ src: "../../public/fonts/pixelify-sans-latin.woff2", weight: "400 700", variable: "--font-pixelify", display: "swap" });

const description = "Safe Islamic games for children, with no ads and no chat. Play KanzQuest free in your browser, earn Noor Gems and dress up your explorer.";

export const metadata: Metadata = {
  metadataBase: new URL("https://noorslanterns.com"),
  title: { default: "Noor's Lanterns: Islamic games for children", template: "%s | Noor's Lanterns" },
  description,
  icons: { icon: "/images/icon-48.png", apple: "/images/icon-180.png" },
  openGraph: { type: "website", siteName: "Noor's Lanterns", description, images: [{ url: "/images/share.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1e2b3a", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${rubik.variable} ${pixelify.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: ROOM_FIRST + APP_FIRST }} /></head>
      <body className="font-sans antialiased">
        <SvgDefs />
        <QaBar />
        <div className="town">
          <SideRail />
          <div className="flex min-w-0 flex-col">
            <TopNav />
            <main>{children}</main>
            <Footer />
          </div>
        </div>
        <Helpers games={GAMES.filter((g) => isPlayable(g.slug)).map(({ slug, title }) => ({ slug, title }))} />
      </body>
    </html>
  );
}
