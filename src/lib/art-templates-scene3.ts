import type { ArtSeed } from "./art-templates";
import { dark, light } from "./art-templates";
import type { Kind, SceneProp, SceneSpec } from "./types";

/* The 26 handmade animated cards of December 2026: 16 weddings, 5 birthdays, 5 Aqiqah, in knitting, clay, felt,
   quilling, origami, gota, cross-stitch, embroidery, wooden puppets and sugar art.
   Pictures live in /designs/<slug>/; the poster /designs/<slug>.webp is the cover picture. */

const at = (slug: string) => (f: string) => `/designs/${slug}/${f}.webp`;
const P = (src: string, x: number, y: number, w: number, anim: SceneProp["anim"] = "fade", more: Partial<SceneProp> = {}): SceneProp => ({ src, x, y, w, anim, ...more });

const seed = (slug: string, name: string, kind: Kind, occasion: string, category: string, tagline: string, description: string,
  palette: ArtSeed["palette"], music: string, scene: SceneSpec): ArtSeed =>
  ({ slug, name, occasion, kind, category, featured: true, tagline, description, palette, music,
     art: { variant: "full", image: `/designs/${slug}.webp`, top: 8, bottom: 40, scene } });

const FAMILY = {
  title: "Awaiting your presence", urdu: "منتظرِ دیدار",
  names: ["Mr. & Mrs. Tariq Mahmood", "Mr. & Mrs. Javed Iqbal", "Dada Abu & Dadi Ammi", "Nana Abu & Nani Ammi", "Chacha Imran & Chachi Saima", "Khala Nadia & Khalu Asif", "and all the family"],
};
const couple = (groom: string, bride: string) => ({ groom, bride, groomFamily: "Son of Mr. & Mrs. Tariq Mahmood", brideFamily: "Daughter of Mr. & Mrs. Javed Iqbal" });
const ev = (name: string, days: number, time: string, venue: string, address: string, dress?: string, note?: string) => ({ name, days, time, venue, address, dress, note });
const party = (venue: string, address: string, dress?: string) => [ev("Birthday party", 21, "16:00", venue, address, dress)];
const aqiqah = (venue: string, address: string) => [ev("Aqiqah", 14, "13:00", venue, address, undefined, "Lunch will be served after the dua")];
const kid = (name: string, age: string) => ({ name, age, intro: "You are invited to celebrate", message: "Come for cake, games and a lot of fun. We can't wait to see you!" });
const baby = (title: string) => ({ title, intro: "With gratitude to Allah, we invite you to the", message: "Please join us for the Aqiqah of our little one, and keep them in your duas.", closing: "With love and duas" });

/** A wedding card: the cover picture with its moving pieces, a plain page for the details and the family, and an ending. */
const wedding = (slug: string, name: string, occasion: string, tagline: string, description: string, music: string, color: string,
  groom: string, bride: string, event: ReturnType<typeof ev>, hint: string,
  cover: SceneProp[], detail: SceneProp[], o: { dk?: boolean; text?: [number, number]; fx?: string[]; bg?: string } = {}): ArtSeed => {
  const f = at(slug), bg = o.bg ?? "court";
  const fx = (o.fx ?? ["glitter"]) as NonNullable<SceneSpec["pages"][number]["fx"]>;
  return seed(slug, name, "wedding", occasion, "Handmade", tagline, description, o.dk ? dark("#1E1A24", "#2A2430") : light("#F7EFE4", "#3A2C24"), music, {
    opening: "lift", closed: f(bg), hint, nameColor: color, couple: couple(groom, bride), family: FAMILY, events: [event],
    pages: [
      { role: "cover", bg: f(bg), text: o.text ?? [6, 40], w: 80, dark: o.dk, props: cover },
      { role: "event", bg: f("plain"), text: [8, 76], w: 78, props: detail },
      { role: "family", bg: f("plain"), text: [8, 76], w: 78 },
      { role: "end", bg: f(bg), text: o.text ?? [6, 40], w: 80, dark: o.dk, fx, props: cover.map(p => ({ ...p, anim: "fade" as const, delay: 0 })) },
    ],
  });
};
/** Birthday and Aqiqah cards: cover, details, ending. */
const small = (slug: string, name: string, kind: Kind, occasion: string, category: string, tagline: string, description: string, music: string,
  color: string, who: Pick<SceneSpec, "child" | "title">, events: SceneSpec["events"], hint: string, cover: SceneProp[], detail: SceneProp[], bg: string,
  fx: string[], text: [number, number] = [6, 40]): ArtSeed => {
  const f = at(slug), F = fx as NonNullable<SceneSpec["pages"][number]["fx"]>;
  return seed(slug, name, kind, occasion, category, tagline, description, light("#F8F3EA", "#3A3430"), music, {
    opening: "lift", closed: f(bg), hint, nameColor: color, ...who, events,
    pages: [
      { role: "cover", bg: f(bg), text, w: 80, fx: F, props: cover },
      { role: "event", bg: f("plain"), text: [8, 76], w: 78, fx: F, props: detail },
      { role: "end", bg: f(bg), text, w: 80, fx: F, props: cover.map(p => ({ ...p, anim: "fade" as const, delay: 0 })) },
    ],
  });
};

