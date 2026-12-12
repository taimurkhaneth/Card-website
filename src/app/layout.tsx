import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/hind/400.css";
import "@fontsource/hind/500.css";
import "@fontsource/hind/600.css";
import "@fontsource/noto-nastaliq-urdu/400.css";
import "./globals.css";
import { getSettings } from "@/lib/repo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const s = getSettings();
  return {
    title: { default: `${s.site_name}: digital wedding invitations`, template: `%s | ${s.site_name}` },
    description: "Wedding and celebration invitations as a web page. Mehndi, Nikkah, Baraat and Walima in one link, with personal guest links, RSVPs, directions and Urdu.",
    metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
    openGraph: { siteName: s.site_name, type: "website", images: ["/brand/og.jpg"] },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
