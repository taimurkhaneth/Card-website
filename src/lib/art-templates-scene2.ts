import type { ArtSeed } from "./art-templates";
import { dark, light } from "./art-templates";
import type { Kind, SceneProp, SceneSpec } from "./types";

/* The 24 layered animated cards of December 2026: 8 weddings, 8 birthdays, 8 Aqiqah.
   Pictures live in /designs/<slug>/; the poster /designs/<slug>.webp is used for thumbnails. */

const at = (slug: string) => (f: string) => `/designs/${slug}/${f}.webp`;
const P = (src: string, x: number, y: number, w: number, anim: SceneProp["anim"] = "fade", more: Partial<SceneProp> = {}): SceneProp => ({ src, x, y, w, anim, ...more });

const seed = (slug: string, name: string, kind: Kind, occasion: string, category: string, tagline: string, description: string,
  palette: ArtSeed["palette"], music: string, scene: SceneSpec): ArtSeed =>
  ({ slug, name, occasion, kind, category, featured: true, tagline, description, palette, music,
     art: { variant: "full", image: `/designs/${slug}.webp`, top: 10, bottom: 46, scene } });

const FAMILY = {
  title: "Awaiting your presence", urdu: "منتظرِ دیدار",
  names: ["Mr. & Mrs. Tariq Mahmood", "Mr. & Mrs. Javed Iqbal", "Dada Abu & Dadi Ammi", "Nana Abu & Nani Ammi", "Chacha Imran & Chachi Saima", "Khala Nadia & Khalu Asif", "and all the family"],
};
const couple = (groom: string, bride: string) => ({ groom, bride, groomFamily: "Son of Mr. & Mrs. Tariq Mahmood", brideFamily: "Daughter of Mr. & Mrs. Javed Iqbal" });
const ev = (name: string, days: number, time: string, venue: string, address: string, dress?: string, note?: string) => ({ name, days, time, venue, address, dress, note });
const party = (venue: string, address: string, days = 21, time = "16:00", dress?: string) => [ev("Birthday party", days, time, venue, address, dress)];
const aqiqah = (venue: string, address: string, days = 14, time = "13:00") => [ev("Aqiqah", days, time, venue, address, undefined, "Lunch will be served after the dua")];
const kid = (name: string, age: string) => ({ name, age, intro: "You are invited to celebrate", message: "Come for cake, games and a lot of fun. We can't wait to see you!" });
const baby = (title: string) => ({ title, intro: "With gratitude to Allah, we invite you to the", message: "Please join us for the Aqiqah of our little one, and keep them in your duas.", closing: "With love and duas" });

/* ------------------------------------------------------------------ weddings */
const w1 = at("dholki-dhamaal"), w2 = at("mehndi-paper-garden"), w3 = at("ghoray-ki-sawari"), w4 = at("shaam-e-walima"),
  w5 = at("noor-un-ala-noor"), w6 = at("sehan-e-masjid"), w7 = at("qubool-hai"), w8 = at("andalus-garden");

