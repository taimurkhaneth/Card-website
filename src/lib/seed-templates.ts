import type { Fonts, Kind, Layout, Palette } from "./types";

type Seed = {
  slug: string; name: string; tagline: string; description: string;
  category: string; kind: Kind; layout: Layout; palette: Palette; fonts: Fonts;
  pricePkr: number; comparePkr?: number; priceUsd: number; compareUsd?: number; featured?: boolean;
};

const F = {
  mehrab: { display: "'Marcellus', serif", script: "'Great Vibes', cursive", body: "'Lora', serif" },
  curtain: { display: "'Playfair Display', serif", script: "'Pinyon Script', cursive", body: "'Cormorant Garamond', serif" },
  floral: { display: "'Cormorant Garamond', serif", script: "'Parisienne', cursive", body: "'Lora', serif" },
  mehndi: { display: "'Yeseva One', serif", script: "'Great Vibes', cursive", body: "'Jost', sans-serif" },
  modern: { display: "'Bodoni Moda', serif", script: "'Italiana', serif", body: "'Jost', sans-serif" },
  reel: { display: "'Italiana', serif", script: "'Pinyon Script', cursive", body: "'Jost', sans-serif" },
  party: { display: "'Fredoka', sans-serif", script: "'Fredoka', sans-serif", body: "'Fredoka', sans-serif" },
};

