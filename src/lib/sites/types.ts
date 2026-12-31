export type SiteEvent = {
  id: string; name: string; date: string; time: string; /** Optional end time, HH:MM. */ end?: string; venue: string; city: string; dress: string;
  images: string[]; music: string; line: string; map?: string;
  /** City-map theme: which venue on the illustrated map. */
  spot?: string;
  urdu?: string; colours?: string[]; video?: { src: string; poster: string };
  /** Optional running order for the evening: [time, what happens]. */
  plan?: [string, string][];
};
export type SiteFamily = { slug: string; name: string; contact: string; seats: number; events: string[] };
/** A wedding Dawatnama described by data: which pictures make the opening, the names page, each
 *  celebration, the reply and the ending. Keys refer to `art`. */
export type Look = {
  open: {
    kind: "zoom" | "doors" | "dawn" | "dim" | "iris" | "split";
    bg: string; bg2?: string; left?: string; right?: string; doorAspect?: number;
    props?: { img: string; x: number; y: number; w: number; idle?: string; go?: string; delay?: number }[];
    thread?: boolean; focus?: [number, number]; zoom?: number;
    hint: string; label: string; sound?: "sparkle" | "thread" | "beep" | "rumble";
    /** Something drifting over the opening picture: petals, stars, gold dust. */
    fx?: "petals" | "gold" | "glitter" | "stars";
  };
  hero: { bg: string; box: [number, number, number, number]; card?: boolean; dark?: boolean };
  kicker: string; eventsTitle: string; eventsSub: string; eventTag: string;
  ev: string[] | Record<string, string>; evBg?: string; mover?: string; day?: string;
  gate: { img: string; bg?: string; anim: string }; replyTitle: string; replyHint: string;
  endLine: string; fx?: "petals" | "gold" | "glitter" | "confetti" | "hearts" | "stars";
  vars: Record<string, string>;
};

export type WeddingSite = {
  slug: string; sample: boolean;
  /** Hidden sites are kept in the code but not served or listed. */
  hidden?: boolean;
  bride: string; groom: string; brideFull: string; groomFull: string; urdu: string;
  groomFamily: string; brideFamily: string; city: string; bismillah: boolean;
  /** For theme "film": one scroll-played film. Each part of the page plays its own stretch of the film
   *  ([start, end] in seconds); events take the stretches in `events` in order. */
  film?: { src?: string; seal: string; stills: [number, string][]; hero: [number, number]; letter: [number, number];
    count: [number, number]; events: [number, number][]; end: [number, number]; tagline?: string; note?: string };
  /** For theme "look": the data that dresses the Dawatnama. */
  look?: Look;
  hero: string; music: string;
  /** "window": arched window layout. "book": door, hold-to-meet, painted chapters. */
  theme?: "window" | "book" | "farmaan" | "lanterns" | "henna" | "truck" | "map" | "princess" | "fairy" | "mermaid" | "unicorn" | "ballerina" | "space" | "dino" | "safari" | "pirate" | "shalimar" | "phulkari" | "radio" | "sheesh" | "album" | "qaleen" | "hala" | "shiraz" | "tea" | "painter" | "sea" | "fire" | "camp" | "origami" | "felt" | "bulbul" | "rain" | "look" | "candy" | "mela" | "bunny" | "robot" | "farm" | "planet" | "popup" | "islands" | "marble" | "ladybug" | "quilt" | "hoop" | "valley" | "puzzle" | "lace" | "film";
  /** Children's birthday sites. The couple fields are unused for these. */
  kid?: { name: string; full: string; urdu: string; age: number; hosts: string; welcome?: string; note?: string; son?: boolean;
    /** An Aqiqah website: no age, the name's meaning instead. */ aqiqah?: boolean; meaning?: string };
  /** Pictures for the children's themes, by name. */
  art?: Record<string, string>;
  door?: string; apart?: string; together?: string; feast?: string; knocker?: string; bigDay?: string;
  /** Optional words; each section only shows when it is filled in. */
  intro?: string; groomParents?: string; brideParents?: string;
  story?: { year: string; place: string; text: string }[];
  rsvpBy?: string; // YYYY-MM-DD
  closing?: string;
  /** Pieces of the night garden (lanterns theme). */
  /** Pieces of the mehndi hand (henna theme). centre: the palm mandala, as fractions of the hand picture. */
  mehndi?: { hand: string; henna: string; together: string; mandala: string; paisley: string; vine: string; paper: string; centre: [number, number] };
  truck?: { closed: string; open: string; road: string; truck: string; rickshaw: string; eyes: string; roses: string; peacock: string; border: string; panel: [number, number, number, number] };
  /** City-map theme. spots: venue positions on the map in %, landmarks: story places on the map. */
  cityMap?: { map: string; folded: string; cartouche: string; balloon: string; pin: string; compass: string;
    /** Optional dressing: colours and fonts (CSS variables), where the names sit on the cartouche picture
     *  ([left, top, right, bottom] in %), the opening words and the line under the names. */
    vars?: Record<string, string>; cartBox?: [number, number, number, number]; hint?: [string, string]; kicker?: string; fx?: "petals" | "gold" | "glitter" | "stars";
    /** Pieces that move on the opening picture (walk in, bloom, glide) and what each does when the guest taps;
     *  sweep reveals the map like a compass drawing a circle. */
    openProps?: { img: string; x: number; y: number; w: number; idle?: string; go?: string; delay?: number }[]; openKind?: "sweep";
    /** The opening picture is light paper: dark ink names and hint instead of white on a shadow. */
    openLight?: boolean;
    spots: Record<string, { x: number; y: number; icon: string; name: string }> };
  night?: { garden: string; frame: string; lit: string; unlit: string; sky: string; ending: string };
  /** Pieces of the royal scroll (farmaan theme). */
  scroll?: { rolled: string; roller: string; seal: string; sealBroken: string; tassel: string; tasselSingle?: string; stamp: string; headpiece: string; border: string; paper: string };
  events: SiteEvent[]; families: SiteFamily[];
};
export type SiteReply = { event: string; status: "yes" | "no"; count: number; message: string };