const weddings: ArtSeed[] = [
  seed("dholki-dhamaal", "Dholki Dhamaal", "wedding", "Dholki", "Festive", "Truck-art colours and a dholak that keeps the beat",
    "A painted courtyard ready for the dholki. The dholak bounces to the beat, tassels swing, and the words sit inside a truck-art frame.",
    light("#F6E6C8", "#3A2418"), "/music/card-chaudhary.mp3", {
      opening: "lift", closed: w1("court"), hint: "Tap to start the dholki", nameColor: "#B0275F", couple: couple("Bilal", "Hiba"), family: FAMILY,
      events: [ev("Dholki", 30, "20:00", "The Hiba Residence", "Model Town, Lahore", "Bright and easy, any colour")],
      pages: [
        { role: "cover", bg: w1("court"), text: [11, 47], w: 64, props: [P(w1("frame"), 50, 29.5, 92, "draw"), P(w1("tassels"), 8, 14, 11, "sway"), P(w1("tassels"), 92, 14, 11, "sway", { delay: .6 }), P(w1("dholak"), 50, 79, 40, "bounce", { delay: 1.2 })] },
        { role: "event", bg: w1("women"), text: [6, 44], w: 80, props: [P(w1("tassels"), 8, 13, 10, "sway"), P(w1("tassels"), 92, 13, 10, "sway", { delay: .5 })] },
        { role: "family", bg: w1("court"), text: [10, 49], w: 64, props: [P(w1("frame"), 50, 29.5, 92, "fade")] },
        { role: "end", bg: w1("court"), text: [10, 49], w: 64, fx: ["petals"], props: [P(w1("frame"), 50, 29.5, 92, "fade"), P(w1("dholak"), 50, 79, 40, "bounce")] },
      ],
    }),
  seed("mehndi-paper-garden", "Mehndi Paper Garden", "wedding", "Mehndi", "Festive", "A paper-cut garden that opens in layers",
    "A dusky paper sky. Trees, lanterns and marigolds rise up in layers, a flower swing sways and two paper parrots fly in.",
    light("#F7DCCB", "#4A2A24"), "/music/mehndi-hai-rachnewali.mp3", {
      opening: "lift", closed: w2("sky"), hint: "Tap to open the garden", nameColor: "#2F6B3A", couple: couple("Saad", "Maham"), family: FAMILY,
      events: [ev("Mehndi", 32, "19:30", "The Garden Lawn", "F-7/3, Islamabad", "Green, pink and marigold")],
      pages: [
        { role: "cover", bg: w2("sky"), text: [8, 44], w: 80, props: [P(w2("trees"), 50, 78, 104, "rise", { z: 3 }), P(w2("marigolds"), 50, 92, 104, "rise", { delay: .5, z: 5 }), P(w2("swing"), 82, 34, 26, "swing", { delay: 1.2 }), P(w2("parrots"), 20, 56, 30, "flyin", { delay: 1.8 })] },
        { role: "event", bg: w2("sky"), text: [8, 48], w: 80, props: [P(w2("trees"), 50, 80, 104, "fade", { z: 3 }), P(w2("marigolds"), 50, 93, 104, "fade", { z: 5 }), P(w2("parrots"), 82, 62, 28, "float")] },
        { role: "family", bg: w2("sky"), text: [8, 48], w: 80, props: [P(w2("trees"), 50, 80, 104, "fade", { z: 3 }), P(w2("marigolds"), 50, 93, 104, "fade", { z: 5 })] },
        { role: "end", bg: w2("sky"), text: [8, 44], w: 80, fx: ["petals"], props: [P(w2("trees"), 50, 78, 104, "fade", { z: 3 }), P(w2("marigolds"), 50, 92, 104, "fade", { z: 5 }), P(w2("swing"), 82, 34, 26, "swing")] },
      ],
    }),
  seed("ghoray-ki-sawari", "Ghoray ki Sawari", "wedding", "Baraat", "Mughal", "The groom rides in to the palace gate",
    "A Mughal miniature palace at dusk. The groom rides in on a white horse while the baraat walks past to the beat, and the palace lights up for the night.",
    light("#F3E4CC", "#3A2A1E"), "/music/card-kudmayi.mp3", {
      opening: "lift", closed: w3("gate"), hint: "Tap to bring the baraat", nameColor: "#8A2E2A", couple: couple("Usman", "Rabia"), family: FAMILY,
      events: [ev("Baraat", 46, "19:30", "The Royal Palm Marquee", "Canal Road, Lahore", "Formal traditional")],
      pages: [
        { role: "cover", bg: w3("gate"), text: [6, 40], w: 82, props: [P(w3("horse"), 40, 74, 44, "walk", { delay: .4, z: 5 }), P(w3("procession"), 50, 92, 120, "waddle", { dur: 26, z: 6 })] },
        { role: "event", bg: w3("night"), text: [6, 42], w: 84, dark: true, fx: ["gold"] },
        { role: "family", bg: w3("night"), text: [6, 46], w: 84, dark: true, fx: ["gold"] },
        { role: "end", bg: w3("night"), text: [6, 40], w: 84, dark: true, fx: ["gold"], props: [P(w3("procession"), 50, 93, 120, "waddle", { dur: 26 })] },
      ],
    }),
  seed("shaam-e-walima", "Shaam-e-Walima", "wedding", "Walima", "Vintage", "A stack of vintage postcards for the walima dinner",
    "A garden dinner at dusk. Then a postcard flips over with the details, a rose stamp lands and the postmark comes down.",
    light("#F2E7D6", "#3E3428"), "/music/o-rangrez.mp3", {
      opening: "lift", closed: w4("dinner"), hint: "Tap to open the postcard", nameColor: "#7C4A3A", couple: couple("Hamza", "Areeba"), family: FAMILY,
      events: [ev("Walima", 48, "20:30", "Pearl Continental, Crystal Hall", "Shahrah-e-Quaid-e-Azam, Lahore", "Formal evening wear")],
      pages: [
        { role: "cover", bg: w4("dinner"), text: [7, 42], w: 84, fx: ["birds"] },
        { role: "event", bg: w4("dinner"), text: [15, 45], w: 70, props: [P(w4("postcard"), 50, 30, 96, "flip", { z: 3 }), P(w4("stamp"), 82, 20, 15, "stamp", { delay: 1.3, z: 6 }), P(w4("postmark"), 66, 22, 24, "stamp", { delay: 1.8, z: 6 })] },
        { role: "family", bg: w4("dinner"), text: [15, 45], w: 70, props: [P(w4("postcard"), 50, 30, 96, "flip", { z: 3 })] },
        { role: "end", bg: w4("couple"), text: [6, 40], w: 84, fx: ["petals"] },
      ],
    }),
  seed("noor-un-ala-noor", "Noor-un-Ala-Noor", "wedding", "Nikah", "Islamic", "Gold geometry on emerald, without music",
    "A gold eight-point star frame draws itself on emerald while a lamp glows above. Bismillah, a verse and the nikah details, with no pictures of people.",
    dark("#0F3326", "#15402F"), "", {
      opening: "lift", closed: w5("emerald"), hint: "Tap to begin", nameColor: "#E7C877", couple: couple("Ibrahim", "Maryam"), family: FAMILY,
      events: [ev("Nikah", 40, "17:00", "Faisal Masjid", "Shah Faisal Avenue, Islamabad", "White and soft pastels", "Followed by dinner")],
      pages: [
        { role: "cover", bg: w5("emerald"), text: [27, 73], w: 70, dark: true, props: [P(w5("frame"), 50, 50, 100, "draw", { z: 2 }), P(w5("lamp"), 50, 9, 14, "sway", { delay: 1.4 })] },
        { role: "verse", bg: w5("emerald"), text: [26, 74], w: 72, dark: true, props: [P(w5("frame"), 50, 50, 100, "fade", { z: 2 })] },
        { role: "event", bg: w5("emerald"), text: [26, 74], w: 72, dark: true, props: [P(w5("frame"), 50, 50, 100, "fade", { z: 2 })] },
        { role: "family", bg: w5("emerald"), text: [26, 74], w: 72, dark: true, props: [P(w5("frame"), 50, 50, 100, "fade", { z: 2 })] },
        { role: "end", bg: w5("emerald"), text: [27, 73], w: 70, dark: true, fx: ["gold"], props: [P(w5("frame"), 50, 50, 100, "fade", { z: 2 }), P(w5("lamp"), 50, 9, 14, "sway")] },
      ],
    }),
  seed("sehan-e-masjid", "Sehan-e-Masjid", "wedding", "Nikah", "Islamic", "A mosque courtyard at Fajr, without music",
    "A white marble courtyard at dawn with pigeons taking off. A verse and dua on jasmine paper, the nikah details, and the courtyard at night.",
    light("#EEF0EC", "#33352F"), "", {
      opening: "lift", closed: w6("dawn"), hint: "Tap to begin", nameColor: "#8C6A2E", couple: couple("Abdullah", "Fatima"), family: FAMILY,
      events: [ev("Nikah", 36, "16:30", "Masjid-e-Noor", "Model Town, Lahore", "White, ivory and soft pastels", "Followed by dinner")],
      pages: [
        { role: "cover", bg: w6("dawn"), text: [7, 42], w: 84, props: [P(w6("pigeons"), 50, 24, 40, "fly", { delay: 1, dur: 16 })] },
        { role: "verse", bg: w6("paper"), text: [15, 85], w: 68 },
        { role: "event", bg: w6("paper"), text: [15, 85], w: 68 },
        { role: "family", bg: w6("paper"), text: [15, 85], w: 68 },
        { role: "end", bg: w6("night"), text: [7, 42], w: 84, dark: true, fx: ["stars"] },
      ],
    }),
  seed("qubool-hai", "Qubool Hai", "wedding", "Nikah", "Islamic", "A velvet nikah folder that opens in gold",
    "A maroon velvet nikah folder opens and a gold pen writes the names. Bismillah, the verse and the nikah details on velvet, with no pictures of people.",
    dark("#3A0C14", "#4A121C"), "", {
      opening: "shutters", closed: w7("closed"), open: w7("open"), at: [66, 52], hint: "Tap to open the nikah folder", nameColor: "#E9C77B", couple: couple("Ahmed", "Zainab"), family: FAMILY,
      events: [ev("Nikah", 42, "17:00", "The Iqbal Residence", "DHA Phase 2, Islamabad", "Ivory and gold")],
      pages: [
        { role: "cover", bg: w7("velvet"), text: [12, 58], w: 80, dark: true, fx: ["gold"], props: [P(w7("pen"), 70, 70, 48, "write", { delay: 1 })] },
        { role: "verse", bg: w7("velvet"), text: [10, 72], w: 82, dark: true },
        { role: "event", bg: w7("velvet"), text: [10, 76], w: 82, dark: true, props: [P(w7("pen"), 76, 86, 40, "fade")] },
        { role: "family", bg: w7("velvet"), text: [10, 76], w: 82, dark: true },
        { role: "end", bg: w7("velvet"), text: [14, 60], w: 80, dark: true, fx: ["gold"] },
      ],
    }),
  seed("andalus-garden", "Andalus Garden", "wedding", "Nikah", "Islamic", "Blue-and-white tiles and orange blossom",
    "An Andalusian courtyard with a long fountain. Orange blossom sways, petals drift and the words sit inside a blue-and-white tile arch.",
    light("#EEF3F6", "#263A4E"), "", {
      opening: "lift", closed: w8("court"), hint: "Tap to begin", nameColor: "#24548A", couple: couple("Yusuf", "Amna"), family: FAMILY,
      events: [ev("Nikah", 38, "17:30", "The Courtyard, Lahore Garden", "Gulberg III, Lahore", "White and blue welcome"), ev("Walima", 40, "20:00", "Serena Hotel", "Islamabad", "Formal")],
      pages: [
        { role: "cover", bg: w8("court"), text: [14, 50], w: 58, fx: ["petals"], props: [P(w8("frame"), 50, 31, 84, "bloom", { z: 2 }), P(w8("blossom"), 13, 10, 36, "sway", { delay: 1, z: 6 })] },
        { role: "verse", bg: w8("court"), text: [13, 52], w: 60, props: [P(w8("frame"), 50, 31, 84, "fade", { z: 2 })] },
        { role: "event", match: ["walima"], bg: w8("night"), text: [9, 40], w: 78, dark: true, fx: ["stars"] },
        { role: "event", bg: w8("court"), text: [13, 52], w: 60, props: [P(w8("frame"), 50, 31, 84, "fade", { z: 2 }), P(w8("blossom"), 87, 10, 32, "sway", { flip: true, z: 6 })] },
        { role: "family", bg: w8("court"), text: [13, 52], w: 60, props: [P(w8("frame"), 50, 31, 84, "fade", { z: 2 })] },
        { role: "end", bg: w8("night"), text: [9, 38], w: 78, dark: true, fx: ["gold"] },
      ],
    }),
];

