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
import { repliesFor, siteBySlug } from "@/lib/sites";
import { preload } from "react-dom";
import { openingImages, siteTitle, urduNames } from "@/lib/sites/names";
import SiteLang from "@/components/wsite/SiteLang";
import { PhoneStage } from "@/components/invite/PhoneStage";

type P = { params: Promise<{ site: string; family: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { site, family } = await params;
  const s = siteBySlug(site), f = s?.families.find(x => x.slug === family);
  if (!s || !f) return {};
  return { title: { absolute: `${siteTitle(s)}: invitation for the ${f.name}` }, robots: { index: false, follow: false }, openGraph: { images: [s.hero] } };
}

export default async function FamilyPage({ params }: P) {
  const { site, family } = await params;
  const s = siteBySlug(site), f = s?.families.find(x => x.slug === family);
  if (!s || !f) notFound();
  openingImages(s).forEach((src, i) => preload(src, { as: "image", fetchPriority: i ? "auto" : "high" }));
  const story = ["unicorn", "ballerina", "space", "dino", "safari", "pirate", "tea", "painter", "sea", "fire", "camp", "origami", "felt", "bulbul", "rain", "candy", "mela", "bunny", "robot", "farm", "planet", "popup", "islands", "marble", "ladybug", "quilt", "hoop", "valley", "puzzle", "lace"].includes(s.theme ?? "");
  return <PhoneStage kind="site" stage="#17130F" top="#3B3127" backdrop={s.hero} site={{ title: siteTitle(s), sample: !!s.sample, slug: s.slug }}><SiteLang names={urduNames(s)} sample={!!s.sample}>{s.theme === "film" ? <WeddingFilm site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : ["shalimar", "phulkari", "radio", "sheesh", "album", "qaleen", "hala", "shiraz", "look"].includes(s.theme ?? "") ? <WeddingStory site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : story ? <KidsStory site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "princess" ? <KidsPrincess site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "fairy" ? <KidsFairy site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "mermaid" ? <KidsMermaid site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "truck" ? <WeddingTruck site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "map" ? <WeddingMap site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "henna" ? <WeddingHenna site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "lanterns" ? <WeddingLanterns site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "farmaan" ? <WeddingFarmaan site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "book" ? <WeddingBook site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : <WeddingSite site={s} family={f} replies={repliesFor(s.slug, f.slug)} />}</SiteLang></PhoneStage>;
}
