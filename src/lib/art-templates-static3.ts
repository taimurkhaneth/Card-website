import type { ArtSeed } from "./art-templates";
import { dark, light } from "./art-templates";
import type { ArtSpec, Kind } from "./types";

/* Handmade still cards of December 2026: clay, crochet, felt, knitting, quilling, cross-stitch, paper and sugar art.
   Pictures in /designs/st-hand/<code>.webp. Each wording box (top, bottom, width, centre) sits inside the plain part of
   the picture, so the words never run onto the artwork. */

type S = { slug: string; file: string; name: string; kind: Kind; occasion: string; tagline: string;
  top: number; bottom: number; w?: number; x?: number; dk?: boolean; color: string; music: string; plate?: "soft" | "card" };

const BD = "/music/birthday-joy.mp3", AQ = "/music/pooh-garden.mp3", MH = "/music/mehndi-hai-rachnewali.mp3", BR = "/music/card-kudmayi.mp3",
  NK = "", WL = "/music/o-rangrez.mp3", MG = "/music/card-din-shagna-da.mp3";

const W = (file: string, slug: string, name: string, occasion: string, tagline: string, top: number, bottom: number, color: string, music: string, o: Partial<S> = {}): S =>
  ({ slug, file, name, kind: "wedding", occasion, tagline, top, bottom, color, music, ...o });
const B = (file: string, slug: string, name: string, tagline: string, top: number, bottom: number, color: string, o: Partial<S> = {}): S =>
  ({ slug, file, name, kind: "birthday", occasion: "Birthday", tagline, top, bottom, color, music: BD, ...o });
const A = (file: string, slug: string, name: string, tagline: string, top: number, bottom: number, color: string, o: Partial<S> = {}): S =>
  ({ slug, file, name, kind: "event", occasion: "Aqiqah", tagline, top, bottom, color, music: AQ, ...o });

