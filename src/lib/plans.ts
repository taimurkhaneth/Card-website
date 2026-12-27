/** The four ways to send an invitation, and their prices. One place, used by the pricing page and every design page. */
export type PlanKey = "still" | "animated" | "dawatnama" | "guests";
export type Plan = { key: PlanKey; name: string; pkr: number; usd: number; days: string; short: string; points: string[]; href: string };

export const PLANS: Plan[] = [
  { key: "still", name: "Picture card", pkr: 1500, usd: 12, days: "1 day", href: "/designs?f=static",
    short: "A finished illustrated card with your names, shared as a picture and a link.",
    points: ["Your names, date and venue on the artwork", "Plays music when opened", "One link for WhatsApp", "English or Urdu wording"] },
  { key: "animated", name: "Animated card", pkr: 2500, usd: 19, days: "2 days", href: "/designs?f=animated",
    short: "A card that opens and moves as guests tap it, with music.",
    points: ["Everything in the still card", "Moving pieces and page turns", "Directions and add to calendar", "RSVP replies to your dashboard"] },
  { key: "dawatnama", name: "Dawatnama", pkr: 6000, usd: 45, days: "2 to 3 days", href: "/designs?f=sample",
    short: "Your own invitation pages for every function, shared as one link.",
    points: ["Every function, each with its own page", "Story opening, music and countdown", "Directions, calendar and RSVP", "English and Urdu, with a replies page"] },
  { key: "guests", name: "Dawatnama with guest list", pkr: 10000, usd: 75, days: "3 to 4 days", href: "/designs?f=sample",
    short: "The Dawatnama, with a private link for every family.",
    points: ["Everything in the Dawatnama", "A personal link that greets each family by name", "Each family sees only its own functions and seats", "Live headcount and who has opened their card"] },
];
export const PLAN = Object.fromEntries(PLANS.map(p => [p.key, p])) as Record<PlanKey, Plan>;
