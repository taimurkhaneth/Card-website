import type { ArtSpec, Fonts, Kind, Palette } from "./types";

/* The illustrated collection, from the Noor-e-Rasm design canvas.
   Each artwork is stored without its sample words; names, dates and venue are written live. */

export const ART_FONTS: Fonts = { display: "'Cormorant Garamond', serif", script: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif" };

export function light(bg: string, ink = "#3F382E"): Palette {
  return { bg, surface: "#FFFDF8", ink, muted: "#6F6656", accent: "#4E5E4A", accent2: "#E8D4A8", gold: "#B8924A" };
}
export function dark(bg: string, surface: string): Palette {
  return { bg, surface, ink: "#F3EADB", muted: "#CDBFA6", accent: "#E8D4A8", accent2: "#B8924A", gold: "#D9B56E" };
}

export type ArtSeed = {
  slug: string; name: string; occasion: string; kind: Kind; category: string;
  tagline: string; description: string; palette: Palette; art: ArtSpec; music: string; featured?: boolean;
};

const full = (slug: string, top: number, bottom: number, extra: Partial<ArtSpec> = {}): ArtSpec =>
  ({ variant: "full", image: `/designs/${slug}.webp`, top, bottom, ...extra });
const card = (slug: string, isDark = false): ArtSpec =>
  ({ variant: "card", image: `/designs/${slug}.webp`, top: 45, bottom: 92, dark: isDark });

export const artTemplates: ArtSeed[] = [
  { slug: "lily-arch", name: "Lily Arch", occasion: "Nikah", kind: "wedding", category: "Botanical", featured: true,
    tagline: "White lilies and lanterns around an ivory arch",
    description: "A carved ivory arch, white lilies, brass lanterns and still water. Calm and sacred, made for the Nikah.",
    palette: light("#F1E6D8"), art: full("lily-arch", 17.5, 54), music: "/music/bismillah.mp3" },
  { slug: "vellum-seal", name: "Vellum Seal", occasion: "Engagement", kind: "wedding", category: "Minimal", featured: true,
    tagline: "Sheer ribbon, jasmine and a gold wax seal",
    description: "Soft vellum tied with sheer ribbon and sealed in gold wax. Quiet and romantic, for an engagement or Nikah.",
    palette: light("#EFE4D3"), art: full("vellum-seal", 19, 61), music: "/music/o-piya.mp3" },
  { slug: "shalimar-garden", name: "Shalimar Garden", occasion: "Baraat", kind: "wedding", category: "Mughal", featured: true,
    tagline: "A painted Mughal arch over the Shalimar fountains",
    description: "Bougainvillea, painted pillars and the long fountains of a Mughal garden. Grand and colourful, for the Baraat.",
    palette: light("#F2E3CE", "#4A2230"), art: full("shalimar-garden", 16.5, 55, { nameColor: "#6B1F3A" }), music: "/music/kudmayi.mp3" },
  { slug: "night-garden", name: "Night Garden", occasion: "Baraat", kind: "wedding", category: "Mughal", featured: true,
    tagline: "Moonlight, lanterns and a garden pavilion",
    description: "A full moon over a lantern-lit garden and white pavilion. Cinematic and romantic, for an evening Baraat.",
    palette: dark("#1E2A22", "#26352B"), art: full("night-garden", 19, 42, { x: 42, dark: true }), music: "/music/kudmayi.mp3" },
  { slug: "royal-mughal", name: "Royal Mughal", occasion: "Baraat", kind: "wedding", category: "Mughal", featured: true,
    tagline: "Peacocks, lanterns and a palace at dusk",
    description: "Peacocks on a jewelled arch, lanterns, a crescent moon and a palace on the water. The grandest night of the wedding.",
    palette: dark("#2A1A2E", "#36233A"), art: full("royal-mughal", 19.5, 53, { dark: true }), music: "/music/kudmayi.mp3" },
  { slug: "mehndi-utsav", name: "Mehndi Utsav", occasion: "Mehndi", kind: "wedding", category: "Festive", featured: true,
    tagline: "Marigolds, dholak and fairy lights",
    description: "Marigold strings, a mirrored umbrella, a dholak and a garden full of lights. Loud, warm and happy, for the Mehndi.",
    palette: dark("#1F2E22", "#2A3B2D"), art: full("mehndi-utsav", 22.5, 46, { dark: true }), music: "/music/aaj-sajeya.mp3" },
  { slug: "minimal-botanical", name: "Minimal Botanical", occasion: "Walima", kind: "wedding", category: "Minimal",
    tagline: "A fine gold arch and white lilies",
    description: "A single gold line, white lilies and plenty of space. Calm and elegant, for the Walima.",
    palette: light("#F4E9DD"), art: full("minimal-botanical", 20.5, 56), music: "/music/chaap-tilak.mp3" },
  { slug: "walima-elegance", name: "Walima Elegance", occasion: "Walima", kind: "wedding", category: "Botanical",
    tagline: "Sheer drapes, lanterns and marble steps",
    description: "Sheer drapes, brass lanterns and marble steps dressed in jasmine. Soft and luminous, for the Walima reception.",
    palette: light("#F3E6D6"), art: full("walima-elegance", 17.5, 53.5), music: "/music/chaap-tilak.mp3" },

  { slug: "olive-grove", name: "Olive Grove", occasion: "Walima", kind: "wedding", category: "Botanical",
    tagline: "An olive tree over misty hills", description: "An old olive tree, misty hills and a lantern at dusk. Earthy and warm, for a garden Walima.",
    palette: light("#F1EDE1"), art: card("olive-grove"), music: "/music/chaap-tilak.mp3" },
  { slug: "garden-romance", name: "Garden Romance", occasion: "Nikah", kind: "wedding", category: "Floral",
    tagline: "A rose-covered pergola", description: "Climbing roses over a white pergola and a balcony on the hills. Sweet and romantic, for the Nikah.",
    palette: light("#F6EBE7"), art: card("garden-romance"), music: "/music/bismillah.mp3" },
  { slug: "lilac-dreams", name: "Lilac Dreams", occasion: "Engagement", kind: "wedding", category: "Floral",
    tagline: "Wisteria, drapes and a single lantern", description: "Lilac wisteria, soft drapes and a glowing lantern. Dreamy and light, for an engagement.",
    palette: light("#F0E8F2", "#40364F"), art: card("lilac-dreams"), music: "/music/o-piya.mp3" },
  { slug: "heritage-floral", name: "Heritage Floral", occasion: "Nikah", kind: "wedding", category: "Mughal",
    tagline: "A painted miniature arch", description: "A gilded arch in the style of a Mughal miniature, framed by red poppies. Traditional and rich, for the Nikah.",
    palette: light("#F3EDE1"), art: card("heritage-floral"), music: "/music/bismillah.mp3" },
  { slug: "garden-arch", name: "Garden Arch", occasion: "Mehndi", kind: "wedding", category: "Festive",
    tagline: "Marigold strings and lanterns", description: "Marigold strings, hydrangeas and lanterns under a leafy arch. Bright and joyful, for the Mehndi.",
    palette: light("#F6EFDF"), art: card("garden-arch"), music: "/music/aaj-sajeya.mp3" },
  { slug: "destination-shores", name: "Destination Shores", occasion: "Destination", kind: "wedding", category: "Floral",
    tagline: "A beach arch at sunset", description: "A flowered arch on the sand, sheer drapes and lanterns at sunset. For a wedding by the sea.",
    palette: light("#F4EDE3"), art: card("destination-shores"), music: "/music/mai-heer-teri.mp3" },
  { slug: "sufi-serenity", name: "Sufi Serenity", occasion: "Milad", kind: "event", category: "Mughal",
    tagline: "A lantern, a crescent and a quiet arch", description: "A single lantern under a carved arch, a crescent moon and a mosque in the mist. Peaceful, for a Mehfil-e-Milad.",
    palette: dark("#17241B", "#203127"), art: card("sufi-serenity", true), music: "" },
  { slug: "crescent-lanterns", name: "Crescent Lanterns", occasion: "Eid", kind: "event", category: "Festive",
    tagline: "Lanterns and a golden crescent", description: "Brass lanterns, a golden crescent and a night sky over the minarets. For Eid Milan and Eid dinners.",
    palette: dark("#192033", "#222B42"), art: card("crescent-lanterns", true), music: "" },
  { slug: "petal-cake", name: "Petal Cake", occasion: "Birthday", kind: "birthday", category: "Floral",
    tagline: "A flower cake with a satin bow", description: "A two-tier cake crowned with flowers, a satin bow and soft balloons. For first birthdays and every one after.",
    palette: light("#F5EAE8"), art: card("petal-cake"), music: "/music/happy-birthday-school.mp3" },
  { slug: "little-lilac-bear", name: "Little Lilac Bear", occasion: "Baby shower", kind: "event", category: "Floral",
    tagline: "A teddy bear among lilacs", description: "A soft teddy bear, lilac flowers and clouds. Gentle and sweet, for a baby shower or Aqiqah.",
    palette: light("#F0E8F2", "#40364F"), art: card("little-lilac-bear"), music: "/music/married-life.mp3" },
  { slug: "golden-bands", name: "Golden Bands", occasion: "Anniversary", kind: "event", category: "Minimal",
    tagline: "Two gold rings on marble", description: "Two gold rings on marble with white blossoms and silk. For anniversaries, silver and gold.",
    palette: light("#F3EDE1"), art: card("golden-bands"), music: "/music/o-piya.mp3" },
  { slug: "sealed-with-grace", name: "Sealed with Grace", occasion: "Corporate dinner", kind: "event", category: "Minimal",
    tagline: "A green envelope and a gold seal", description: "A forest-green envelope, a gold wax seal and a fountain pen. Formal and refined, for company dinners and launches.",
    palette: dark("#22301F", "#2C3B28"), art: card("sealed-with-grace", true), music: "/music/inside-out.mp3" },
  { slug: "peony-blush", name: "Peony Blush", occasion: "Wedding", kind: "wedding", category: "Floral",
    tagline: "Pink peonies in a gold ring", description: "Full pink peonies around a gold ring on blush paper. Romantic and modern.",
    palette: light("#F6EAEA"), art: card("peony-blush"), music: "/music/mai-heer-teri.mp3" },
  { slug: "azure-palace", name: "Azure Palace", occasion: "Wedding", kind: "wedding", category: "Mughal",
    tagline: "Blue arches over a lake palace", description: "Painted blue arches looking out on a palace by a lake. Cool, airy and regal.",
    palette: light("#ECF0F3", "#2F3A4A"), art: card("azure-palace"), music: "/music/mai-heer-teri.mp3" },
  { slug: "rustic-lavender", name: "Rustic Lavender", occasion: "Wedding", kind: "wedding", category: "Floral",
    tagline: "A wooden arch in lavender fields", description: "A flowered wooden arch in a field of lavender below the mountains. For an outdoor wedding.",
    palette: light("#EEE9F0", "#40364F"), art: card("rustic-lavender"), music: "/music/mai-heer-teri.mp3" },
  { slug: "vintage-scroll", name: "Vintage Scroll", occasion: "Nikah", kind: "wedding", category: "Floral",
    tagline: "Old parchment, red blooms and a wax seal", description: "Aged parchment framed with deep red flowers and a wax seal. Classic and timeless, for the Nikah.",
    palette: light("#F3EDE1"), art: card("vintage-scroll"), music: "/music/bismillah.mp3" },
  { slug: "celestial-nikah", name: "Celestial Nikah", occasion: "Nikah", kind: "wedding", category: "Mughal",
    tagline: "A crescent moon between golden arches", description: "A crescent moon and starry sky framed by gilded arches and lanterns. For a Nikah after Isha.",
    palette: dark("#161D37", "#1F2746"), art: card("celestial-nikah", true), music: "/music/bismillah.mp3" },
  { slug: "modern-classic", name: "Modern Classic", occasion: "Wedding", kind: "wedding", category: "Minimal",
    tagline: "White blooms and a fine gold frame", description: "White blossoms and a thin gold frame on warm ivory. Clean and timeless.",
    palette: light("#F3EDE1"), art: card("modern-classic"), music: "/music/mai-heer-teri.mp3" },
  { slug: "burgundy-royal", name: "Burgundy Royal", occasion: "Baraat", kind: "wedding", category: "Mughal",
    tagline: "A gilded arch on deep burgundy", description: "A gilded arch and red roses on deep burgundy. Rich and royal, for the Baraat.",
    palette: dark("#3E1221", "#4C1A2B"), art: card("burgundy-royal", true), music: "/music/kudmayi.mp3" },
  { slug: "chinoiserie-blossom", name: "Chinoiserie Blossom", occasion: "Engagement", kind: "wedding", category: "Floral",
    tagline: "Cherry blossom and a garden pavilion", description: "Cherry blossom branches and a painted pavilion on soft sage. Delicate, for an engagement.",
    palette: light("#EDF0E5"), art: card("chinoiserie-blossom"), music: "/music/o-piya.mp3" },
  { slug: "desert-oasis", name: "Desert Oasis", occasion: "Destination", kind: "wedding", category: "Festive",
    tagline: "Dunes, palms and lanterns at sunset", description: "Golden dunes, palm trees and a lantern-lit majlis at sunset. For a desert wedding.",
    palette: light("#F4EAE0"), art: card("desert-oasis"), music: "/music/mai-heer-teri.mp3" },
  { slug: "whispering-lotus", name: "Whispering Lotus", occasion: "Wedding", kind: "wedding", category: "Floral",
    tagline: "Lotus flowers on a misty lake", description: "Pink lotus flowers and a misty lake framed by a carved arch. Serene and romantic.",
    palette: light("#EDF0E7"), art: card("whispering-lotus"), music: "/music/mai-heer-teri.mp3" },
];