const LIST: S[] = [
  // Wedding
  W("sw01", "hm-ring-box", "Ring Box", "Mangni", "A clay ring box with gold rings and little roses", 7, 52, "#B0586A", MG),
  W("sw02", "hm-mithai-dabba", "Mithai ka Dabba", "Mangni", "A crochet box of laddoos and barfi with a satin bow", 7, 47, "#9A6A3A", MG),
  W("sw03", "hm-ubtan-katori", "Ubtan ki Katori", "Mayun", "A clay bowl of ubtan with marigolds on a mayun stool", 7, 49, "#A8641E", MH),
  W("sw04", "hm-peela-dupatta", "Peela Dupatta", "Mayun", "A knitted yellow dupatta on a swing of marigolds", 7, 43, "#9A5A12", MH),
  W("sw05", "hm-dholak-raat", "Dholak Raat", "Dholki", "A crochet dholak with ribbons, spoons and bangles", 7, 42, "#8A2E2A", MH),
  W("sw06", "hm-choorian", "Choorian", "Dholki", "A quilled dholak and stacks of glass bangles", 7, 50, "#A3262A", MH),
  W("sw07", "hm-mehndi-cone", "Mehndi Cone", "Mehndi", "Felt mehndi cones and a pair of hennaed felt hands", 7, 40, "#3E5E2E", MH),
  W("sw08", "hm-gota-jhoola", "Gota Jhoola", "Mehndi", "A gota-patti swing with marigold strings on emerald silk", 13, 42, "#F2D27A", MH, { w: 62, dk: true }),
  W("sw09", "hm-shisha-mehfil", "Shisha Mehfil", "Mehndi", "An embroidered mehndi canopy with cushions and diyas", 13, 52, "#8A3A2A", MH, { w: 62 }),
  W("sw10", "hm-chunri-rang", "Chunri Rang", "Mehndi", "A paper-cut chunri border in pink, orange and green", 15, 85, "#C2385E", MH, { w: 52 }),
  W("sw11", "hm-chand-masjid", "Chand Masjid", "Nikah", "A cross-stitch masjid and crescent in a wooden hoop", 7, 38, "#6A5A3A", NK),
  W("sw12", "hm-qalam-nikahnama", "Qalam aur Nikahnama", "Nikah", "A quilled gold pen on a nikah register with roses", 7, 50, "#8C6A2E", NK),
  W("sw13", "hm-phoolon-ka-stage", "Phoolon ka Stage", "Nikah", "A tiny clay nikah stage under a white floral arch", 7, 42, "#8A6A5A", NK),
  W("sw14", "hm-safed-kabootar", "Safed Kabootar", "Nikah", "Two origami doves and paper lanterns on soft blue", 23, 66, "#3E5E7A", NK, { w: 60 }),
  W("sw15", "hm-ghori-sehra", "Ghori aur Sehra", "Baraat", "A knitted white horse with a red saddle and sehra", 7, 40, "#F2D79A", BR, { dk: true }),
  W("sw16", "hm-doli-chali", "Doli Chali", "Baraat", "A clay doli carried by four little figures", 7, 50, "#A3262A", BR),
  W("sw17", "hm-shaadi-gaari", "Shaadi ki Gaari", "Baraat", "A felted vintage wedding car covered in roses", 7, 50, "#9A4A5A", BR),
  W("sw18", "hm-neela-dastarkhwan", "Neela Dastarkhwan", "Walima", "Blue-and-white plates and a teapot on white cloth", 14, 60, "#24548A", WL, { w: 64 }),
  W("sw19", "hm-shaadi-cake", "Shaadi ka Cake", "Walima", "A three-tier sugar-art cake with lace and roses", 10, 48, "#9A5A6A", WL, { w: 66 }),
  W("sw20", "hm-naya-ghar", "Naya Ghar", "Walima", "A felted little house with fairy lights on night blue", 10, 42, "#F2D79A", WL, { w: 64, dk: true }),
  // Birthday
  B("sb01", "hm-crochet-bunny", "Crochet Bunny", "A crochet bunny hugging a strawberry cake", 7, 44, "#C25A72"),
  B("sb02", "hm-quilled-butterflies", "Quilled Butterflies", "Quilled butterflies and flowers in pink and lilac", 8, 50, "#9A5AA8", { w: 62 }),
  B("sb03", "hm-strawberry-house", "Strawberry House", "A tiny clay strawberry house with mushrooms", 7, 52, "#C2453A"),
  B("sb04", "hm-kitten-hoop", "Kitten Hoop", "A cross-stitch kitten with balloons in a hoop", 7, 38, "#B0607A"),
  B("sb05", "hm-flower-hedgehog", "Flower Hedgehog", "A felted hedgehog in a flower crown with a cupcake", 7, 48, "#B0604A"),
  B("sb06", "hm-macaron-tower", "Macaron Tower", "A tower of pastel macarons with sugar flowers", 7, 46, "#C25A7A"),
  B("sb07", "hm-paper-cranes", "Paper Cranes", "Origami cranes and paper cherry blossoms", 7, 62, "#B0607A"),
  B("sb08", "hm-pompom-bouquet", "Pom-pom Bouquet", "Wool pom-pom flowers in a knitted vase", 7, 42, "#8A5AA0"),
  B("sb09", "hm-monster-truck", "Monster Truck", "A chunky clay monster truck on a little hill", 7, 50, "#2F64A8"),
  B("sb10", "hm-knitted-robot", "Knitted Robot", "A knitted robot holding a red balloon", 7, 40, "#3E5E7A"),
  B("sb11", "hm-football-day", "Football Day", "A felted football, trophy and cap on felt grass", 7, 50, "#3E7A3E"),
  B("sb12", "hm-toy-train", "Toy Train", "A wooden toy train carrying blocks and a tiny cake", 7, 64, "#B0402E"),
  B("sb13", "hm-sailboat-hoop", "Sailboat Hoop", "A cross-stitch sailboat in a wooden hoop", 7, 40, "#2F5A8A"),
  B("sb14", "hm-paper-jungle", "Paper Jungle", "A lion cub peeking out of a paper-cut jungle", 7, 58, "#3E7A3E"),
  B("sb15", "hm-little-dragon", "Little Dragon", "A green crochet dragon beside a birthday cake", 7, 50, "#2E6A5E"),
  // Aqiqah
  A("sa01", "hm-jhoola-bheri", "Jhoola mein Bheri", "A crochet lamb asleep in a woven basket", 7, 42, "#8A6A4A"),
  A("sa02", "hm-chand-takiya", "Chand Takiya", "A sleepy crochet moon pillow with little stars", 7, 46, "#4E6A8A"),
  A("sa03", "hm-naam-ki-hoop", "Naam ki Hoop", "A cross-stitch flower wreath in a wooden hoop", 7, 42, "#8A6A5A"),
  A("sa04", "hm-taaron-ka-mobile", "Taaron ka Mobile", "A felt mobile of moons, stars and clouds", 68, 95, "#7A5A9A"),
  A("sa05", "hm-badal-ka-bistar", "Badal ka Bistar", "A baby asleep on a soft cloud under gold stars", 7, 48, "#F2D79A", { dk: true }),
  A("sa06", "hm-phoolon-ka-frame", "Phoolon ka Frame", "A quilled oval frame of pink paper flowers", 30, 76, "#B0586A", { w: 42 }),
  A("sa07", "hm-kashti-aur-taare", "Kashti aur Taare", "Paper boats on paper waves under gold stars", 7, 60, "#3E6A8A"),
  A("sa08", "hm-malmal-chadar", "Malmal ki Chadar", "A folded muslin with an embroidered crescent", 7, 48, "#8A6A4A"),
  A("sa09", "hm-jhunjhuna", "Jhunjhuna", "Wooden blocks, a rattle and a little boat", 7, 52, "#4E7A8A"),
  A("sa10", "hm-tokri-khargosh", "Tokri mein Khargosh", "A felted bunny in a basket of flowers", 7, 52, "#B0607A"),
  A("sa11", "hm-tahneek", "Tahneek", "Dates and a honey pot under a crescent moon", 7, 60, "#8A5A2E"),
  A("sa12", "hm-gota-palna", "Gota Palna", "A woven cradle trimmed with gota and tassels", 7, 48, "#8A6A3A"),
  A("sa13", "hm-shisha-rajai", "Shisha Rajai", "A folded embroidered baby quilt with a satin bow", 7, 48, "#8A5A6A"),
  A("sa14", "hm-kaghaz-ki-masjid", "Kaghaz ki Masjid", "A paper-cut masjid skyline in soft gold", 7, 66, "#8A6A2E"),
  A("sa15", "hm-do-bheriyan", "Do Bheriyan", "Two crochet lambs with blue bows on a little hill", 7, 48, "#3E6A8A"),
];

