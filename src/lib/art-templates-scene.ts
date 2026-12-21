import type { ArtSeed } from "./art-templates";
import { dark, light } from "./art-templates";
import type { SceneSpec } from "./types";

/* Layered animated cards: an opening, then pages that turn by themselves (SceneStory).
   Pictures live in /designs/<slug>/; the poster /designs/<slug>.webp is used for thumbnails. */

const D = (slug: string) => (f: string) => `/designs/${slug}/${f}.webp`;
const FAMILY = {
  title: "Awaiting your presence", urdu: "منتظرِ دیدار",
  names: ["Mr. & Mrs. Tariq Mahmood", "Mr. & Mrs. Javed Iqbal", "Dada Abu & Dadi Ammi", "Chacha Imran & Chachi Saima", "Khala Nadia & Khalu Asif", "Mamoo Bilal & Mumani Hina", "and all the family"],
};
const COUPLE = { groom: "Hamza", bride: "Areeba", groomFamily: "Son of Mr. & Mrs. Tariq Mahmood", brideFamily: "Daughter of Mr. & Mrs. Javed Iqbal" };

const seed = (slug: string, name: string, occasion: string, category: string, tagline: string, description: string, palette: ArtSeed["palette"], music: string, scene: SceneSpec): ArtSeed =>
  ({ slug, name, occasion, kind: "wedding", category, featured: true, tagline, description, palette, music,
     art: { variant: "full", image: `/designs/${slug}.webp`, top: 10, bottom: 46, scene } });

const sk = D("shahi-khat"), mn = D("mehrab-e-nikah"), cr = D("chand-raat-baraat"), pj = D("peela-jora"), mj = D("mehndi-jharokha"), sf = D("shaadi-ka-safar");

