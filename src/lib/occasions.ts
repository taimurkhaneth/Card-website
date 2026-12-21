import type { Content, EventItem, Kind } from "./types";
import { defaultContent, defaultEvents } from "./defaults";

/**
 * Occasion registry. Every design can be used for any occasion: the occasion decides the
 * starting wording, sample functions and which fields the editor shows (through `kind`).
 */
export type OccasionKey = "wedding" | "birthday" | "eid" | "milad" | "aqiqah" | "baby" | "bridal" | "bachelor" | "anniversary" | "corporate" | "celebration";

export type Occasion = {
  key: OccasionKey;
  label: string;          // tile and menu label
  group: string;          // shown on landing pages
  line: string;           // one line under the tile
  kind: Kind;             // which editor fields apply
  heading: string;        // landing page headline
  intro: string;          // landing page intro
  designs: string[];      // recommended design slugs, in order
  preview: string;        // design used for the occasion tile
};

export const OCCASIONS: Occasion[] = [
  {
    key: "wedding", label: "Weddings", group: "Weddings", kind: "wedding",
    line: "Nikkah, Mehndi, Baraat, Walima and every function between",
    heading: "Wedding invitations, every function in one link",
    intro: "Mehndi, Nikkah, Baraat and Walima in one invitation, with a separate link for each function and a personal link for every family.",
    designs: ["shaadi-ka-safar", "noor-un-ala-noor", "ghoray-ki-sawari", "dholki-dhamaal", "mehndi-paper-garden", "shaam-e-walima", "sehan-e-masjid", "qubool-hai", "andalus-garden", "shahi-khat", "mehrab-e-nikah", "chand-raat-baraat", "mehndi-jharokha", "peela-jora", "st-mehndi-flat-lay", "st-sehra-flowers", "st-pen-and-rings", "st-swan-garden", "st-dupatta-canopy", "st-doli-procession", "st-gold-arch", "st-long-table", "st-bangles-gajra", "st-mehndi-thaal", "st-paisley-gold", "st-bridal-train", "st-fort-fireworks", "st-groom-turban", "st-jaali-light", "st-jasmine-mehrab", "st-chhuaray-tray", "st-chandelier-hall", "st-blue-pottery", "st-pearls-satin", "lily-arch", "royal-mughal", "shalimar-garden", "night-garden", "vellum-seal", "walima-elegance", "azure-palace", "peony-blush", "whispering-lotus", "burgundy-royal", "rasm", "aubergine-darbar", "gulnar", "shahi-darbar", "noor-e-mehrab", "genda-raat", "noor", "reel", "neelam", "safed-mehrab", "gul-e-lala", "dholki-nights", "sada", "haramain"],
    preview: "lily-arch",
  },
  {
    key: "birthday", label: "Birthdays", group: "Birthdays", kind: "birthday",
    line: "First birthdays, milestones and themed parties",
    heading: "Birthday invitations that open like a present",
    intro: "A gift box that pops open, a big age number and every party detail. Replies come straight to your dashboard, so you know how much cake to order.",
    designs: ["silly-goose", "fairy-mushroom-village", "cake-wish", "butterfly-meadow", "little-astronaut", "ahoy-little-sailor", "toy-train-express", "little-cricket-star", "st-gingham-party", "st-race-day", "st-balloon-bunny", "st-under-the-rainbow", "st-crayon-party", "st-brick-builder", "st-little-bakery", "st-little-gardener", "st-rococo-garden", "st-bicycle-ride", "petal-cake", "confetti-party", "little-prince", "gul-e-lala", "noor", "sada"],
    preview: "petal-cake",
  },
  {
    key: "eid", label: "Eid and religious", group: "Islamic and religious", kind: "event",
    line: "Eid milan, iftar dinners and Quran khwani",
    heading: "Invitations for Eid and the gatherings that matter",
    intro: "Arches, geometric detail and calm colours for Eid milan, iftar dinners, Quran khwani and milad. Add any verse or dua you choose, in your own words.",
    designs: ["crescent-lanterns", "sufi-serenity", "haramain", "noor-e-mehrab", "safed-mehrab", "rasm", "sada"],
    preview: "crescent-lanterns",
  },
  {
    key: "milad", label: "Milad", group: "Islamic and religious", kind: "event",
    line: "Mehfil-e-Milad, naat evenings and niaz",
    heading: "Milad invitations, made with care",
    intro: "Invite family and neighbours to a Mehfil-e-Milad with the date, time, venue and directions in one link, and a place for everyone to leave their duas.",
    designs: ["sufi-serenity", "crescent-lanterns", "celestial-nikah", "haramain", "noor-e-mehrab", "safed-mehrab", "rasm", "neelam"],
    preview: "sufi-serenity",
  },
  {
    key: "aqiqah", label: "Aqiqah", group: "Islamic and religious", kind: "event",
    line: "Welcoming a new baby with family and prayers",
    heading: "Aqiqah invitations",
    intro: "Share the news and the gathering in one link, with directions, timings and a place for family to send their duas.",
    designs: ["chand-tara-cradle", "name-in-gold", "little-lamb-meadow", "kashti-e-nuh", "garden-of-duas", "first-rehal", "balloon-blessings", "building-blocks", "st-swaddled-moon", "st-cloud-cradle", "st-booties-blossom", "st-little-lantern", "st-olive-blessings", "st-dates-and-milk", "st-mosque-mobile", "st-teddy-basket", "st-prayer-mat", "st-little-nest", "little-lilac-bear", "sufi-serenity", "safed-mehrab", "haramain", "gul-e-lala", "rasm"],
    preview: "chand-tara-cradle",
  },
  {
    key: "baby", label: "Baby and family", group: "Baby and family", kind: "event",
    line: "Baby showers, naming days and family gatherings",
    heading: "Soft, happy invitations for the newest family member",
    intro: "Baby showers, naming ceremonies and family gatherings, with RSVP so you know who is coming and a wishes wall the parents can keep.",
    designs: ["little-lilac-bear", "petal-cake", "gul-e-lala", "little-prince", "confetti-party", "gulnar"],
    preview: "little-lilac-bear",
  },
  {
    key: "bridal", label: "Bridal shower", group: "Weddings", kind: "event",
    line: "A pre-wedding afternoon for the bride and her people",
    heading: "Bridal shower invitations",
    intro: "Tea, games and the bride's favourite people. Share the plan, the dress colour and the address in one link, and collect replies as they come.",
    designs: ["lilac-dreams", "peony-blush", "garden-romance", "gul-e-lala", "gulnar", "rasm", "confetti-party"],
    preview: "lilac-dreams",
  },
  {
    key: "bachelor", label: "Bachelor and groom night", group: "Weddings", kind: "event",
    line: "One last loud night for the groom and his friends",
    heading: "Bachelor and groom night invitations",
    intro: "A rooftop, a dhol, the groom's friends and one last night out. Send the plan, the place and the dress code in one link, and see who is coming.",
    designs: ["burgundy-royal", "night-garden", "desert-oasis", "dholki-nights", "noor", "confetti-party", "neelam"],
    preview: "burgundy-royal",
  },
  {
    key: "anniversary", label: "Anniversaries", group: "Anniversaries", kind: "wedding",
    line: "Silver, gold and every year worth celebrating",
    heading: "Anniversary invitations for the years that count",
    intro: "Celebrate ten, twenty-five or fifty years with an invitation as considered as the day itself. Family and friends leave their wishes on it, and it stays as a keepsake.",
    designs: ["golden-bands", "modern-classic", "peony-blush", "sada", "noor", "gulnar", "neelam", "rasm"],
    preview: "golden-bands",
  },
  {
    key: "corporate", label: "Corporate and events", group: "Corporate and events", kind: "event",
    line: "Launches, dinners, conferences and private events",
    heading: "Event invitations with the polish of a printed card",
    intro: "Launches, dinners and private events: a clean invitation with the agenda, venue map, calendar button and RSVP list you can download as a spreadsheet.",
    designs: ["sealed-with-grace", "modern-classic", "noor", "sada", "neelam", "aubergine-darbar"],
    preview: "sealed-with-grace",
  },
  {
    key: "celebration", label: "Any celebration", group: "Celebrations", kind: "event",
    line: "Graduations, retirements, homecomings and more",
    heading: "An invitation for whatever you are celebrating",
    intro: "Graduations, retirements, homecomings or a dinner with friends. Pick any design, give it your own title and share it in one link.",
    designs: ["golden-bands", "sealed-with-grace", "petal-cake", "confetti-party", "noor", "gulnar", "sada"],
    preview: "golden-bands",
  },
];

