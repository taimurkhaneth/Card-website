import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WeddingSite from "@/components/wsite/WeddingSite";
import WeddingBook from "@/components/wsite/WeddingBook";
import WeddingFarmaan from "@/components/wsite/WeddingFarmaan";
import WeddingLanterns from "@/components/wsite/WeddingLanterns";
import WeddingHenna from "@/components/wsite/WeddingHenna";
import WeddingTruck from "@/components/wsite/WeddingTruck";
import WeddingMap from "@/components/wsite/WeddingMap";
import { repliesFor, siteBySlug } from "@/lib/sites";

type P = { params: Promise<{ site: string; family: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { site, family } = await params;
  const s = siteBySlug(site), f = s?.families.find(x => x.slug === family);
  if (!s || !f) return {};
  return { title: { absolute: `${s.groom} & ${s.bride}: invitation for the ${f.name}` }, robots: { index: false, follow: false }, openGraph: { images: [s.hero] } };
}

export default async function FamilyPage({ params }: P) {
  const { site, family } = await params;
  const s = siteBySlug(site), f = s?.families.find(x => x.slug === family);
  if (!s || !f) notFound();
  return s.theme === "truck" ? <WeddingTruck site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "map" ? <WeddingMap site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "henna" ? <WeddingHenna site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "lanterns" ? <WeddingLanterns site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "farmaan" ? <WeddingFarmaan site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : s.theme === "book" ? <WeddingBook site={s} family={f} replies={repliesFor(s.slug, f.slug)} /> : <WeddingSite site={s} family={f} replies={repliesFor(s.slug, f.slug)} />;
}
