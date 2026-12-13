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
    title: { default: `${s.site_name}: digital invitations for every occasion`, template: `%s | ${s.site_name}` },
    description: "Invitations your guests open on their phone, for weddings, birthdays, Eid, baby showers, anniversaries and events. Personal guest links, RSVPs, a wishes wall, directions and Urdu.",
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
