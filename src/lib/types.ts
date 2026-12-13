export type Layout = "mehrab" | "curtain" | "floral" | "mehndi" | "modern" | "reel" | "party";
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
