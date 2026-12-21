export type SiteEvent = {
  id: string; name: string; date: string; time: string; /** Optional end time, HH:MM. */ end?: string; venue: string; city: string; dress: string;
  images: string[]; music: string; line: string; map?: string;
  /** City-map theme: which venue on the illustrated map. */
  spot?: string;
  urdu?: string; colours?: string[]; video?: { src: string; poster: string };
};
export type SiteFamily = { slug: string; name: string; contact: string; seats: number; events: string[] };
export type WeddingSite = {
  slug: string; sample: boolean;
  /** Hidden sites are kept in the code but not served or listed. */
  hidden?: boolean;
  bride: string; groom: string; brideFull: string; groomFull: string; urdu: string;
  groomFamily: string; brideFamily: string; city: string; bismillah: boolean;
  hero: string; music: string;
  /** "window": arched window layout. "book": door, hold-to-meet, painted chapters. */
  theme?: "window" | "book" | "farmaan" | "lanterns" | "henna" | "truck" | "map" | "princess" | "fairy" | "mermaid" | "unicorn" | "ballerina" | "space" | "dino" | "safari" | "pirate" | "shalimar" | "phulkari" | "radio" | "sheesh" | "album" | "qaleen" | "hala" | "shiraz" | "tea" | "painter" | "sea" | "fire" | "camp" | "origami" | "felt" | "bulbul" | "rain";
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
    spots: Record<string, { x: number; y: number; icon: string; name: string }> };
  night?: { garden: string; frame: string; lit: string; unlit: string; sky: string; ending: string };
  /** Pieces of the royal scroll (farmaan theme). */
  scroll?: { rolled: string; roller: string; seal: string; sealBroken: string; tassel: string; tasselSingle?: string; stamp: string; headpiece: string; border: string; paper: string };
  events: SiteEvent[]; families: SiteFamily[];
};
export type SiteReply = { event: string; status: "yes" | "no"; count: number; message: string };
