export type SiteEvent = {
  id: string; name: string; date: string; time: string; venue: string; city: string; dress: string;
  images: string[]; music: string; line: string; map?: string;
};
export type SiteFamily = { slug: string; name: string; contact: string; seats: number; events: string[] };
export type WeddingSite = {
  slug: string; sample: boolean;
  bride: string; groom: string; brideFull: string; groomFull: string; urdu: string;
  groomFamily: string; brideFamily: string; city: string; bismillah: boolean;
  hero: string; music: string;
  events: SiteEvent[]; families: SiteFamily[];
};
export type SiteReply = { event: string; status: "yes" | "no"; count: number; message: string };