export const OCCASION_BY_KEY = Object.fromEntries(OCCASIONS.map(o => [o.key, o])) as Record<OccasionKey, Occasion>;
export const isOccasion = (k: unknown): k is OccasionKey => typeof k === "string" && k in OCCASION_BY_KEY;

function addDays(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}
const ev = (name: string, days: number, startTime: string, venue: string, address: string, extra: Partial<EventItem> = {}) =>
  ({ name, date: addDays(days), startTime, endTime: "", venue, address, mapUrl: "", dressCode: "", note: "", ...extra });

/** Starting content for a new invitation (and the sample data for demos). */
export function occasionContent(key: OccasionKey): Content {
  const o = OCCASION_BY_KEY[key];
  const base = defaultContent(o.kind);
  const none = { showBismillah: false, verse: "", verseSource: "", urduMessage: "", brideFamily: "", groomFamily: "" };
  switch (key) {
    case "eid":
      return { ...base, ...none, eventTitle: "Eid Milan", intro: "You are warmly invited to our",
        message: "Join our family for an evening of food, greetings and good company as we celebrate Eid together.",
        urduMessage: "عید مبارک", closing: "Eid Mubarak", hashtag: "",
        contacts: [{ name: "The Rahman family", relation: "Hosts", phone: "+92 300 1234567" }] };
    case "milad":
      return { ...base, ...none, showBismillah: true, eventTitle: "Mehfil-e-Milad", intro: "You are lovingly invited to a",
        message: "Join us for an evening of naat, durood and dua, followed by niaz. Your presence will make the gathering complete.",
        urduMessage: "محفلِ میلاد", closing: "JazakAllah khair", hashtag: "",
        contacts: [{ name: "The Siddiqui family", relation: "Hosts", phone: "+92 300 1234567" }] };
    case "aqiqah":
      return { ...base, ...none, eventTitle: "Aqiqah of baby Aiza", intro: "With gratitude, we invite you to the",
        message: "Please join us to welcome our daughter into the family, and keep her in your prayers.",
        closing: "With love and duas", hashtag: "",
        contacts: [{ name: "Usman and Mariam", relation: "Parents", phone: "+92 300 1234567" }] };
    case "baby":
      return { ...base, ...none, eventTitle: "Baby shower for Hira", intro: "Please join us for a",
        message: "Tea, cake, games and a lot of love for the mother-to-be. Come as you are.",
        closing: "See you there", hashtag: "#BabyOnTheWay",
        contacts: [{ name: "Sana", relation: "Sister", phone: "+92 300 1234567" }] };
    case "bridal":
      return { ...base, ...none, eventTitle: "Bridal shower for Areeba", intro: "Please join us for a",
        message: "An afternoon of chai, games and good stories before the big day. Wear something pink.",
        closing: "With love, the bridesmaids", hashtag: "#AreebaKiShaadi",
        contacts: [{ name: "Zara", relation: "Best friend", phone: "+92 300 1234567" }] };
    case "bachelor":
      return { ...base, ...none, eventTitle: "Hamza's last night out", intro: "The boys are invited to",
        message: "Before the sehra and the speeches: one night of dhol, barbecue and bad singing on the roof. Be there.",
        closing: "No excuses", hashtag: "#HamzaKiBaraatSePehle",
        contacts: [{ name: "Saad", relation: "Best man", phone: "+92 300 1234567" }] };
    case "anniversary":
      return { ...base, ...none, groomName: "Imran", brideName: "Nadia", intro: "Celebrating twenty-five years of",
        message: "Twenty-five years, three children and countless cups of chai. Please celebrate with us.",
        closing: "With love", hashtag: "#25YearsOfUs",
        contacts: [{ name: "Ali", relation: "Son", phone: "+92 300 1234567" }] };
    case "corporate":
      return { ...base, ...none, eventTitle: "Spring Collection Launch", intro: "You are invited to our",
        message: "An evening with the team behind the collection: a first look, a short talk and dinner after.",
        closing: "We look forward to hosting you", hashtag: "",
        contacts: [{ name: "Events team", relation: "RSVP and questions", phone: "+92 300 1234567" }] };
    case "celebration":
      return { ...base, ...none, eventTitle: "Graduation dinner", intro: "Please join us for a",
        message: "Four years of hard work deserve a proper dinner. Come celebrate with us.",
        closing: "See you there", hashtag: "",
        contacts: [{ name: "Ahmed", relation: "Host", phone: "+92 300 1234567" }] };
    default:
      return base;
  }
}

