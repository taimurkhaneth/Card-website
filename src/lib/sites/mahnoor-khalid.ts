/* Sample birthday Dawatnama. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/mahnoor-khalid";
const M = "/music/happy-birthday-fun.mp3";

export const mahnoorKhalid: WeddingSite = {
  slug: "mahnoor-khalid",
  sample: true,
  theme: "candy",
  kid: { name: "Mahnoor", full: "Mahnoor Khalid", urdu: "ماہ نور خالد", age: 4, hosts: "Mr & Mrs Khalid", son: false,
    welcome: "Come and find the cake castle with Mahnoor!", note: "There is a candy-making table for little guests." },
  bride: "Mahnoor", groom: "Mahnoor", brideFull: "Mahnoor Khalid", groomFull: "Mahnoor Khalid", urdu: "ماہ نور خالد",
  groomFamily: "Mr & Mrs Khalid", brideFamily: "Mr & Mrs Khalid", city: "Lahore, Pakistan", bismillah: false,
  hero: `${A}/map.webp`,
  music: M,
  rsvpBy: "2027-02-10",
  closing: "Thank you for the sweetest day.",
  art: {
    gate: `${A}/gate.webp`,
    map: `${A}/map.webp`,
    sunset: `${A}/sunset.webp`,
    car: `${A}/car.webp`,
    tree: `${A}/tree.webp`,
    house: `${A}/house.webp`,
    cake: `${A}/cake.webp`,
    candy: `${A}/candy.webp`,
  },
  events: [
    { id: "party", name: "Candy birthday party", date: "2027-02-20", time: "16:00", end: "19:00", venue: "Sugar Rush Play Café", city: "Lahore",
      dress: "Pastels and sparkles", line: "", images: [], music: M },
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
    slug: `mahnoor-khalid-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
