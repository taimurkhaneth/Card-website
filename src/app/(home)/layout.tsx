import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/pinyon-script/400.css";
import "./home.css";
import { HomeHeader } from "@/components/home/HomeHeader";
import { HomeFooter } from "@/components/home/HomeFooter";

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="nr">
      <HomeHeader />
      <main>{children}</main>
      <HomeFooter />
    </div>
  );
}
