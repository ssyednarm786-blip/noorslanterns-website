import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Helpers } from "@/components/Helpers";
import { QaBar } from "@/components/QaBar";
import { Town } from "@/components/Town";
import { GAMES } from "@/data/games";
import { APP_FIRST } from "@/lib/in-app";
import { isPlayable } from "@/lib/playable";
import { ROOM_FIRST } from "@/lib/room";

const description = "Safe Islamic games for children, with no ads and no chat. Play KanzQuest free in your browser, earn Noor Gems and dress up your explorer.";

export const metadata: Metadata = {
  metadataBase: new URL("https://noorslanterns.com"),
  title: { default: "Noor's Lanterns: Islamic games for children", template: "%s | Noor's Lanterns" },
  description,
  icons: { icon: "/images/icon-48.png", apple: "/images/icon-180.png" },
  openGraph: { type: "website", siteName: "Noor's Lanterns", description, images: [{ url: "/images/share.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f4f7f5", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: ROOM_FIRST + APP_FIRST }} /></head>
      <body className="antialiased">
        <QaBar />
        <Town helpers={<Helpers games={GAMES.filter((g) => isPlayable(g.slug)).map(({ slug, title }) => ({ slug, title }))} />}>{children}</Town>
      </body>
    </html>
  );
}
