/** Video invitations. Each is a finished film that we personalise to order. */
export type VideoSong = { id: string; label: string; src?: string };
export type VideoDesign = {
  slug: string;
  name: string;
  /** Function shown on the card, e.g. "Birthday". */
  occasion: string;
  /** Catalogue tab it belongs to. */
  tab: "birthday" | "wedding";
  /** Occasion pages that list it. */
  occasionKeys: string[];
  seconds: number;
  tagline: string;
  description: string;
  /** Songs a visitor can hear it with. The first is the one in the film. */
  songs: VideoSong[];
  poster: string;
  src: string;
  preview: string;
};

const v = (slug: string, d: Omit<VideoDesign, "slug" | "poster" | "src" | "preview">): VideoDesign => ({
  slug, ...d, poster: `/videos/${slug}.webp`, src: `/videos/${slug}.mp4`, preview: `/videos/${slug}-preview.mp4`,
});

const WEDDING_SONGS: VideoSong[] = [
  { id: "bismillah", label: "Bismillah" },
  { id: "kudmayi", label: "Kudmayi", src: "/music/kudmayi.mp3" },
  { id: "mai-heer-teri", label: "Mai Heer Teri", src: "/music/mai-heer-teri.mp3" },
  { id: "o-piya", label: "O Piya", src: "/music/o-piya.mp3" },
  { id: "aaj-sajeya", label: "Aaj Sajeya", src: "/music/aaj-sajeya.mp3" },
  { id: "chaap-tilak", label: "Chaap Tilak", src: "/music/chaap-tilak.mp3" },
  { id: "ishq-sufiyana", label: "Ishq Sufiyana", src: "/music/ishq-sufiyana.mp3" },
];

const KIDS_SONGS: VideoSong[] = [
  { id: "happy-birthday-school", label: "Happy Birthday", src: "/music/happy-birthday-school.mp3" },
  { id: "birthday-joy", label: "Birthday Joy", src: "/music/birthday-joy.mp3" },
  { id: "happy-birthday-fun", label: "Party Time", src: "/music/happy-birthday-fun.mp3" },
  { id: "kids-play", label: "Playtime", src: "/music/kids-play.mp3" },
  { id: "pooh", label: "Winnie the Pooh", src: "/music/pooh.mp3" },
  { id: "married-life", label: "Married Life", src: "/music/married-life.mp3" },
  { id: "inside-out", label: "Inside Out", src: "/music/inside-out.mp3" },
];

export const VIDEOS: VideoDesign[] = [
  v("bismillah-nikah", {
    name: "Bismillah Nikah", occasion: "Nikah", tab: "wedding", occasionKeys: ["nikah", "wedding"], seconds: 39,
    tagline: "Carved doors open onto your nikah card",
    description: "Rose petals drift as the palace doors part, and your card settles into view with the couple's names, a dua and your RSVP number.",
    songs: WEDDING_SONGS,
  }),
  v("two-hearts-nikah", {
    name: "Two Hearts, One Promise", occasion: "Nikah", tab: "wedding", occasionKeys: ["nikah", "wedding"], seconds: 29,
    tagline: "From the palace gate to your nikah card",
    description: "Petals fall through a palace gateway, a verse on pairs rests on a carved Quran stand, the couple sit beneath a floral jharokha, and the card unfolds with the families' names, date, venue and RSVP.",
    songs: [{ id: "original", label: "Original score" }, ...WEDDING_SONGS.map(x => x.id === "bismillah" ? { ...x, src: "/music/bismillah.mp3" } : x)],
  }),
  v("gingerbread-wonderland", {
    name: "Gingerbread Wonderland", occasion: "Birthday", tab: "birthday", occasionKeys: ["birthday"], seconds: 24,
    tagline: "A sugar-frosted castle for a sweet celebration",
    description: "Gingerbread friends wave from a candy castle while the name, date, time and venue sparkle in across the sky.",
    songs: [{ id: "original", label: "Original score" }, ...KIDS_SONGS],
  }),
  v("fairy-garden", {
    name: "Enchanted Fairy Garden", occasion: "Birthday", tab: "birthday", occasionKeys: ["birthday"], seconds: 24,
    tagline: "Once upon a time, in an enchanted garden",
    description: "A fairy flies through a storybook forest and delivers a sealed letter that opens into the party details.",
    songs: [{ id: "original", label: "Original score" }, ...KIDS_SONGS],
  }),
  v("birthday-express", {
    name: "Birthday Express", occasion: "Birthday", tab: "birthday", occasionKeys: ["birthday"], seconds: 27,
    tagline: "All aboard for the party",
    description: "A little steam train puffs through the countryside to a garden full of balloons, then pulls up at a rose-framed sign with every detail.",
    songs: [{ id: "original", label: "Original score" }, ...KIDS_SONGS],
  }),
  v("silly-goose-garden", {
    name: "Silly Goose Garden", occasion: "Birthday", tab: "birthday", occasionKeys: ["birthday"], seconds: 32,
    tagline: "A little something to honk about",
    description: "Watercolour geese in blue bows waddle through a spring meadow, from the invitation to the picnic to the RSVP.",
    songs: [{ id: "original", label: "Original score" }, ...KIDS_SONGS],
  }),
];

export const videoBySlug = (slug: string) => VIDEOS.find(x => x.slug === slug);
export const clock = (s: number) => `0:${String(s).padStart(2, "0")}`;