const a = at;
const weddings: ArtSeed[] = [
  wedding("unn-ki-mehndi", "Unn ki Mehndi", "Mehndi", "A knitted mehndi courtyard with a swing for two",
    "A knitted mehndi courtyard. Knitted marigolds drop in, the swing rocks, and the couple's knitted dolls sit on it.",
    "/music/mehndi-hai-rachnewali.mp3", "#8A5A12", "Ali", "Mahnoor", ev("Mehndi", 30, "19:30", "The Garden Courtyard", "Gulberg, Lahore", "Yellow, green and marigold"), "Tap to open the mehndi",
    [P(a("unn-ki-mehndi")("marigolds"), 50, 47, 70, "drop", { delay: .3 }), P(a("unn-ki-mehndi")("swing"), 50, 72, 40, "swing", { delay: .8 }), P(a("unn-ki-mehndi")("dolls"), 50, 78, 30, "pop", { delay: 1.6, z: 5 })],
    [P(a("unn-ki-mehndi")("marigolds"), 50, 88, 56, "float")], { fx: ["petals"] }),
  wedding("mitti-ki-baraat", "Mitti ki Baraat", "Baraat", "A clay baraat with a horse, a band and a doli",
    "A clay street lit for the night. The groom rides in on his horse, the band follows, fireworks burst, and the doli arrives at the flower arch.",
    "/music/card-kudmayi.mp3", "#F2D79A", "Usman", "Rabia", ev("Baraat", 45, "20:00", "The Royal Palm Marquee", "Canal Road, Lahore", "Formal traditional"), "Tap to bring the baraat",
    [P(a("mitti-ki-baraat")("firework"), 14, 46, 20, "pop", { delay: 2 }), P(a("mitti-ki-baraat")("firework"), 86, 44, 24, "pop", { delay: 2.6 }), P(a("mitti-ki-baraat")("horse"), 36, 80, 40, "walk", { z: 5 }), P(a("mitti-ki-baraat")("band"), 66, 85, 40, "walk", { delay: 1, z: 6 })],
    [P(a("mitti-ki-baraat")("doli"), 50, 85, 46, "walk")], { dk: true, bg: "street", fx: ["gold"] }),
  wedding("narm-nikah", "Narm Nikah", "Nikah", "Felt doves, a crescent moon and white roses",
    "A felted masjid courtyard at dusk. Two felt doves fly in, the felt crescent glows, and a bouquet of white roses blooms by the details.",
    "", "#5A4A3A", "Hamza", "Ayesha", ev("Nikah", 40, "16:00", "Masjid-e-Rehmat Lawn", "Johar Town, Lahore", "White and ivory"), "Tap to begin",
    [P(a("narm-nikah")("moon"), 80, 12, 16, "float", { delay: .4 }), P(a("narm-nikah")("doves"), 24, 52, 32, "flyin", { delay: 1 })],
    [P(a("narm-nikah")("bouquet"), 50, 84, 32, "bloom")], { fx: ["gold"] }),
  wedding("lipte-phool", "Lipte Phool", "Walima", "Quilled roses that unroll around the names",
    "Ivory paper with quilled corners. A deep red rose, a pink peony and white jasmine unroll and bloom one by one under the names.",
    "/music/o-rangrez.mp3", "#8A2E3A", "Saad", "Maham", ev("Walima", 47, "20:30", "Pearl Continental, Crystal Hall", "Lahore", "Formal evening wear"), "Tap to open",
    [P(a("lipte-phool")("rose"), 50, 84, 24, "bloom", { delay: .4 }), P(a("lipte-phool")("peony"), 75, 87, 17, "bloom", { delay: 1 }), P(a("lipte-phool")("jasmine"), 25, 87, 19, "bloom", { delay: 1.5 })],
    [P(a("lipte-phool")("rose"), 50, 88, 18, "bloom")], { bg: "frame", text: [18, 74], fx: ["petals"] }),
  wedding("kaghazi-shaadi", "Kaghazi Shaadi", "Baraat", "Paper cranes and a paper boat over a paper river",
    "A paper-cut night over paper hills. Paper cranes fly across, a paper lantern swings, and a paper boat floats down the river.",
    "/music/udaari.mp3", "#F2D79A", "Zain", "Aleena", ev("Baraat", 38, "19:30", "The Lakeside Marquee", "F-9, Islamabad", "Formal, pastels welcome"), "Tap to fold it open",
    [P(a("kaghazi-shaadi")("lantern"), 84, 10, 12, "swing"), P(a("kaghazi-shaadi")("cranes"), 30, 54, 40, "fly", { delay: .6 }), P(a("kaghazi-shaadi")("boat"), 48, 80, 28, "float", { delay: 1.2 })],
    [P(a("kaghazi-shaadi")("cranes"), 50, 86, 40, "float")], { dk: true, bg: "river", fx: ["stars"] }),
  wedding("peeli-rasm", "Peeli Rasm", "Mayun", "Gold gota, marigolds and a bowl of ubtan",
    "Yellow silk trimmed with gold gota. Gota ribbons sway, marigolds fall, and the bowl of ubtan glows by the mayun stool.",
    "/music/card-din-shagna-da.mp3", "#8A5A12", "Hassan", "Zara", ev("Mayun", 28, "18:00", "The Zara Residence", "DHA Phase 5, Karachi", "Yellow and marigold"), "Tap to start the mayun",
    [P(a("peeli-rasm")("gota"), 7, 30, 7, "sway"), P(a("peeli-rasm")("gota"), 93, 30, 7, "sway", { delay: .5 }), P(a("peeli-rasm")("marigolds"), 50, 46, 64, "drop", { delay: .8 }), P(a("peeli-rasm")("ubtan"), 50, 84, 26, "pop", { delay: 1.6, z: 5 })],
    [P(a("peeli-rasm")("ubtan"), 50, 82, 28, "float")], { bg: "canopy", fx: ["petals"] }),
  wedding("dholki-ki-dhun", "Dholki ki Dhun", "Dholki", "A stitched dholak that keeps the beat",
    "Cross-stitch on cream linen. The stitched dholak bounces to the beat, the bangles jingle, and music notes float up.",
    "/music/card-chaudhary.mp3", "#A3262A", "Bilal", "Hiba", ev("Dholki", 32, "20:00", "The Hiba Residence", "Model Town, Lahore", "Bright and easy"), "Tap to start the dholki",
    [P(a("dholki-ki-dhun")("notes"), 14, 52, 20, "float", { delay: 1 }), P(a("dholki-ki-dhun")("dholak"), 50, 78, 36, "bounce", { delay: .4, z: 5 }), P(a("dholki-ki-dhun")("bangles"), 80, 84, 20, "pop", { delay: 1.4, z: 6 })],
    [P(a("dholki-ki-dhun")("dholak"), 50, 84, 30, "bounce")], { bg: "linen", fx: ["confetti"] }),
  wedding("rukhsati-ka-dhaaga", "Rukhsati ka Dhaaga", "Baraat", "A needle stitches the doli's path to its new home",
    "Embroidered linen with a path between two little houses. A needle with red thread crosses the linen, and the doli travels along the path.",
    "/music/madhaniya.mp3", "#8A2E2A", "Omer", "Laiba", ev("Rukhsati", 44, "21:00", "The Laiba Residence", "Bahria Town, Rawalpindi", "Formal traditional"), "Tap to follow the thread",
    [P(a("rukhsati-ka-dhaaga")("needle"), 50, 54, 40, "fly", { delay: .3 }), P(a("rukhsati-ka-dhaaga")("doli"), 34, 74, 30, "walk", { delay: 1.2, z: 5 })],
    [P(a("rukhsati-ka-dhaaga")("heart"), 50, 84, 28, "pop")], { bg: "path", fx: ["petals"] }),
  wedding("kathputli-shaadi", "Kathputli Shaadi", "Mehndi", "Wooden puppets of the bride and groom dance on strings",
    "A little puppet theatre with red velvet curtains. The bride and groom puppets dance on their strings under the stage lights.",
    "/music/aaya-laariye.mp3", "#F2D79A", "Danish", "Anum", ev("Mehndi", 30, "19:30", "The Courtyard Lawn", "Cantt, Lahore", "Red, gold and bright colours"), "Tap to open the curtains",
    [P(a("kathputli-shaadi")("bride"), 38, 60, 22, "swing", { delay: .4 }), P(a("kathputli-shaadi")("groom"), 62, 60, 22, "swing", { delay: .9 })],
    [P(a("kathputli-shaadi")("curtain"), 50, 86, 40, "fade")], { dk: true, bg: "stage", fx: ["gold"] }),
  wedding("mithi-shaadi", "Mithi Shaadi", "Walima", "Cake tiers, a fondant couple and sugar flowers",
    "A pastel bakery counter. A lace-iced cake drops into place, the fondant couple lands on top, and sugar flowers pop around it.",
    "/music/aaj-sajeya.mp3", "#B0586A", "Fahad", "Sara", ev("Walima", 46, "20:30", "The Sugar Hall", "Clifton, Karachi", "Pastels and formal"), "Tap to open the bakery",
    [P(a("mithi-shaadi")("cake"), 50, 74, 38, "drop", { delay: .3 }), P(a("mithi-shaadi")("topper"), 50, 58, 16, "drop", { delay: 1.2, z: 5 }), P(a("mithi-shaadi")("flowers"), 50, 89, 56, "bloom", { delay: 1.8, z: 6 })],
    [P(a("mithi-shaadi")("flowers"), 50, 86, 50, "bloom")], { bg: "counter", fx: ["glitter"] }),
  wedding("shehnai-baraat", "Shehnai Baraat", "Baraat", "A red mandap, a shehnai and bells for the baraat",
    "A red and gold baraat mandap. The shehnai floats in, the bells swing, and the groom's horse looks on.",
    "/music/piya-ghar-aaya-220.mp3", "#F2D79A", "Asad", "Hiba", ev("Baraat", 42, "20:00", "Shahi Marquee", "Bosan Road, Multan", "Formal, red and gold"), "Tap to welcome the baraat",
    [P(a("shehnai-baraat")("bells"), 80, 12, 22, "swing"), P(a("shehnai-baraat")("shehnai"), 22, 52, 30, "float", { delay: .6 }), P(a("shehnai-baraat")("horse"), 50, 82, 34, "pop", { delay: 1.3, z: 5 })],
    [P(a("shehnai-baraat")("bells"), 50, 84, 26, "swing")], { dk: true, bg: "mandap", fx: ["gold"] }),
  wedding("phoolon-ki-chadar", "Phoolon ki Chadar", "Baraat", "A canopy of flowers for the bride's entry",
    "A blush aisle under white drapes. A canopy of flowers sways above, a basket of petals waits, and her jewellery blooms on the details page.",
    "/music/din-shagna-da.mp3", "#A34A5A", "Kamran", "Sehar", ev("Baraat", 40, "20:00", "The Rose Hall", "F-6, Islamabad", "Formal, blush and gold"), "Tap to bring the bride in",
    [P(a("phoolon-ki-chadar")("chadar"), 50, 16, 72, "sway", { delay: .3 }), P(a("phoolon-ki-chadar")("petals"), 80, 86, 24, "pop", { delay: 1.2, z: 5 })],
    [P(a("phoolon-ki-chadar")("jewellery"), 50, 84, 40, "bloom")], { bg: "aisle", text: [26, 54], fx: ["petals"] }),
  wedding("safed-nikah", "Safed Nikah", "Nikah", "A white mandap, the nikahnama and a gold pen",
    "A white and gold nikah setting. The nikahnama opens, the gold pen signs, and the aarsi mirror catches the light.",
    "", "#8C6A2E", "Taha", "Iqra", ev("Nikah", 36, "16:00", "Faisal Masjid Lawn", "Islamabad", "White and ivory"), "Tap to begin",
    [P(a("safed-nikah")("mirror"), 82, 18, 16, "float", { delay: .4 }), P(a("safed-nikah")("nikahnama"), 46, 82, 30, "pop", { delay: .9, z: 5 }), P(a("safed-nikah")("pen"), 66, 80, 18, "write", { delay: 1.6, z: 6 })],
    [P(a("safed-nikah")("pen"), 50, 84, 20, "write")], { bg: "mandap", fx: ["gold"] }),
  wedding("hara-walima", "Hara Walima", "Walima", "Emerald drapes, brass teapots and a dinner for all",
    "An emerald and gold walima dinner. A brass teapot and a serving pot are set down, and a carved box of mithai opens on the details page.",
    "/music/afreen-afreen.mp3", "#F2D79A", "Mohsin", "Fizza", ev("Walima", 48, "20:30", "Royal Emerald Hall", "Gulshan-e-Iqbal, Karachi", "Formal, emerald and gold"), "Tap to open the dinner",
    [P(a("hara-walima")("teapot"), 22, 84, 20, "pop", { delay: .5 }), P(a("hara-walima")("pot"), 78, 85, 22, "pop", { delay: 1 })],
    [P(a("hara-walima")("box"), 50, 84, 30, "pop")], { dk: true, bg: "dining", fx: ["gold"] }),
  wedding("rangeela-mehndi", "Rangeela Mehndi", "Mehndi", "A mirror-work umbrella, dandiya sticks and colour",
    "A magenta mehndi stage full of colour. The mirror-work umbrella sways, the mirror hangings swing, and the dandiya sticks bounce to the beat.",
    "/music/ghar-nari.mp3", "#F2D79A", "Raza", "Kinza", ev("Mehndi", 30, "19:30", "Rang Mahal Lawn", "Peoples Colony, Faisalabad", "Bright colours"), "Tap to start the mehndi",
    [P(a("rangeela-mehndi")("umbrella"), 50, 13, 40, "sway"), P(a("rangeela-mehndi")("hangings"), 14, 50, 20, "swing", { delay: .5 }), P(a("rangeela-mehndi")("dandiya"), 80, 84, 24, "bounce", { delay: 1.2, z: 5 })],
    [P(a("rangeela-mehndi")("dandiya"), 50, 84, 28, "bounce")], { dk: true, bg: "stage", text: [26, 56], fx: ["confetti"] }),
  wedding("neeli-ajrak", "Neeli Ajrak", "Mehndi", "Indigo ajrak, a dholak and wooden print blocks",
    "An indigo mehndi setting in ajrak colours. The dholak bounces, the ajrak shawl is laid down, and the wooden print blocks stamp the pattern.",
    "/music/ishq-sufiyana.mp3", "#F2D79A", "Faizan", "Areesha", ev("Mehndi", 30, "19:30", "Ajrak Courtyard", "Qasimabad, Hyderabad", "Indigo, red and white"), "Tap to start the mehndi",
    [P(a("neeli-ajrak")("dholak"), 24, 86, 22, "bounce", { delay: .5 }), P(a("neeli-ajrak")("shawl"), 76, 86, 26, "pop", { delay: 1 })],
    [P(a("neeli-ajrak")("blocks"), 50, 84, 30, "stamp")], { dk: true, bg: "setting", fx: ["gold"] }),
];