export const sceneTemplates: ArtSeed[] = [
  seed("shahi-khat", "Shahi Khat", "Baraat", "Mughal", "A royal letter sealed in maroon wax",
    "An ivory envelope sealed with your initials. The seal breaks, the flap opens and the guest flies through a Mughal arch onto a palace terrace at sunset.",
    light("#F3E6DA", "#4A2A2A"), "/music/card-kudmayi.mp3", {
      opening: "envelope", closed: sk("closed"), open: sk("open"), at: [50, 45], seal: [50, 59.6, 12.5], hint: "Tap the seal to open",
      nameColor: "#8A3B2E", couple: COUPLE, family: FAMILY,
      events: [
        { name: "Nikah & Baraat", days: 46, time: "19:00", venue: "The Royal Palm Marquee", address: "Canal Road, Lahore", dress: "Formal traditional" },
        { name: "Walima", days: 48, time: "20:00", venue: "Pearl Continental, Crystal Hall", address: "Shahrah-e-Quaid-e-Azam, Lahore", dress: "Formal" },
      ],
      pages: [
        { role: "cover", bg: sk("scene"), frame: sk("frame"), text: [34, 57], w: 60, inline: true, fx: ["petals", "birds"] },
        { role: "verse", bg: sk("paper"), text: [14, 84], w: 70 },
        { role: "event", bg: sk("paper"), text: [12, 86], w: 72, fx: ["petals"] },
        { role: "family", bg: sk("paper"), text: [14, 84], w: 72 },
        { role: "end", bg: sk("scene"), frame: sk("frame"), text: [34, 56], w: 60, inline: true, fx: ["petals", "birds"] },
      ],
    }),
  seed("mehrab-e-nikah", "Mehrab-e-Nikah", "Nikah", "Islamic", "A marble mehrab, lamps lit one by one",
    "Carved wooden doors open onto a white marble mehrab. Bismillah, a verse and a dua for the couple, then the nikah details by a quiet courtyard at dawn.",
    light("#F1ECE2", "#3A3A30"), "/music/card-chaap-tilak.mp3", {
      opening: "doors", closed: mn("doors"), at: [50, 56], hint: "Tap to open the doors",
      nameColor: "#8C6A2E", couple: COUPLE, family: FAMILY,
      events: [{ name: "Nikah", days: 40, time: "17:00", venue: "Faisal Masjid, Islamabad", address: "Shah Faisal Avenue, E-8, Islamabad", dress: "White, ivory and soft pastels", note: "Followed by dinner" }],
      pages: [
        { role: "cover", bg: mn("court"), frame: mn("frame"), frameLit: mn("frame-lit"), text: [42, 68], w: 56, inline: true, fx: ["birds"] },
        { role: "verse", bg: mn("court"), text: [6, 50], w: 86, fx: ["birds"] },
        { role: "event", bg: mn("table"), text: [5, 44], w: 86 },
        { role: "family", bg: mn("table"), text: [5, 44], w: 86 },
        { role: "end", bg: mn("court"), frame: mn("frame"), frameLit: mn("frame-lit"), text: [42, 66], w: 56, inline: true, fx: ["gold"] },
      ],
    }),
  seed("chand-raat-baraat", "Chand Raat Baraat", "Baraat", "Night", "Lanterns, a rising moon and a lake palace",
    "A dark night over a lake palace. The moon rises, the lanterns of a blue-and-gold arch light up, and the names appear under the stars.",
    dark("#0E1830", "#18233F"), "/music/card-madhaniya.mp3", {
      opening: "night", closed: cr("night"), hint: "Tap to see the moon rise",
      nameColor: "#E9C77B", couple: COUPLE, family: FAMILY,
      sprites: { moon: cr("moon"), lantern: cr("lantern") },
      events: [
        { name: "Baraat", days: 52, time: "20:00", venue: "Lake View Palace", address: "Rawal Lake, Islamabad", dress: "Formal traditional, jewel tones" },
        { name: "Walima", days: 54, time: "20:30", venue: "Serena Hotel, Grand Ballroom", address: "Khayaban-e-Suharwardy, Islamabad", dress: "Formal" },
      ],
      pages: [
        { role: "cover", bg: cr("night"), text: [18, 48], w: 84, dark: true, fx: ["moon", "stars"] },
        { role: "event", bg: cr("couple"), text: [5, 42], w: 86, dark: true, fx: ["stars", "lanterns"] },
        { role: "family", bg: cr("night"), text: [8, 50], w: 84, dark: true, fx: ["stars"] },
        { role: "end", bg: cr("night"), frame: cr("arch"), frameLit: cr("arch-lit"), text: [44, 68], w: 56, dark: true, inline: true, fx: ["gold"] },
      ],
    }),
  seed("peela-jora", "Peela Jora", "Mayon", "Festive", "Yellow drapes, marigolds and ubtan",
    "Mustard silk curtains part on a courtyard dressed for the mayon. Marigold garlands sway, petals fall and the names are written in gold.",
    light("#F6E7B8", "#3E3A1E"), "/music/card-aaj-sajeya.mp3", {
      opening: "curtains", closed: pj("closed"), hint: "Tap to open the curtains",
      nameColor: "#2F5A2C", couple: COUPLE, family: FAMILY,
      sprites: { garland: pj("garland") },
      events: [{ name: "Mayon", days: 30, time: "16:00", venue: "The Iqbal Residence", address: "House 12, Street 4, DHA Phase 2, Islamabad", dress: "Yellow and green" }],
      pages: [
        { role: "cover", bg: pj("court"), frame: pj("open"), text: [12, 46], w: 66, fx: ["petals"] },
        { role: "event", bg: pj("bride"), text: [5, 42], w: 84, fx: ["garlands"] },
        { role: "family", bg: pj("court"), text: [8, 46], w: 80, fx: ["garlands"] },
        { role: "end", bg: pj("court"), frame: pj("open"), text: [12, 44], w: 66, fx: ["petals"] },
      ],
    }),
  seed("mehndi-jharokha", "Mehndi Jharokha", "Mehndi", "Festive", "Jharokha shutters, a flower swing and parrots",
    "Painted shutters open onto a mehndi night garden. A flower swing sways, two parrots fly in, and the fairy lights twinkle.",
    dark("#1C2A1E", "#243425"), "/music/mehndi-hai-rachnewali.mp3", {
      opening: "shutters", closed: mj("closed"), open: mj("open"), at: [50, 60], hint: "Tap to open the jharokha",
      nameColor: "#F2C66B", couple: COUPLE, family: FAMILY,
      sprites: { swing: mj("swing"), parrots: mj("parrots") },
      events: [{ name: "Mehndi", days: 44, time: "19:30", venue: "The Bajwa Haveli", address: "Gulberg III, Lahore", dress: "Green, pink and marigold" }],
      pages: [
        { role: "cover", bg: mj("garden"), text: [8, 44], w: 82, dark: true, fx: ["gold", "parrots"] },
        { role: "event", bg: mj("garden"), text: [6, 46], w: 84, dark: true, fx: ["swing", "gold"] },
        { role: "family", bg: mj("garden"), text: [7, 46], w: 84, dark: true, fx: ["gold"] },
        { role: "end", bg: mj("garden"), text: [8, 42], w: 82, dark: true, fx: ["gold", "parrots"] },
      ],
    }),
  seed("shaadi-ka-safar", "Shaadi ka Safar", "Wedding", "Story", "The whole wedding, page by page",
    "Curtains open on a lake palace, then a painted page for every celebration: dholki, mehndi, nikah, baraat and walima, the family page and a reply.",
    light("#F5EDE4", "#3E3530"), "/music/card-din-shagna-da.mp3", {
      opening: "curtains", closed: sf("closed"), hint: "Tap to open",
      nameColor: "#9A5B5B", couple: COUPLE, family: FAMILY,
      events: [
        { name: "Dholki", days: 38, time: "20:00", venue: "The Iqbal Residence", address: "DHA Phase 2, Islamabad", dress: "Bright and easy" },
        { name: "Mehndi", days: 44, time: "19:30", venue: "The Garden Lawn", address: "F-7/3, Islamabad", dress: "Green, pink and marigold" },
        { name: "Nikah", days: 45, time: "17:00", venue: "Faisal Masjid", address: "Shah Faisal Avenue, Islamabad", dress: "White and soft pastels" },
        { name: "Baraat", days: 46, time: "20:00", venue: "Lake View Palace", address: "Rawal Lake, Islamabad", dress: "Formal traditional" },
        { name: "Walima", days: 48, time: "20:30", venue: "Serena Hotel, Grand Ballroom", address: "Khayaban-e-Suharwardy, Islamabad", dress: "Formal" },
      ],
      pages: [
        { role: "cover", bg: sf("cover"), frame: sf("open"), text: [13, 47], w: 62, fx: ["petals", "birds"] },
        { role: "verse", bg: sf("family"), text: [14, 84], w: 70 },
        { role: "event", bg: sf("dholki"), match: ["dholki", "mayon", "mayun"], text: [8, 46], w: 80 },
        { role: "event", bg: sf("mehndi"), match: ["mehndi", "mehendi", "sangeet"], text: [8, 46], w: 80, fx: ["gold"] },
        { role: "event", bg: sf("nikah"), match: ["nikah", "nikkah"], text: [12, 46], w: 64, fx: ["birds"] },
        { role: "event", bg: sf("baraat"), match: ["baraat", "barat", "rukhsati"], text: [8, 44], w: 80, fx: ["gold"] },
        { role: "event", bg: sf("walima"), match: ["walima", "valima", "reception"], text: [8, 44], w: 80, fx: ["birds"] },
        { role: "event", bg: sf("cover"), text: [8, 46], w: 80 },
        { role: "family", bg: sf("family"), text: [14, 84], w: 70, fx: ["petals"] },
        { role: "end", bg: sf("end"), text: [8, 44], w: 80, fx: ["petals", "doves"] },
      ],
    }),
];

export const SCENE_SLUGS = sceneTemplates.map(t => t.slug);
export const SCENE_PRICES: Record<string, number> = { "shaadi-ka-safar": 9000 };