/* ------------------------------------------------------------------ birthdays */
const b1 = at("silly-goose"), b2 = at("fairy-mushroom-village"), b3 = at("cake-wish"), b4 = at("butterfly-meadow"),
  b5 = at("little-astronaut"), b6 = at("ahoy-little-sailor"), b7 = at("toy-train-express"), b8 = at("little-cricket-star");

const birthdays: ArtSeed[] = [
  seed("silly-goose", "Silly Goose on the Loose", "birthday", "Birthday", "Kids", "Geese in bows waddling across a gingham picnic",
    "A daisy wreath blooms, geese in pink and blue bows waddle across the meadow and the age pops up on a gingham picnic. For girls or boys.",
    light("#FBF3E6", "#4A3A32"), "/music/birthday-joy.mp3", {
      opening: "lift", closed: b1("meadow"), hint: "Tap to let the geese out", nameColor: "#D0667A", child: kid("Hania", "1"),
      events: party("The Picnic Lawn", "F-9 Park, Islamabad"),
      pages: [
        { role: "cover", bg: b1("meadow"), text: [8, 46], fx: ["glitter", "hearts"], w: 56, props: [P(b1("wreath"), 50, 27, 84, "bloom", { z: 2 }), P(b1("goose-pink"), 30, 70, 26, "waddle", { delay: .6 }), P(b1("goose-blue"), 30, 74, 26, "waddle", { delay: 4.5 })] },
        { role: "event", bg: b1("meadow"), text: [7, 50], fx: ["glitter", "hearts"], w: 82, props: [P(b1("goose-pink"), 30, 72, 24, "waddle"), P(b1("goose-blue"), 30, 76, 24, "waddle", { delay: 3.5 })] },
        { role: "end", bg: b1("meadow"), text: [8, 46], fx: ["glitter", "hearts"], w: 56, props: [P(b1("wreath"), 50, 27, 84, "fade", { z: 2 }), P(b1("goose-pink"), 30, 72, 26, "waddle")] },
      ],
    }),
  seed("fairy-mushroom-village", "Fairy Mushroom Village", "birthday", "Birthday", "Kids", "A flower wreath, fairies and mushroom cottages",
    "A wildflower wreath draws itself, a little fairy flutters around the name, and a fairy on a flower swing waits by the mushroom cottages.",
    light("#FBF3EC", "#4E3A48"), "/music/pooh-garden.mp3", {
      opening: "lift", closed: b2("village"), hint: "Tap to wake the fairies", nameColor: "#B45C8C", child: kid("Eshal", "4"),
      events: party("Fairy Garden Café", "Gulberg III, Lahore"),
      pages: [
        { role: "cover", bg: b2("village"), text: [8, 46], fx: ["glitter"], w: 56, props: [P(b2("wreath"), 50, 27, 86, "draw", { z: 2 }), P(b2("fairy"), 50, 40, 20, "flutter", { delay: 1.5, z: 6 })] },
        { role: "event", bg: b2("village"), text: [6, 50], fx: ["glitter"], w: 64, x: 42, props: [P(b2("swing"), 84, 22, 26, "swing", { delay: .6 })] },
        { role: "end", bg: b2("village"), text: [8, 46], fx: ["glitter"], w: 56, props: [P(b2("wreath"), 50, 27, 86, "fade", { z: 2 }), P(b2("fairy"), 50, 40, 20, "flutter", { z: 6 })] },
      ],
    }),
  seed("cake-wish", "Cake Wish", "birthday", "Birthday", "Kids", "A cosy gingham party with cake, kitten and balloons",
    "A little girl at her birthday cake with a smiling kitten. Balloons bob, a pinned note flutters in with the details. Soft, cute and hand-painted.",
    light("#FBF1EA", "#4A3434"), "/music/happy-birthday-fun.mp3", {
      opening: "lift", closed: b3("cake"), hint: "Tap to make a wish", nameColor: "#D06A78", child: kid("Mahnoor", "6"),
      events: party("The Garden Café", "DHA Phase 6, Lahore"),
      pages: [
        { role: "cover", bg: b3("cake"), text: [6, 52], fx: ["confetti"], w: 64, x: 54, props: [P(b3("balloons"), 13, 30, 26, "float", { delay: .8 })] },
        { role: "event", bg: b3("cake"), text: [9, 50], fx: ["confetti"], w: 64, x: 54, props: [P(b3("note"), 54, 29, 88, "flip", { z: 3 }), P(b3("balloons"), 12, 30, 24, "float")] },
        { role: "end", bg: b3("cake"), text: [6, 50], w: 64, x: 54, fx: ["petals", "confetti"], props: [P(b3("balloons"), 13, 30, 26, "float")] },
      ],
    }),
  seed("butterfly-meadow", "Butterfly Meadow", "birthday", "Birthday", "Kids", "Butterflies fluttering over a pastel garden",
    "A soft watercolour garden inside a rose border. Pink, blue and yellow butterflies flutter across the card and around the name.",
    light("#FBF6F1", "#4A3A44"), "/music/kids-play.mp3", {
      opening: "lift", closed: b4("garden"), hint: "Tap to set the butterflies free", nameColor: "#C0607E", child: kid("Zainab", "3"),
      events: party("The Rose Garden", "Jinnah Park, Rawalpindi"),
      pages: [
        { role: "cover", bg: b4("garden"), text: [10, 48], fx: ["glitter"], w: 62, props: [P(b4("fly1"), 60, 22, 14, "flutter", { delay: .5, z: 6 }), P(b4("fly2"), 40, 40, 12, "flutter", { delay: 3, z: 6 }), P(b4("fly3"), 70, 52, 13, "flutter", { delay: 6, z: 6 })] },
        { role: "event", bg: b4("garden"), text: [10, 50], fx: ["glitter"], w: 66, props: [P(b4("fly1"), 30, 30, 13, "flutter", { delay: 1, z: 6 }), P(b4("fly3"), 70, 44, 12, "flutter", { delay: 4, z: 6 })] },
        { role: "end", bg: b4("garden"), text: [10, 48], fx: ["glitter"], w: 62, props: [P(b4("fly2"), 50, 30, 14, "flutter", { z: 6 }), P(b4("fly1"), 60, 50, 12, "flutter", { delay: 3, z: 6 })] },
      ],
    }),
  seed("little-astronaut", "Little Astronaut", "birthday", "Birthday", "Kids", "A cartoon astronaut on star balloons",
    "A little astronaut floats in on star balloons, a rocket launches past, and the moon smiles over the mission details.",
    light("#EEEAF5", "#2E3350"), "/music/inside-out-lagoon.mp3", {
      opening: "lift", closed: b5("space"), hint: "Tap for lift-off", nameColor: "#3B4F9A", child: kid("Ayaan", "5"),
      events: party("Mission Control (Play Zone)", "Centaurus Mall, Islamabad", 20, "17:00"),
      pages: [
        { role: "cover", bg: b5("space"), text: [7, 46], fx: ["glitter"], w: 70, x: 44, props: [P(b5("moon"), 84, 10, 20, "spin"), P(b5("astronaut"), 72, 64, 40, "rise", { delay: .6 }), P(b5("rocket"), 16, 80, 14, "launch", { delay: 2 })] },
        { role: "event", bg: b5("space"), text: [7, 50], fx: ["glitter"], w: 82, props: [P(b5("rocket"), 86, 80, 14, "launch"), P(b5("moon"), 14, 86, 22, "spin")] },
        { role: "end", bg: b5("space"), text: [7, 46], fx: ["glitter"], w: 70, x: 44, props: [P(b5("astronaut"), 72, 64, 40, "float"), P(b5("moon"), 84, 10, 20, "spin")] },
      ],
    }),
  seed("ahoy-little-sailor", "Ahoy Little Sailor", "birthday", "Birthday", "Kids", "A lighthouse, a whale and a little sailboat",
    "Blue bunting sways over a watercolour sea. A smiling whale swims past, a little sailboat bobs and the lighthouse watches over the party.",
    light("#EFF5F8", "#24405A"), "/music/married-life-ball.mp3", {
      opening: "lift", closed: b6("sea"), hint: "Tap to set sail", nameColor: "#2D5F8A", child: kid("Rayan", "2"),
      events: party("Harbour View Hall", "Port Grand, Karachi"),
      pages: [
        { role: "cover", bg: b6("sea"), text: [10, 52], fx: ["bubbles"], w: 70, x: 54, props: [P(b6("bunting"), 50, 4, 104, "sway"), P(b6("boat"), 74, 72, 22, "float", { delay: .8 }), P(b6("whale"), 50, 86, 34, "swim", { delay: 1.2 })] },
        { role: "event", bg: b6("sea"), text: [10, 54], fx: ["bubbles"], w: 74, x: 54, props: [P(b6("bunting"), 50, 4, 104, "sway"), P(b6("whale"), 50, 86, 30, "swim")] },
        { role: "end", bg: b6("sea"), text: [10, 52], fx: ["bubbles"], w: 70, x: 54, props: [P(b6("bunting"), 50, 4, 104, "sway"), P(b6("boat"), 74, 72, 22, "float")] },
      ],
    }),
  seed("toy-train-express", "Toy Train Express", "birthday", "Birthday", "Kids", "A clay toy train chugging into the party",
    "A clay toy train chugs in over the hills, pulling a carriage, and the station sign pops up for the birthday.",
    light("#EEF4F6", "#2E3A2E"), "/music/happy-birthday-school.mp3", {
      opening: "lift", closed: b7("hills"), hint: "Tap to start the train", nameColor: "#C0402E", child: kid("Musa", "3"),
      events: party("Little Station Play Café", "Bahria Town, Rawalpindi"),
      pages: [
        { role: "cover", bg: b7("hills"), text: [6, 46], fx: ["confetti"], w: 82, props: [P(b7("engine"), 56, 78, 30, "roll", { delay: .4, z: 5 }), P(b7("carriage"), 30, 80, 24, "roll", { delay: .4, z: 5 }), P(b7("tunnel"), 88, 82, 30, "fade", { z: 6 })] },
        { role: "event", bg: b7("hills"), text: [6, 48], fx: ["confetti"], w: 82, props: [P(b7("sign"), 76, 70, 28, "pop", { delay: .6 })] },
        { role: "end", bg: b7("hills"), text: [6, 46], fx: ["confetti"], w: 82, props: [P(b7("engine"), 56, 78, 30, "fade", { z: 5 }), P(b7("carriage"), 30, 80, 24, "fade", { z: 5 })] },
      ],
    }),
  seed("little-cricket-star", "Little Cricket Star", "birthday", "Birthday", "Kids", "A six over the stands for the birthday boy",
    "A sunny stadium. The little batter swings, the ball flies for a six, the scoreboard comes up and a gold trophy for the birthday star.",
    light("#EEF6EE", "#1F3A28"), "/music/happy-birthday-school.mp3", {
      opening: "lift", closed: b8("stadium"), hint: "Tap to start the match", nameColor: "#1F6B3A", child: kid("Abdullah", "7"),
      events: party("Cricket Club Ground", "Model Town, Lahore", 25, "15:30", "Your favourite team shirt"),
      pages: [
        { role: "cover", bg: b8("stadium"), text: [6, 46], fx: ["confetti"], w: 84, props: [P(b8("batter"), 50, 78, 22, "fade", { z: 5 }), P(b8("ball"), 56, 76, 6, "six", { delay: 1.2, z: 6 })] },
        { role: "event", bg: b8("stadium"), text: [6, 52], fx: ["confetti"], w: 84, props: [P(b8("scoreboard"), 50, 76, 40, "pop", { delay: .5 })] },
        { role: "end", bg: b8("stadium"), text: [6, 46], w: 84, fx: ["gold", "confetti"], props: [P(b8("trophy"), 50, 74, 30, "pop", { delay: .5 })] },
      ],
    }),
];