/** Knitted, crochet, felt and linen grounds: the words get a frosted card. */
const CARD = new Set(["sw03", "sw04", "sw05", "sw07", "sw08", "sw09", "sw11", "sw15", "sw20", "sb04", "sb08", "sb10", "sb13", "sa01", "sa03", "sa15"]);

const desc = (s: S) => `A handmade still card: ${s.tagline.charAt(0).toLowerCase()}${s.tagline.slice(1)}. Your wording is written in the plain part of the picture, ready to share as a picture and a link.`;

export const staticTemplates3: ArtSeed[] = LIST.map(s => {
  const art: ArtSpec = { variant: "full", image: `/designs/st-hand/${s.file}.webp`, top: s.top, bottom: s.bottom, w: s.w ?? 74, x: s.x, dark: s.dk, nameColor: s.color, still: true, plate: s.plate ?? (CARD.has(s.file) ? "card" : "soft") };
  return { slug: s.slug, name: s.name, occasion: s.occasion, kind: s.kind, category: "Handmade", featured: true, tagline: s.tagline, description: desc(s),
    palette: s.dk ? dark("#1E1E24", "#2A2A32") : light("#F6F0E6"), music: s.music, art };
});
export const STATIC3_SLUGS = staticTemplates3.map(t => t.slug);
