import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/hind/400.css";
import "@fontsource/hind/500.css";
import "@fontsource/hind/600.css";
import "@fontsource/noto-nastaliq-urdu/400.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/great-vibes/400.css";
import "./globals.css";
import { getSettings } from "@/lib/repo";
import { currentTheme } from "@/lib/theme";
import { Tracker } from "@/components/site/Tracker";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const s = getSettings();
  return {
    title: { default: `${s.site_name}: digital invitations for every occasion`, template: `%s | ${s.site_name}` },
    description: "Invitations your guests open on their phone, for weddings, birthdays, Eid, baby showers, anniversaries and events. Personal guest links, RSVPs, a wishes wall, directions and Urdu.",
    metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
    openGraph: { siteName: s.site_name, type: "website", images: ["/brand/og.jpg"] },
    ...(s.gsc_verify ? { verification: { google: s.gsc_verify } } : {}),
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const theme = await currentTheme();
  const st = getSettings(); const ga = st.ga_id;
  return (
    <html lang="en" data-theme={theme}>
      <body>{children}<Tracker gaId={/^(G|GT|GTM)-[A-Z0-9]+$/.test(ga || "") ? ga : undefined} pixelId={/^\d{8,20}$/.test(st.fb_pixel_id || "") ? st.fb_pixel_id : undefined} /></body>
    </html>
  );
}
