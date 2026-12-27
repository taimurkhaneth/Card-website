export type Format = "static" | "animated" | "video";
export const FORMATS: { id: Format; label: string; blurb: string }[] = [
  { id: "static", label: "Picture cards", blurb: "One beautiful still card with your details" },
  { id: "animated", label: "Animated cards", blurb: "Cards that move and play music when opened" },
];
export type Layout = "mehrab" | "curtain" | "floral" | "mehndi" | "modern" | "reel" | "party" | "art";

/** An illustrated design: the artwork is a picture, the words are written live over it. */
export type ArtSpec = {
  still?: boolean;            // a still card: shown as one picture with no movement
  variant: "card" | "full";   // card: picture panel above words on paper; full: words inside the painting
  image: string;              // /designs/<slug>.webp
  top: number;                // full: where the words start, % of the card height
  bottom: number;             // full: where the words end
  x?: number;                 // full: centre of the words, % of width (default 50)
  dark?: boolean;             // light words on a dark ground
  nameColor?: string;         // names; default gold
  w?: number;                 // full: width of the words, % of the card (default 72)
  plate?: "soft" | "card";    // full: a soft glow or a frosted card behind the words, for busy or textured artwork
  style?: "wedding" | "anniv" | "islamic" | "kids" | "adult" | "aqiqah" | "gender"; // word layout drawn on the artwork
  type?: string; // typography set for the words (see TYPE_SETS in Art.tsx)
  ink?: string;               // small text colour sampled from the artwork
  accent?: string;            // highlight colour (kids badge and names, Aqiqah baby name)
  bg?: string;                // ground colour of the word area
  fixed?: boolean;            // static card: the artwork already carries its wording, shown as drawn
  /** Layered animated cards: an opening, then pages that turn by themselves (see SceneStory). */
  scene?: SceneSpec;
  sample?: { kicker?: string; title?: string; sub?: string; name?: string; age?: string; urdu?: string; venue?: string; closing?: string };
};
/** Small moving things on a page. */
export type SceneFx = "petals" | "gold" | "stars" | "birds" | "doves" | "lanterns" | "garlands" | "swing" | "parrots" | "moon" | "bubbles" | "glitter" | "hearts" | "confetti" | "butterflies";
/** A picture placed on a page that moves (see the ss-a-* animations in scene.css). x, y: centre, % of the picture; w: width, % of the picture. */
export type SceneProp = {
  src: string; x: number; y: number; w: number;
  anim?: "pop" | "float" | "sway" | "swing" | "walk" | "waddle" | "swim" | "fly" | "flyin" | "flutter" | "rise" | "drift" | "spin" | "launch" | "roll" | "bloom" | "fade" | "draw" | "twinkle" | "bounce" | "stamp" | "six" | "drop" | "flip" | "write" | "rock" | "hop" | "dance";
  delay?: number; dur?: number; z?: number; flip?: boolean;
};
export type ScenePage = {
  role: "cover" | "verse" | "event" | "family" | "end";
  bg: string;
  /** Event pages: words in the event name that pick this picture (lower case). No match list = any event. */
  match?: string[];
  dark?: boolean;
  /** Where the words sit, % of the page height. */
  text?: [number, number];
  /** Words width, % of the page (default 82), and centre (default 50). */
  w?: number; x?: number;
  frame?: string; frameLit?: string;
  fx?: SceneFx[];
  /** Names on one line, with a stronger light behind the words (pages with a frame in front). */
  inline?: boolean;
  props?: SceneProp[];
  /** Evening light over the picture. */
  tint?: "dusk";
};
export type SceneSpec = {
  opening: "envelope" | "doors" | "curtains" | "shutters" | "night" | "none" | "lift";
  /** Picture shape, height ÷ width (default 16/9). Other shapes are shown whole, on a soft copy of themselves. */
  aspect?: number;
  closed: string; open?: string;
  /** The point the camera flies into, % of the picture. */
  at?: [number, number];
  /** Wax seal on the closed envelope, % of the picture, and its width in %. */
  seal?: [number, number, number];
  hint: string;
  pages: ScenePage[];
  sprites?: { lantern?: string; garland?: string; swing?: string; parrots?: string; moon?: string };
  nameColor?: string;
  /** Sample wording for the demo. */
  family?: { title: string; urdu: string; names: string[] };
  events?: { name: string; days: number; time: string; venue: string; address: string; dress?: string; note?: string }[];
  couple?: { groom: string; bride: string; groomFamily: string; brideFamily: string };
  /** Birthday sample: the child and the age. */
  child?: { name: string; age: string; intro?: string; message?: string };
  /** Aqiqah and other events: the sample title and wording. */
  title?: { title: string; intro?: string; message?: string; closing?: string };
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
  /** Layered cards: the family page, one name per line, with an optional heading. */
  familyTitle?: string;
  familyList?: string;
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