export const seedTemplates: Seed[] = [
  {
    slug: "rasm", name: "Rasm", tagline: "The house design: pearl, aubergine and champagne",
    description: "Our signature card. Carved doors open onto a pearl arch traced in champagne gold, with a blush glow behind the names. Made for a Nikkah or a full wedding.",
    category: "Signature", kind: "wedding", layout: "mehrab", featured: true,
    palette: { bg: "#F7EDE8", surface: "#FFFFFF", ink: "#54263F", muted: "#8A6A78", accent: "#54263F", accent2: "#E8BFC5", gold: "#C49A62" },
    fonts: F.mehrab, pricePkr: 6500, comparePkr: 9000, priceUsd: 45, compareUsd: 65,
  },
  {
    slug: "aubergine-darbar", name: "Aubergine Darbar", tagline: "Aubergine velvet and champagne gold",
    description: "Velvet curtains in deep aubergine draw back on a champagne filigree frame. Regal for a Baraat or Walima evening.",
    category: "Signature", kind: "wedding", layout: "curtain", featured: true,
    palette: { bg: "#3A1829", surface: "#4A2237", ink: "#F7EDE8", muted: "#E2C3C8", accent: "#C49A62", accent2: "#6B2F50", gold: "#D2AE7A" },
    fonts: F.curtain, pricePkr: 9000, comparePkr: 12500, priceUsd: 65, compareUsd: 90,
  },
  {
    slug: "noor-e-mehrab", name: "Noor-e-Mehrab", tagline: "Carved doors open onto an emerald arch",
    description: "Two jaali doors swing open onto an arch lined in gold. Bismillah at the top, each function in its own arched panel. Made for Nikkah and full wedding cards.",
    category: "Islamic", kind: "wedding", layout: "mehrab", featured: true,
    palette: { bg: "#0F3B33", surface: "#134A40", ink: "#F4EAD3", muted: "#C9D3C3", accent: "#D4B062", accent2: "#7FB79F", gold: "#D9B66A" },
    fonts: F.mehrab, pricePkr: 6500, comparePkr: 9000, priceUsd: 45, compareUsd: 65,
  },
  {
    slug: "safed-mehrab", name: "Safed Mehrab", tagline: "Ivory marble and sapphire inlay",
    description: "The quiet sister of Noor-e-Mehrab: ivory stone, deep sapphire lines and a single gold star between sections.",
    category: "Islamic", kind: "wedding", layout: "mehrab",
    palette: { bg: "#F5F1E8", surface: "#FFFFFF", ink: "#1D2A4D", muted: "#5D6680", accent: "#24407A", accent2: "#8EA3C9", gold: "#B08A3E" },
    fonts: F.mehrab, pricePkr: 5500, comparePkr: 7500, priceUsd: 40, compareUsd: 55,
  },
  {
    slug: "haramain", name: "Haramain", tagline: "For a Nikkah held close to the Haram",
    description: "Green and gold with a domed arch, written for Nikkah ceremonies and Umrah-season weddings.",
    category: "Islamic", kind: "wedding", layout: "mehrab",
    palette: { bg: "#F2EEE3", surface: "#FBF9F3", ink: "#183A2A", muted: "#5A6B5F", accent: "#1F5C3F", accent2: "#A9C4A8", gold: "#B9913F" },
    fonts: F.mehrab, pricePkr: 5000, priceUsd: 35, compareUsd: 50,
  },
  {
    slug: "shahi-darbar", name: "Shahi Darbar", tagline: "Velvet curtains part on a royal court",
    description: "Maroon velvet curtains draw back with a gold tassel. Filigree corners, double-ruled event frames, a Baraat that feels like an entrance.",
    category: "Luxury", kind: "wedding", layout: "curtain", featured: true,
    palette: { bg: "#3D0A16", surface: "#4E1020", ink: "#F6E7C8", muted: "#D9BFA0", accent: "#C99A3C", accent2: "#8C1C33", gold: "#E2BC6B" },
    fonts: F.curtain, pricePkr: 9000, comparePkr: 12500, priceUsd: 65, compareUsd: 90,
  },
  {
    slug: "neelam", name: "Neelam", tagline: "Sapphire velvet with antique gold",
    description: "The Darbar card in midnight blue. Strong for Walima receptions and evening functions.",
    category: "Luxury", kind: "wedding", layout: "curtain",
    palette: { bg: "#0E1A3A", surface: "#16254D", ink: "#EFE6CF", muted: "#B9B9C9", accent: "#C8A24E", accent2: "#2D4789", gold: "#D7B66C" },
    fonts: F.curtain, pricePkr: 8500, comparePkr: 11000, priceUsd: 60, compareUsd: 80,
  },
  {
    slug: "gulnar", name: "Gulnar", tagline: "An envelope sealed in wax, roses inside",
    description: "Guests break a wax seal with your initials. Inside: blush paper, painted roses and soft script names.",
    category: "Classic", kind: "wedding", layout: "floral", featured: true,
    palette: { bg: "#FBF1EF", surface: "#FFFFFF", ink: "#4A2630", muted: "#8A6670", accent: "#C25B70", accent2: "#8FA586", gold: "#C49A6C" },
    fonts: F.floral, pricePkr: 5000, comparePkr: 7000, priceUsd: 35, compareUsd: 50,
  },
  {
    slug: "gul-e-lala", name: "Gul-e-Lala", tagline: "Peach blossom and sage leaves",
    description: "Warm peach florals on a sage-tinted sheet. Light and easy for an engagement or a daytime Nikkah.",
    category: "Classic", kind: "wedding", layout: "floral",
    palette: { bg: "#F3F4EC", surface: "#FFFFFF", ink: "#36412F", muted: "#6E7866", accent: "#E08C6A", accent2: "#7E9A74", gold: "#B79A68" },
    fonts: F.floral, pricePkr: 4000, priceUsd: 30, compareUsd: 45,
  },
  {
    slug: "genda-raat", name: "Genda Raat", tagline: "Marigold strings for a Mehndi night",
    description: "Strings of genda phool drop in, then turmeric yellow, parrot green and rani pink take over. Loud in the right way.",
    category: "Mehndi", kind: "wedding", layout: "mehndi", featured: true,
    palette: { bg: "#FFF4D6", surface: "#FFFFFF", ink: "#3B2A06", muted: "#7A6431", accent: "#F29E1F", accent2: "#D7266A", gold: "#4E8A2E" },
    fonts: F.mehndi, pricePkr: 4500, comparePkr: 6000, priceUsd: 30, compareUsd: 45,
  },
  {
    slug: "dholki-nights", name: "Dholki Nights", tagline: "Teal and rani pink after dark",
    description: "The Mehndi card at night: deep teal background, pink and gold flowers, made for Dholki and Mayun evenings.",
    category: "Mehndi", kind: "wedding", layout: "mehndi",
    palette: { bg: "#0E3B43", surface: "#124750", ink: "#FFF1DA", muted: "#BFD6D2", accent: "#F2B33D", accent2: "#E64B8B", gold: "#F2B33D" },
    fonts: F.mehndi, pricePkr: 4500, priceUsd: 30, compareUsd: 45,
  },
  {
    slug: "noor", name: "Noor", tagline: "Black, white and one line of gold",
    description: "Names set huge in Bodoni like a film title, dates as big numerals, nothing extra. For couples who want it modern.",
    category: "Modern", kind: "wedding", layout: "modern", featured: true,
    palette: { bg: "#141414", surface: "#1E1E1E", ink: "#F3F0EA", muted: "#A7A29A", accent: "#CDAF6E", accent2: "#5B5B5B", gold: "#CDAF6E" },
    fonts: F.modern, pricePkr: 5500, comparePkr: 7500, priceUsd: 40, compareUsd: 55,
  },
  {
    slug: "sada", name: "Sada", tagline: "White paper, black ink, a red stamp",
    description: "The lightest card in the collection. Editorial type, wide margins and a single vermilion seal.",
    category: "Modern", kind: "wedding", layout: "modern",
    palette: { bg: "#FAFAF7", surface: "#FFFFFF", ink: "#161616", muted: "#6B6B66", accent: "#B3261E", accent2: "#D9D6CF", gold: "#B3261E" },
    fonts: F.modern, pricePkr: 3500, priceUsd: 25, compareUsd: 40,
  },
  {
    slug: "reel", name: "Reel", tagline: "Your own photo, played like a film",
    description: "Upload a photo of the two of you. It slowly pans behind the text like the opening of a film. Works without a photo too.",
    category: "Film", kind: "wedding", layout: "reel", featured: true,
    palette: { bg: "#17130F", surface: "#221C16", ink: "#FBF4E8", muted: "#CDBFAA", accent: "#E7C58B", accent2: "#7A4B35", gold: "#E7C58B" },
    fonts: F.reel, pricePkr: 7500, comparePkr: 10000, priceUsd: 55, compareUsd: 75,
  },
  {
    slug: "confetti-party", name: "Confetti Party", tagline: "A gift box that pops open",
    description: "Guests tap a gift box, the lid flies off and confetti falls. Balloons, a big age number, and the party details.",
    category: "Birthday", kind: "birthday", layout: "party", featured: true,
    palette: { bg: "#FFF6E9", surface: "#FFFFFF", ink: "#2C1B4D", muted: "#6B5B86", accent: "#FF5D8F", accent2: "#3EC1D3", gold: "#FFC43D" },
    fonts: F.party, pricePkr: 3000, comparePkr: 4500, priceUsd: 20, compareUsd: 30,
  },
  {
    slug: "little-prince", name: "Little Prince", tagline: "Blue skies and a crown",
    description: "Sky blue and sunshine yellow for a first birthday or a little one's party.",
    category: "Birthday", kind: "birthday", layout: "party",
    palette: { bg: "#EAF5FF", surface: "#FFFFFF", ink: "#16325C", muted: "#56709A", accent: "#3D8BFD", accent2: "#FFB703", gold: "#FFB703" },
    fonts: F.party, pricePkr: 3000, priceUsd: 20, compareUsd: 30,
  },
];
