export type Format = "static" | "animated" | "video";
export const FORMATS: { id: Format; label: string; blurb: string }[] = [
  { id: "static", label: "Static", blurb: "One still card, beautifully illustrated" },
  { id: "animated", label: "Animated", blurb: "Cards that move as guests open them" },
];
export type Layout = "mehrab" | "curtain" | "floral" | "mehndi" | "modern" | "reel" | "party" | "art";

/** An illustrated design: the artwork is a picture, the words are written live over it. */
export type ArtSpec = {
  variant: "card" | "full";   // card: picture panel above words on paper; full: words inside the painting
  image: string;              // /designs/<slug>.webp
  top: number;                // full: where the words start, % of the card height
  bottom: number;             // full: where the words end
  x?: number;                 // full: centre of the words, % of width (default 50)
  dark?: boolean;             // light words on a dark ground
  nameColor?: string;         // names; default gold
  w?: number;                 // full: width of the words, % of the card (default 72)
  style?: "wedding" | "anniv" | "islamic" | "kids" | "adult" | "aqiqah" | "gender"; // word layout drawn on the artwork
  type?: string; // typography set for the words (see TYPE_SETS in Art.tsx)
  ink?: string;               // small text colour sampled from the artwork
  accent?: string;            // highlight colour (kids badge and names, Aqiqah baby name)
  bg?: string;                // ground colour of the word area
  fixed?: boolean;            // static card: the artwork already carries its wording, shown as drawn
  sample?: { kicker?: string; title?: string; sub?: string; name?: string; age?: string; urdu?: string; venue?: string; closing?: string };
};
export type Kind = "wedding" | "birthday" | "event";
export type Plan = "none" | "basic" | "guests";

export type Palette = {
  bg: string;       // page background
  surface: string;  // cards / panels
  ink: string;      // main text
  muted: string;    // secondary text
  accent: string;   // primary decorative colour
  accent2: string;  // secondary decorative colour
  gold: string;     // ornament / metallic line colour
};

export type Fonts = {
  display: string;  // headings, dates
  script: string;   // names
  body: string;     // paragraphs
};

export type TemplateRow = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  kind: Kind;
  layout: Layout;
  palette: Palette;
  fonts: Fonts;
  pricePkr: number;
  comparePkr: number | null;
  priceUsd: number;
  compareUsd: number | null;
  featured: boolean;
  active: boolean;
  sort: number;
  art: ArtSpec | null;
  music: string;              // demo soundtrack, /music/<file>.mp3
  occasion: string;           // the function the artwork was drawn for, e.g. Nikah
  format: Format;             // static, animated or video
};

export type Contact = { name: string; relation: string; phone: string };

export type Content = {
  kind: Kind;
  brideName: string;
  groomName: string;
  brideFamily: string;
  groomFamily: string;
  personName: string;
  ageText: string;
  eventTitle: string;
  showBismillah: boolean;
  verse: string;
  verseSource: string;
  intro: string;
  message: string;
  urduMessage: string;
  closing: string;
  hashtag: string;
  coverPhoto: string;
  musicUrl: string;
  contacts: Contact[];
  showCountdown: boolean;
  showRsvp: boolean;
  showWishes: boolean;
  rsvpBy: string;
};

export type EventItem = {
  id: string;
  name: string;
  date: string;       // YYYY-MM-DD
  startTime: string;  // HH:MM
  endTime: string;
  venue: string;
  address: string;
  mapUrl: string;
  dressCode: string;
  note: string;
};

export type GuestView = {
  id: string;
  token: string;
  name: string;
  seats: number;
  eventIds: string[];
};
