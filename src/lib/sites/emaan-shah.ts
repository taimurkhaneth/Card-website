/* Sample birthday Dawatnama. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/emaan-shah";
const M = "/music/kids-play.mp3";

export const emaanShah: WeddingSite = {
  slug: "emaan-shah",
  sample: true,
  theme: "mela",
  kid: { name: "Emaan", full: "Emaan Shah", urdu: "ایمان شاہ", age: 6, hosts: "Mr & Mrs Shah", son: false,
    welcome: "A whole fair for Emaan's sixth birthday!", note: "Rides, games and a cotton candy stall for everyone." },
  bride: "Emaan", groom: "Emaan", brideFull: "Emaan Shah", groomFull: "Emaan Shah", urdu: "ایمان شاہ",
  groomFamily: "Mr & Mrs Shah", brideFamily: "Mr & Mrs Shah", city: "Lahore, Pakistan", bismillah: false,
  hero: `${A}/fair.webp`,
  music: M,
  rsvpBy: "2027-03-17",
  closing: "Thank you for coming to Emaan's mela.",
  art: {
    night: `${A}/night.webp`,
    fair: `${A}/fair.webp`,
    stalls: `${A}/stalls.webp`,
    wheel: `${A}/wheel.webp`,
    horse: `${A}/horse.webp`,
    rickshaw: `${A}/rickshaw.webp`,
    candy: `${A}/candy.webp`,
    balloons: `${A}/balloons.webp`,
  },
  events: [
    { id: "party", name: "Birthday mela", date: "2027-03-27", time: "16:30", end: "20:00", venue: "Joy Land Family Park", city: "Lahore",
      dress: "Bright colours, comfy shoes", line: "", images: [], music: M },
  ],
  families: ([
    ["Ahmed Family", "Mrs Sana Ahmed", 4],
    ["Khan Family", "Mr Bilal Khan", 3],
    ["Raza Family", "Mrs Hira Raza", 4],
    ["Malik Family", "Mr Usman Malik", 3],
    ["Hussain Family", "Mrs Noor Hussain", 4],
    ["Siddiqui Family", "Mr Farhan Siddiqui", 3],
    ["Ali Family", "Mrs Maryam Ali", 4],
    ["Sheikh Family", "Mr Hamza Sheikh", 3],
  ] as [string, string, number][]).map(([name, contact, seats], i) => ({
    slug: `emaan-shah-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
