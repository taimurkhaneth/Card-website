import { db, now } from "@/lib/db";
import { hamzaAyesha } from "./hamza-ayesha";
import { rayyanZara } from "./rayyan-zara";
import { aliZahra } from "./ali-zahra";
import { daniyalHania } from "./daniyal-hania";
import { areebMahnoor } from "./areeb-mahnoor";
import { zavianInaya } from "./zavian-inaya";
import { shahveerEshal } from "./shahveer-eshal";
import { aylaAhmed } from "./ayla-ahmed";
import { inayaHassan } from "./inaya-hassan";
import { mehreenMalik } from "./mehreen-malik";
import { areebaKhan } from "./areeba-khan";
import { mairaAhmed } from "./maira-ahmed";
import { rayyanMalik } from "./rayyan-malik";
import { zayanHussain } from "./zayan-hussain";
import { inayaRaza } from "./inaya-raza";
import { hamzaSiddiqui } from "./hamza-siddiqui";
import { farisNoor } from "./faris-noor";
import { haiderSana } from "./haider-sana";
import { saadMahira } from "./saad-mahira";
import { shayanAlizeh } from "./shayan-alizeh";
import { usmanHira } from "./usman-hira";
import { anayaButt } from "./anaya-butt";
import { hoorainTariq } from "./hoorain-tariq";
import { zaydAnwar } from "./zayd-anwar";
import { musaKareem } from "./musa-kareem";
import { yahyaNaveed } from "./yahya-naveed";
import { hadiaImran } from "./hadia-imran";
import { rayanFarooq } from "./rayan-farooq";
import { zoyaQureshi } from "./zoya-qureshi";
import { ibrahimSheikh } from "./ibrahim-sheikh";
import { omerLaiba } from "./omer-laiba";
import { jawadMarvi } from "./jawad-marvi";
import { arhamDua } from "./arham-dua";
import { fahadSara } from "./fahad-sara";
import { ammarZoha } from "./ammar-zoha";
import { mohsinFizza } from "./mohsin-fizza";
import { danishAnum } from "./danish-anum";
import { abbasMasooma } from "./abbas-masooma";
import { tahaIqra } from "./taha-iqra";
import { mahnoorKhalid } from "./mahnoor-khalid";
import { emaanShah } from "./emaan-shah";
import type { SiteReply, WeddingSite } from "./types";

const SITES: Record<string, WeddingSite> = { [hamzaAyesha.slug]: hamzaAyesha, [rayyanZara.slug]: rayyanZara, [aliZahra.slug]: aliZahra, [daniyalHania.slug]: daniyalHania, [areebMahnoor.slug]: areebMahnoor, [zavianInaya.slug]: zavianInaya, [shahveerEshal.slug]: shahveerEshal,
  [aylaAhmed.slug]: aylaAhmed, [inayaHassan.slug]: inayaHassan, [mehreenMalik.slug]: mehreenMalik,
  [areebaKhan.slug]: areebaKhan, [mairaAhmed.slug]: mairaAhmed, [rayyanMalik.slug]: rayyanMalik, [zayanHussain.slug]: zayanHussain, [inayaRaza.slug]: inayaRaza, [hamzaSiddiqui.slug]: hamzaSiddiqui,
  [farisNoor.slug]: farisNoor, [haiderSana.slug]: haiderSana, [saadMahira.slug]: saadMahira, [shayanAlizeh.slug]: shayanAlizeh, [usmanHira.slug]: usmanHira,
  [anayaButt.slug]: anayaButt, [hoorainTariq.slug]: hoorainTariq, [zaydAnwar.slug]: zaydAnwar, [musaKareem.slug]: musaKareem, [yahyaNaveed.slug]: yahyaNaveed, [hadiaImran.slug]: hadiaImran, [rayanFarooq.slug]: rayanFarooq, [zoyaQureshi.slug]: zoyaQureshi, [ibrahimSheikh.slug]: ibrahimSheikh, [omerLaiba.slug]: omerLaiba, [jawadMarvi.slug]: jawadMarvi, [arhamDua.slug]: arhamDua, [mahnoorKhalid.slug]: mahnoorKhalid, [emaanShah.slug]: emaanShah, [fahadSara.slug]: fahadSara, [ammarZoha.slug]: ammarZoha, [mohsinFizza.slug]: mohsinFizza, [danishAnum.slug]: danishAnum, [abbasMasooma.slug]: abbasMasooma, [tahaIqra.slug]: tahaIqra };
/** Every site, hidden ones included, for the admin pages. */
export const allSites = () => Object.values(SITES);
export const anySite = (slug: string) => SITES[slug];
export const siteBySlug = (slug: string) => (SITES[slug]?.hidden ? undefined : SITES[slug]);

export function repliesFor(site: string, family: string): SiteReply[] {
  return (db().prepare("SELECT event, status, count, message FROM site_replies WHERE site = ? AND family = ?").all(site, family) as unknown[])
    .map(r => { const x = r as Record<string, unknown>; return { event: String(x.event), status: x.status === "yes" ? "yes" : "no", count: Number(x.count), message: String(x.message) }; });
}

/** Saves one family's replies, keeping only events they are invited to and counts within their seats. */
export function saveReplies(site: WeddingSite, familySlug: string, replies: SiteReply[]) {
  const fam = site.families.find(f => f.slug === familySlug);
  if (!fam) return { error: "We could not find this invitation." };
  const st = db().prepare(`INSERT INTO site_replies (site, family, event, status, count, message, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(site, family, event) DO UPDATE SET status = excluded.status, count = excluded.count, message = excluded.message, updated_at = excluded.updated_at`);
  let saved = 0;
  for (const r of replies) {
    if (!fam.events.includes(r.event)) continue;
    const yes = r.status === "yes";
    const count = yes ? Math.max(1, Math.min(fam.seats, Math.round(Number(r.count) || 1))) : 0;
    st.run(site.slug, fam.slug, r.event, yes ? "yes" : "no", count, String(r.message || "").slice(0, 500), now());
    saved++;
  }
  return saved ? { ok: true } : { error: "Choose a reply for at least one event." };
}