const birthdays: ArtSeed[] = [
  small("crochet-circus", "Crochet Circus", "birthday", "Birthday", "Kids", "A crochet big top with an elephant on a ball",
    "A crochet circus under bunting. The big top pops up, the elephant balances on its ball, and juggling pins bounce.", "/music/happy-birthday-fun.mp3",
    "#C2302E", { child: kid("Ayaan", "4") }, party("Big Top Play House", "DHA Phase 6, Lahore"), "Tap to open the big top",
    [P(a("crochet-circus")("tent"), 50, 74, 40, "pop", { delay: .3 }), P(a("crochet-circus")("elephant"), 22, 82, 26, "bounce", { delay: 1 }), P(a("crochet-circus")("pins"), 80, 84, 22, "hop", { delay: 1.5 })],
    [P(a("crochet-circus")("elephant"), 50, 84, 26, "bounce")], "circus", ["confetti"]),
  small("mitti-ki-picnic", "Mitti ki Picnic", "birthday", "Birthday", "Kids", "A clay picnic in the park with a little cake",
    "A clay park set for a picnic. The basket is set down, the birthday cake drops onto the blanket, and confetti flies.", "/music/kids-play.mp3",
    "#B0402E", { child: kid("Inaya", "3") }, party("The Picnic Lawn", "F-9 Park, Islamabad"), "Tap to start the picnic",
    [P(a("mitti-ki-picnic")("basket"), 24, 86, 24, "pop", { delay: .4 }), P(a("mitti-ki-picnic")("cake"), 64, 84, 20, "drop", { delay: 1.1 })],
    [P(a("mitti-ki-picnic")("blanket"), 50, 86, 40, "drop")], "park", ["confetti"]),
  small("gubbaron-ka-aasmaan", "Gubbaron ka Aasmaan", "birthday", "Birthday", "Kids", "Felt balloons floating into a soft sky",
    "A felt sky full of balloons. A hot-air balloon drifts across, a bunch of balloons rises, and a smiling cloud floats by.", "/music/inside-out.mp3",
    "#C25A7A", { child: kid("Zoya", "5") }, party("Cloud Nine Party Hall", "Clifton, Karachi", "Pastels"), "Tap to let the balloons go",
    [P(a("gubbaron-ka-aasmaan")("cloud"), 82, 42, 24, "drift"), P(a("gubbaron-ka-aasmaan")("airballoon"), 24, 50, 24, "float", { delay: .5 }), P(a("gubbaron-ka-aasmaan")("balloons"), 76, 62, 24, "rise", { delay: 1.1 })],
    [P(a("gubbaron-ka-aasmaan")("airballoon"), 50, 80, 26, "float")], "sky", ["glitter"]),
  small("kaghaz-ka-zoo", "Kaghaz ka Zoo", "birthday", "Birthday", "Kids", "A paper zoo with a train of animals",
    "A layered paper zoo. A toy train full of animals rolls in, a paper giraffe pops up, and the zoo gate opens on the details page.", "/music/happy-birthday-school.mp3",
    "#3E7A3E", { child: kid("Musa", "6") }, party("Safari Play Zone", "Bahria Town, Rawalpindi"), "Tap to open the zoo",
    [P(a("kaghaz-ka-zoo")("train"), 40, 86, 46, "walk", { delay: .3 }), P(a("kaghaz-ka-zoo")("giraffe"), 82, 72, 22, "pop", { delay: 1.3 })],
    [P(a("kaghaz-ka-zoo")("gate"), 50, 82, 40, "pop")], "zoo", ["confetti"]),
  small("oon-ki-race", "Oon ki Race", "birthday", "Birthday", "Kids", "Knitted race cars on a woolly track",
    "A knitted race track through woolly hills. The red race car zooms in, the tyres stack up, and the trophy podium waits on the details page.", "/music/birthday-joy.mp3",
    "#C2302E", { child: kid("Hamza", "5") }, party("Speedway Kids Club", "Gulberg, Lahore"), "Tap to start the race",
    [P(a("oon-ki-race")("car"), 40, 84, 36, "roll", { delay: .3 }), P(a("oon-ki-race")("tyres"), 86, 84, 14, "pop", { delay: 1.2 })],
    [P(a("oon-ki-race")("podium"), 50, 84, 34, "pop")], "track", ["confetti"]),
];

