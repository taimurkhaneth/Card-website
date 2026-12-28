import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WeddingSite from "@/components/wsite/WeddingSite";
import WeddingBook from "@/components/wsite/WeddingBook";
import WeddingFarmaan from "@/components/wsite/WeddingFarmaan";
import WeddingLanterns from "@/components/wsite/WeddingLanterns";
import WeddingHenna from "@/components/wsite/WeddingHenna";
import WeddingTruck from "@/components/wsite/WeddingTruck";
import WeddingMap from "@/components/wsite/WeddingMap";
import KidsPrincess from "@/components/wsite/KidsPrincess";
import KidsFairy from "@/components/wsite/KidsFairy";
import KidsMermaid from "@/components/wsite/KidsMermaid";
import KidsStory from "@/components/wsite/KidsStory";
import WeddingStory from "@/components/wsite/WeddingStory";
import WeddingFilm from "@/components/wsite/WeddingFilm";
import { siteBySlug } from "@/lib/sites";
import { preload } from "react-dom";
import { openingImages, siteTitle, urduNames } from "@/lib/sites/names";
import SiteLang from "@/components/wsite/SiteLang";
import { PhoneStage } from "@/components/invite/PhoneStage";

export async function generateMetadata({ params }: { params: Promise<{ site: string }> }): Promise<Metadata> {
  const s = siteBySlug((await params).site);
  if (!s) return {};
  return { title: { absolute: siteTitle(s) }, description: s.kid ? `You are invited to ${siteTitle(s)}.` : `The wedding celebrations of ${s.groom} and ${s.bride}.`, openGraph: { images: [s.hero] } };
}

export default async function SitePage({ params }: { params: Promise<{ site: string }> }) {
  const s = siteBySlug((await params).site);
  if (!s) notFound();
  openingImages(s).forEach((src, i) => preload(src, { as: "image", fetchPriority: i ? "auto" : "high" }));
  const story = ["unicorn", "ballerina", "space", "dino", "safari", "pirate", "tea", "painter", "sea", "fire", "camp", "origami", "felt", "bulbul", "rain", "candy", "mela", "bunny", "robot", "farm", "planet", "popup", "islands", "marble", "ladybug", "quilt", "hoop", "valley", "puzzle", "lace"].includes(s.theme ?? "");
  return <PhoneStage kind="site" stage="#17130F" top="#3B3127" backdrop={s.hero} site={{ title: siteTitle(s), sample: !!s.sample, slug: s.slug }}><SiteLang names={urduNames(s)} sample={!!s.sample}>{s.theme === "film" ? <WeddingFilm site={s} replies={[]} /> : ["shalimar", "phulkari", "radio", "sheesh", "album", "qaleen", "hala", "shiraz", "look"].includes(s.theme ?? "") ? <WeddingStory site={s} replies={[]} /> : story ? <KidsStory site={s} replies={[]} /> : s.theme === "princess" ? <KidsPrincess site={s} replies={[]} /> : s.theme === "fairy" ? <KidsFairy site={s} replies={[]} /> : s.theme === "mermaid" ? <KidsMermaid site={s} replies={[]} /> : s.theme === "truck" ? <WeddingTruck site={s} replies={[]} /> : s.theme === "map" ? <WeddingMap site={s} replies={[]} /> : s.theme === "henna" ? <WeddingHenna site={s} replies={[]} /> : s.theme === "lanterns" ? <WeddingLanterns site={s} replies={[]} /> : s.theme === "farmaan" ? <WeddingFarmaan site={s} replies={[]} /> : s.theme === "book" ? <WeddingBook site={s} replies={[]} /> : <WeddingSite site={s} replies={[]} />}</SiteLang></PhoneStage>;
}