/* ------------------------------------------------------------------ Aqiqah */
const a1 = at("chand-tara-cradle"), a2 = at("name-in-gold"), a3 = at("little-lamb-meadow"), a4 = at("kashti-e-nuh"),
  a5 = at("garden-of-duas"), a6 = at("first-rehal"), a7 = at("balloon-blessings"), a8 = at("building-blocks");

const aqiqahs: ArtSeed[] = [
  seed("chand-tara-cradle", "Chand Tara Cradle", "event", "Aqiqah", "Aqiqah", "A paper moon cradle rocking under gold stars",
    "A navy paper sky. Gold stars hang on strings and a crescent-moon cradle rocks gently for the little one.",
    dark("#13233F", "#1A2E52"), "/music/pooh-garden.mp3", {
      opening: "lift", closed: a1("sky"), hint: "Tap to rock the cradle", nameColor: "#E9C77B", title: baby("Aqiqah of baby Aiza"),
      events: aqiqah("The Usman Residence", "Satellite Town, Rawalpindi"),
      pages: [
        { role: "cover", bg: a1("sky"), text: [14, 48], w: 80, dark: true, fx: ["stars"], props: [P(a1("stars"), 50, 6, 104, "sway"), P(a1("clouds"), 50, 92, 120, "drift", { delay: .3 }), P(a1("cradle"), 50, 72, 64, "rock", { delay: .6 })] },
        { role: "event", bg: a1("sky"), text: [14, 60], w: 82, dark: true, fx: ["stars"], props: [P(a1("stars"), 50, 6, 104, "sway"), P(a1("clouds"), 40, 86, 110, "drift")] },
        { role: "end", bg: a1("sky"), text: [14, 48], w: 80, dark: true, fx: ["gold"], props: [P(a1("clouds"), 50, 92, 120, "drift"), P(a1("cradle"), 50, 72, 64, "rock")] },
      ],
    }),
  seed("name-in-gold", "Name in Gold", "event", "Aqiqah", "Aqiqah", "The baby's name in gold, with a turning medallion",
    "A gold medallion turns slowly above the baby's name, written in gold on ivory paper with a floral border.",
    light("#F7F1E4", "#4A3E2A"), "/music/pooh-garden.mp3", {
      opening: "lift", closed: a2("paper"), hint: "Tap to begin", nameColor: "#A47A2C", title: baby("Aqiqah of baby Ibrahim"),
      events: aqiqah("The Raza Residence", "Gulshan-e-Iqbal, Karachi"),
      pages: [
        { role: "cover", bg: a2("paper"), text: [46, 86], fx: ["glitter"], w: 74, props: [P(a2("medallion"), 50, 26, 46, "spin")] },
        { role: "event", bg: a2("paper"), text: [12, 86], fx: ["glitter"], w: 74 },
        { role: "end", bg: a2("paper"), text: [46, 86], w: 74, fx: ["gold", "glitter"], props: [P(a2("medallion"), 50, 26, 46, "spin")] },
      ],
    }),
  seed("little-lamb-meadow", "Little Lamb Meadow", "event", "Aqiqah", "Aqiqah", "Clay lambs hopping across a green meadow",
    "A soft clay meadow. Little lambs hop across, a cloud drifts by and a wooden sign welcomes the guests.",
    light("#EEF5EA", "#2F3E2A"), "/music/kids-play.mp3", {
      opening: "lift", closed: a3("meadow"), hint: "Tap to say hello", nameColor: "#4E7A3E", title: baby("Aqiqah of baby Hadi"),
      events: aqiqah("The Green Lawn", "E-11, Islamabad"),
      pages: [
        { role: "cover", bg: a3("meadow"), text: [12, 46], fx: ["glitter"], w: 80, props: [P(a3("cloud"), 22, 10, 26, "drift"), P(a3("lamb"), 30, 76, 24, "hop", { delay: .6 }), P(a3("lamb"), 30, 80, 20, "hop", { delay: 5 })] },
        { role: "event", bg: a3("meadow"), text: [10, 50], fx: ["glitter"], w: 80, props: [P(a3("sign"), 80, 74, 26, "pop", { delay: .5 })] },
        { role: "end", bg: a3("meadow"), text: [12, 46], fx: ["glitter"], w: 80, props: [P(a3("cloud"), 22, 10, 26, "drift"), P(a3("lamb"), 30, 78, 24, "hop")] },
      ],
    }),
  seed("kashti-e-nuh", "Kashti-e-Nuh", "event", "Aqiqah", "Aqiqah", "A wooden ark sailing under a rainbow",
    "A gentle sea. A rainbow appears, the wooden ark sails in and pairs of animals peek out to welcome the baby.",
    light("#F1F2EE", "#2E3A48"), "/music/married-life-ball.mp3", {
      opening: "lift", closed: a4("sea"), hint: "Tap to set sail", nameColor: "#7A5232", title: baby("Aqiqah of baby Nuh"),
      events: aqiqah("Harbour View Hall", "Clifton, Karachi"),
      pages: [
        { role: "cover", bg: a4("sea"), text: [6, 38], fx: ["bubbles"], w: 84, props: [P(a4("rainbow"), 50, 50, 92, "bloom", { z: 2 }), P(a4("ark"), 50, 72, 70, "float", { delay: .8 })] },
        { role: "event", bg: a4("sea"), text: [6, 46], fx: ["bubbles"], w: 84, props: [P(a4("animals"), 50, 64, 80, "pop", { delay: .5 })] },
        { role: "end", bg: a4("sea"), text: [6, 38], fx: ["bubbles"], w: 84, props: [P(a4("rainbow"), 50, 50, 92, "fade", { z: 2 }), P(a4("ark"), 50, 72, 70, "float")] },
      ],
    }),
  seed("garden-of-duas", "Garden of Duas", "event", "Aqiqah", "Aqiqah", "A rose opening slowly in a soft garden",
    "A soft watercolour garden where a rose bud opens slowly into a full bloom while the words appear.",
    light("#F6F3EC", "#3E4A3A"), "/music/pooh-garden.mp3", {
      opening: "lift", closed: a5("garden"), hint: "Tap to begin", nameColor: "#B0566E", title: baby("Aqiqah of baby Hoorain"),
      events: aqiqah("The Rose Garden Lawn", "Jinnah Park, Rawalpindi"),
      pages: [
        { role: "cover", bg: a5("garden"), text: [8, 48], w: 82, props: [P(a5("rose1"), 50, 72, 34, "fade", { delay: .2 }), P(a5("rose2"), 50, 72, 40, "fade", { delay: 1.8 }), P(a5("rose3"), 50, 72, 48, "bloom", { delay: 3.4 })] },
        { role: "event", bg: a5("garden"), text: [8, 50], w: 82, props: [P(a5("rose3"), 82, 78, 30, "fade")] },
        { role: "end", bg: a5("garden"), text: [8, 48], w: 82, fx: ["petals"], props: [P(a5("rose3"), 50, 72, 48, "fade")] },
      ],
    }),
  seed("first-rehal", "First Rehal", "event", "Aqiqah", "Aqiqah", "Morning light on a carved rehal",
    "A carved wooden rehal by an arched window. The morning light grows warmer while Bismillah and the baby's name appear.",
    light("#F5EEE3", "#4A3E30"), "", {
      opening: "lift", closed: a6("rehal"), hint: "Tap to begin", nameColor: "#7A5A2E", title: baby("Aqiqah of baby Muhammad"),
      events: aqiqah("Masjid-e-Rehmat Hall", "Johar Town, Lahore"),
      pages: [
        { role: "cover", bg: a6("rehal"), frameLit: a6("rehal-lit"), text: [5, 40], w: 80 },
        { role: "event", bg: a6("paper"), text: [12, 88], w: 72 },
        { role: "end", bg: a6("rehal-lit"), text: [5, 40], w: 80, fx: ["gold"] },
      ],
    }),
  seed("balloon-blessings", "Balloon Blessings", "event", "Aqiqah", "Aqiqah", "A clay balloon rising over a toy town",
    "A tiny clay town below. A pastel balloon rises through the clouds carrying the baby's name tag, with little birds alongside.",
    light("#EEF3F7", "#2E3A48"), "/music/kids-play.mp3", {
      opening: "lift", closed: a7("town"), hint: "Tap to lift off", nameColor: "#C0607E", title: baby("Aqiqah of baby Alina"),
      events: aqiqah("The Family Home", "Hayatabad, Peshawar"),
      pages: [
        { role: "cover", bg: a7("town"), text: [6, 40], fx: ["glitter"], w: 84, props: [P(a7("clouds"), 50, 46, 110, "drift", { z: 2 }), P(a7("balloon"), 70, 56, 34, "rise", { delay: .4 }), P(a7("birds"), 50, 30, 26, "fly", { delay: 2, dur: 18 })] },
        { role: "event", bg: a7("town"), text: [6, 50], fx: ["glitter"], w: 84, props: [P(a7("clouds"), 50, 56, 110, "drift", { z: 2 })] },
        { role: "end", bg: a7("town"), text: [6, 40], fx: ["glitter"], w: 84, props: [P(a7("balloon"), 70, 58, 34, "float")] },
      ],
    }),
  seed("building-blocks", "Building Blocks", "event", "Aqiqah", "Aqiqah", "Clay blocks and a teddy in a pastel nursery",
    "A soft pastel nursery. Toy blocks drop into place and a teddy bear waits on the floor for the guests.",
    light("#F6F1EC", "#4A3E3A"), "/music/pooh-garden.mp3", {
      opening: "lift", closed: a8("nursery"), hint: "Tap to play", nameColor: "#6A7FB0", title: baby("Aqiqah of baby Zara"),
      events: aqiqah("The Nursery Café", "F-6, Islamabad"),
      pages: [
        { role: "cover", bg: a8("nursery"), text: [6, 42], fx: ["glitter"], w: 84, props: [P(a8("blocks"), 46, 69, 46, "drop", { delay: .5 }), P(a8("teddy"), 80, 82, 24, "pop", { delay: 1.3 })] },
        { role: "event", bg: a8("nursery"), text: [6, 50], fx: ["glitter"], w: 84 },
        { role: "end", bg: a8("nursery"), text: [6, 42], fx: ["glitter"], w: 84, props: [P(a8("blocks"), 46, 69, 46, "fade"), P(a8("teddy"), 80, 82, 24, "fade")] },
      ],
    }),
];

export const sceneTemplates2: ArtSeed[] = [...weddings, ...birthdays, ...aqiqahs];
export const SCENE2_SLUGS = sceneTemplates2.map(t => t.slug);
export const SCENE2_PRICE = (t: ArtSeed) => (t.kind === "birthday" ? 5000 : t.occasion === "Aqiqah" ? 4500 : 4000);