const aqiqahs: ArtSeed[] = [
  small("oon-ka-chand", "Oon ka Chand", "event", "Aqiqah", "Aqiqah", "A knitted moon and stars over a little bassinet",
    "A knitted night nursery. The sleepy knitted moon floats, the felt stars twinkle, and the bassinet rocks gently.", "/music/pooh-garden.mp3",
    "#4E6A8A", { title: baby("Aqiqah of baby Ibrahim") }, aqiqah("The Ibrahim Residence", "F-10, Islamabad"), "Tap to say Bismillah",
    [P(a("oon-ka-chand")("moon"), 78, 16, 22, "float"), P(a("oon-ka-chand")("stars"), 24, 16, 24, "twinkle", { delay: .5 })],
    [P(a("oon-ka-chand")("bassinet"), 50, 84, 32, "rock")], "night", ["stars"]),
  small("bheron-ka-ghar", "Bheron ka Ghar", "event", "Aqiqah", "Aqiqah", "Felt lambs on a little green hill",
    "A felted green hill. A little lamb hops in, two lambs snuggle together, and a felt cradle rocks on the details page.", "/music/married-life.mp3",
    "#4E7A5A", { title: baby("Aqiqah of baby Hadia") }, aqiqah("Hadia's Home", "Gulberg, Lahore"), "Tap to say Bismillah",
    [P(a("bheron-ka-ghar")("lamb"), 28, 84, 22, "hop", { delay: .4 }), P(a("bheron-ka-ghar")("lambs"), 72, 85, 26, "pop", { delay: 1.1 })],
    [P(a("bheron-ka-ghar")("cradle"), 50, 84, 30, "rock")], "hill", ["glitter"]),
  small("laglag-ki-udaan", "Laglag ki Udaan", "event", "Aqiqah", "Aqiqah", "An origami stork carrying the happy news",
    "A paper sky with paper birds. The origami stork flies in with a little bundle, and a paper cradle rocks under paper clouds.", "/music/maula-mere-maula.mp3",
    "#3E6A8A", { title: baby("Aqiqah of baby Rayan") }, aqiqah("The Rayan Residence", "PECHS, Karachi"), "Tap to say Bismillah",
    [P(a("laglag-ki-udaan")("stork"), 30, 52, 36, "flyin", { delay: .4 })],
    [P(a("laglag-ki-udaan")("clouds"), 50, 22, 50, "drift"), P(a("laglag-ki-udaan")("cradle"), 50, 84, 30, "rock")], "sky", ["glitter"]),
  small("mitti-ka-nursery", "Mitti ka Nursery", "event", "Aqiqah", "Aqiqah", "A clay nursery with a mobile and tiny booties",
    "A pastel clay nursery. The mobile of moons and stars swings, the tiny booties pop in, and the clay cradle rocks on the details page.", "/music/married-life-ball.mp3",
    "#A3605A", { title: baby("Aqiqah of baby Zoya") }, aqiqah("Zoya's Home", "Cantt, Lahore"), "Tap to say Bismillah",
    [P(a("mitti-ka-nursery")("mobile"), 82, 14, 22, "swing"), P(a("mitti-ka-nursery")("booties"), 22, 88, 18, "pop", { delay: 1 })],
    [P(a("mitti-ka-nursery")("cradle"), 50, 84, 30, "rock")], "nursery", ["glitter"]),
  small("naam-ka-bagh", "Naam ka Bagh", "event", "Aqiqah", "Aqiqah", "A cross-stitch sampler with a cradle and a rocking horse",
    "A cross-stitch sampler on cream linen. The stitched rocking horse rocks, the cradle sways, and a stitched rattle and rose bloom on the details page.", "/music/bismillah.mp3",
    "#8A5A6A", { title: baby("Aqiqah of baby Musa") }, aqiqah("The Musa Residence", "Johar Town, Lahore"), "Tap to say Bismillah",
    [P(a("naam-ka-bagh")("horse"), 20, 88, 20, "rock", { delay: .5 }), P(a("naam-ka-bagh")("cradle"), 80, 88, 22, "rock", { delay: 1 })],
    [P(a("naam-ka-bagh")("rattle"), 50, 84, 40, "bloom")], "sampler", ["glitter"], [5, 34]),
];

export const sceneTemplates3: ArtSeed[] = [...weddings, ...birthdays, ...aqiqahs];
export const SCENE3_SLUGS = sceneTemplates3.map(t => t.slug);
export const SCENE3_PRICE = (t: ArtSeed) => (t.kind === "birthday" ? 5000 : t.occasion === "Aqiqah" ? 4500 : 4000);
