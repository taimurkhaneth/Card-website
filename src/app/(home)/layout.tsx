import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/great-vibes/400.css";
import "./home.css";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return <div className="nr">{children}<WhatsAppButton /></div>;
}
