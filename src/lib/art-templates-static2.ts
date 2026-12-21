import type { ArtSeed } from "./art-templates";
import { dark, light } from "./art-templates";
import type { ArtSpec, Kind } from "./types";

/* Static cards of December 2026: one painting each, with the wording written inside the space it leaves.
   Pictures in /designs/st-new/<name>.webp. Shown still: no movement, just the card. */

type S = { slug: string; file: string; name: string; kind: Kind; occasion: string; category: string; tagline: string;
  top: number; bottom: number; w?: number; x?: number; dk?: boolean; color: string; music: string };

const BD = "/music/birthday-joy.mp3", AQ = "/music/pooh-garden.mp3", MH = "/music/mehndi-hai-rachnewali.mp3", BR = "/music/card-kudmayi.mp3", NK = "", WL = "/music/o-rangrez.mp3";

const LIST: S[] = [
  // Birthday
  { slug: "st-gingham-party", file: "sb-1", name: "Gingham Party", kind: "birthday", occasion: "Birthday", category: "Kids", tagline: "A little girl hugging her pink cake, with a kitten", top: 7, bottom: 56, color: "#D06A78", music: BD },
  { slug: "st-rococo-garden", file: "sb-2", name: "Rococo Garden", kind: "birthday", occasion: "Birthday", category: "Floral", tagline: "A gilded frame, roses and two white swans", top: 17, bottom: 70, w: 52, color: "#9A6A4A", music: BD },
  { slug: "st-crayon-party", file: "sb-3", name: "Crayon Party", kind: "birthday", occasion: "Birthday", category: "Kids", tagline: "A child's crayon drawing of a happy party", top: 8, bottom: 62, color: "#D2553E", music: BD },
  { slug: "st-race-day", file: "sb-4", name: "Race Day", kind: "birthday", occasion: "Birthday", category: "Kids", tagline: "Little race cars on a curving track", top: 7, bottom: 55, color: "#C0392B", music: BD },
  { slug: "st-balloon-bunny", file: "sb-5", name: "Balloon Bunny", kind: "birthday", occasion: "Birthday", category: "Kids", tagline: "A bunny holding a big bunch of pastel balloons", top: 9, bottom: 58, w: 62, x: 40, color: "#C0607E", music: BD },
  { slug: "st-under-the-rainbow", file: "sb-6", name: "Under the Rainbow", kind: "birthday", occasion: "Birthday", category: "Kids", tagline: "A clay rainbow over fluffy clouds", top: 7, bottom: 54, color: "#C0607E", music: BD },
  { slug: "st-little-bakery", file: "sb-7", name: "Little Bakery", kind: "birthday", occasion: "Birthday", category: "Kids", tagline: "A pastel bakery window full of cupcakes", top: 7, bottom: 50, color: "#C25A6E", music: BD },
  { slug: "st-bicycle-ride", file: "sb-8", name: "Bicycle Ride", kind: "birthday", occasion: "Birthday", category: "Vintage", tagline: "A vintage bicycle with flowers and balloons", top: 7, bottom: 44, w: 66, x: 40, color: "#3E7A6A", music: BD },
  { slug: "st-brick-builder", file: "sb-9", name: "Brick Builder", kind: "birthday", occasion: "Birthday", category: "Kids", tagline: "A castle of colourful toy bricks", top: 7, bottom: 52, color: "#2F64A8", music: BD },
  { slug: "st-little-gardener", file: "sb-10", name: "Little Gardener", kind: "birthday", occasion: "Birthday", category: "Kids", tagline: "A little boy watering his vegetable garden", top: 7, bottom: 60, color: "#4E7A3E", music: BD },
  // Aqiqah
  { slug: "st-swaddled-moon", file: "sa-1", name: "Swaddled Moon", kind: "event", occasion: "Aqiqah", category: "Aqiqah", tagline: "A baby asleep in a crescent moon", top: 7, bottom: 52, dk: true, color: "#E9C77B", music: AQ },
  { slug: "st-olive-blessings", file: "sa-2", name: "Olive Blessings", kind: "event", occasion: "Aqiqah", category: "Aqiqah", tagline: "A delicate olive wreath on ivory", top: 26, bottom: 64, w: 48, color: "#5E7A4A", music: AQ },
  { slug: "st-little-lantern", file: "sa-3", name: "Little Lantern", kind: "event", occasion: "Aqiqah", category: "Aqiqah", tagline: "A single gold lantern on navy velvet", top: 38, bottom: 88, dk: true, color: "#E9C77B", music: AQ },
  { slug: "st-cloud-cradle", file: "sa-4", name: "Cloud Cradle", kind: "event", occasion: "Aqiqah", category: "Aqiqah", tagline: "A pastel cradle resting on clouds", top: 7, bottom: 50, color: "#8A7AB0", music: AQ },
  { slug: "st-dates-and-milk", file: "sa-5", name: "Dates and Milk", kind: "event", occasion: "Aqiqah", category: "Aqiqah", tagline: "Dates and a brass milk jug, as at a tahneek", top: 7, bottom: 55, color: "#8A5A2E", music: AQ },
  { slug: "st-booties-blossom", file: "sa-6", name: "Booties & Blossom", kind: "event", occasion: "Aqiqah", category: "Aqiqah", tagline: "Tiny knitted booties with pink blossom", top: 8, bottom: 60, color: "#B0667A", music: AQ },
  { slug: "st-mosque-mobile", file: "sa-7", name: "Mosque Mobile", kind: "event", occasion: "Aqiqah", category: "Aqiqah", tagline: "A paper nursery mobile of mosques and stars", top: 48, bottom: 90, color: "#8A6A3A", music: AQ },
  { slug: "st-teddy-basket", file: "sa-8", name: "Teddy in a Basket", kind: "event", occasion: "Aqiqah", category: "Aqiqah", tagline: "A teddy bear in a basket of flowers", top: 7, bottom: 54, color: "#9A6A4A", music: AQ },
  { slug: "st-prayer-mat", file: "sa-9", name: "Prayer Mat Corner", kind: "event", occasion: "Aqiqah", category: "Aqiqah", tagline: "An emerald prayer mat and a gold tasbih", top: 8, bottom: 58, w: 70, x: 46, color: "#1F5A3E", music: AQ },
  { slug: "st-little-nest", file: "sa-10", name: "Little Nest", kind: "event", occasion: "Aqiqah", category: "Aqiqah", tagline: "A nest with two eggs on a blossom branch", top: 7, bottom: 58, color: "#8A6A5A", music: AQ },
  // Mehndi
  { slug: "st-mehndi-flat-lay", file: "sm-1", name: "Mehndi Flat Lay", kind: "wedding", occasion: "Mehndi", category: "Festive", tagline: "Mehndi cones, bangles and marigolds on green silk", top: 24, bottom: 70, w: 52, dk: true, color: "#F2C66B", music: MH },
  { slug: "st-bangles-gajra", file: "sm-2", name: "Bangles & Gajra", kind: "wedding", occasion: "Mehndi", category: "Festive", tagline: "Glass bangles and a jasmine gajra", top: 7, bottom: 58, color: "#2F6B3A", music: MH },
  { slug: "st-dupatta-canopy", file: "sm-3", name: "Dupatta Canopy", kind: "wedding", occasion: "Mehndi", category: "Festive", tagline: "A canopy of colourful dupattas and lights", top: 38, bottom: 88, w: 62, color: "#B0275F", music: MH },
  { slug: "st-mehndi-thaal", file: "sm-4", name: "Mehndi Thaal", kind: "wedding", occasion: "Mehndi", category: "Festive", tagline: "A brass thaal inside a truck-art frame", top: 14, bottom: 58, w: 56, color: "#B0275F", music: MH },
  { slug: "st-paisley-gold", file: "sm-5", name: "Paisley Gold", kind: "wedding", occasion: "Mehndi", category: "Mughal", tagline: "Gold paisley on emerald velvet", top: 16, bottom: 84, w: 60, dk: true, color: "#E7C877", music: MH },
  // Baraat
  { slug: "st-sehra-flowers", file: "sbr-1", name: "Sehra Flowers", kind: "wedding", occasion: "Baraat", category: "Floral", tagline: "A groom's sehra of roses and jasmine", top: 34, bottom: 88, dk: true, color: "#F2D79A", music: BR },
  { slug: "st-doli-procession", file: "sbr-2", name: "Doli Procession", kind: "wedding", occasion: "Baraat", category: "Mughal", tagline: "A decorated doli in a palace courtyard", top: 6, bottom: 52, color: "#8A2E2A", music: BR },
  { slug: "st-bridal-train", file: "sbr-3", name: "Bridal Train", kind: "wedding", occasion: "Baraat", category: "Mughal", tagline: "A bride in red under a marble arch", top: 7, bottom: 32, w: 80, color: "#8A2E2A", music: BR },
  { slug: "st-fort-fireworks", file: "sbr-4", name: "Fort Fireworks", kind: "wedding", occasion: "Baraat", category: "Night", tagline: "Fireworks over a Mughal fort at night", top: 7, bottom: 50, dk: true, color: "#E9C77B", music: BR },
  { slug: "st-groom-turban", file: "sbr-5", name: "Groom's Turban", kind: "wedding", occasion: "Baraat", category: "Mughal", tagline: "A kulla turban and jasmine sehra on red velvet", top: 7, bottom: 46, dk: true, color: "#F2D79A", music: BR },
  // Nikah
  { slug: "st-pen-and-rings", file: "sn-1", name: "Pen and Rings", kind: "wedding", occasion: "Nikah", category: "Islamic", tagline: "A gold pen and two rings on ivory", top: 7, bottom: 58, color: "#8C6A2E", music: NK },
  { slug: "st-jaali-light", file: "sn-2", name: "Jaali Light", kind: "wedding", occasion: "Nikah", category: "Islamic", tagline: "Morning light through a marble jaali", top: 56, bottom: 94, color: "#6A5A3A", music: NK },
  { slug: "st-gold-arch", file: "sn-3", name: "Gold Arch", kind: "wedding", occasion: "Nikah", category: "Islamic", tagline: "A tall gold geometric arch on emerald", top: 20, bottom: 86, w: 54, dk: true, color: "#E7C877", music: NK },
  { slug: "st-jasmine-mehrab", file: "sn-4", name: "Jasmine Mehrab", kind: "wedding", occasion: "Nikah", category: "Islamic", tagline: "A marble mehrab hung with jasmine", top: 22, bottom: 86, w: 50, color: "#7A6A3A", music: NK },
  { slug: "st-chhuaray-tray", file: "sn-5", name: "Chhuaray Tray", kind: "wedding", occasion: "Nikah", category: "Islamic", tagline: "A brass tray of dates and mishri", top: 7, bottom: 62, color: "#8A3A2A", music: NK },
  // Walima
  { slug: "st-swan-garden", file: "sw-1", name: "Swan Garden", kind: "wedding", occasion: "Walima", category: "Floral", tagline: "A gilded rococo frame, roses and swans", top: 15, bottom: 62, w: 52, color: "#9A6A4A", music: WL },
  { slug: "st-long-table", file: "sw-2", name: "Long Table", kind: "wedding", occasion: "Walima", category: "Vintage", tagline: "A candlelit dinner table under fairy lights", top: 7, bottom: 50, dk: true, color: "#F2D79A", music: WL },
  { slug: "st-chandelier-hall", file: "sw-3", name: "Chandelier Hall", kind: "wedding", occasion: "Walima", category: "Minimal", tagline: "A crystal chandelier in an ivory hall", top: 44, bottom: 90, color: "#8C6A2E", music: WL },
  { slug: "st-blue-pottery", file: "sw-4", name: "Blue Pottery", kind: "wedding", occasion: "Walima", category: "Floral", tagline: "A Multani blue pottery border", top: 13, bottom: 87, w: 60, color: "#24548A", music: WL },
  { slug: "st-pearls-satin", file: "sw-5", name: "Pearls & Satin", kind: "wedding", occasion: "Walima", category: "Minimal", tagline: "Pearl strands draped on ivory satin", top: 16, bottom: 86, w: 66, color: "#8C6A2E", music: WL },
];

const desc = (s: S) => `A still card: ${s.tagline.charAt(0).toLowerCase()}${s.tagline.slice(1)}. Your wording is written inside the painting, ready to share as a picture and a link.`;

export const staticTemplates2: ArtSeed[] = LIST.map(s => {
  const art: ArtSpec = { variant: "full", image: `/designs/st-new/${s.file}.webp`, top: s.top, bottom: s.bottom, w: s.w ?? 74, x: s.x, dark: s.dk, nameColor: s.color, still: true };
  return { slug: s.slug, name: s.name, occasion: s.occasion, kind: s.kind, category: s.category, featured: true, tagline: s.tagline, description: desc(s),
    palette: s.dk ? dark("#1E1E24", "#2A2A32") : light("#F6F0E6"), music: s.music, art };
});
export const STATIC2_SLUGS = staticTemplates2.map(t => t.slug);