export function occasionEvents(key: OccasionKey): Omit<EventItem, "id">[] {
  switch (key) {
    case "eid": return [ev("Eid Milan dinner", 20, "19:30", "The Rahman residence", "House 7, Street 12, F-8/3, Islamabad", { dressCode: "Eastern formal" })];
    case "milad": return [ev("Mehfil-e-Milad", 12, "20:00", "The Siddiqui residence", "Block H, North Nazimabad, Karachi", { note: "Niaz after the dua" })];
    case "aqiqah": return [ev("Aqiqah and lunch", 14, "13:00", "Family home", "Model Town, Lahore", { note: "Quran khwani at 12:00, lunch after Zuhr" })];
    case "baby": return [ev("Baby shower", 21, "16:00", "The Garden Room", "Gulberg III, Lahore", { dressCode: "Pastels" })];
    case "bridal": return [ev("Bridal shower", 24, "15:00", "Cafe Aylanto", "MM Alam Road, Lahore", { dressCode: "Shades of pink" })];
    case "bachelor": return [ev("Groom night", 26, "21:00", "Rooftop at Saad's", "DHA Phase 6, Lahore", { dressCode: "Black kurta" })];
    case "anniversary": return [ev("Anniversary dinner", 30, "20:00", "Monal", "Pir Sohawa, Islamabad", { dressCode: "Formal" })];
    case "corporate": return [ev("Launch evening", 25, "18:30", "Studio 9", "Clifton Block 5, Karachi", { endTime: "21:30", note: "Doors at 18:00, talk at 19:00, dinner at 20:00" })];
    case "celebration": return [ev("Graduation dinner", 18, "19:00", "Andaaz", "Food Street, Lahore")];
    case "birthday": return defaultEvents("birthday");
    default: return defaultEvents("wedding");
  }
}

/** The occasion a design shows by default, from its own kind. */
export const occasionForKind = (k: Kind): OccasionKey => (k === "birthday" ? "birthday" : k === "event" ? "celebration" : "wedding");

/** The occasion a design was drawn for, used for its demo wording. */
export function occasionForTemplate(t: { kind: string; occasion?: string }): OccasionKey {
  const map: Record<string, OccasionKey> = {
    Milad: "milad", Eid: "eid", Birthday: "birthday", "Baby shower": "baby", Aqiqah: "aqiqah",
    Anniversary: "anniversary", "Corporate dinner": "corporate", "Bridal shower": "bridal",
    "Gender reveal": "baby", Islamic: "eid",
  };
  if (t.occasion && map[t.occasion]) return map[t.occasion];
  return t.kind === "birthday" ? "birthday" : t.kind === "event" ? "celebration" : "wedding";
}
