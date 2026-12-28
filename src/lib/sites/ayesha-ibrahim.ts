/* Sample wedding Dawatnama. All people and families are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/ayesha-ibrahim";
const M = "/music/bismillah.mp3";

export const ayeshaIbrahim: WeddingSite = {
  slug: "ayesha-ibrahim",
  sample: true,
  theme: "film",
  bride: "Ayesha",
  groom: "Ibrahim",
  brideFull: "Ayesha Mahmood",
  groomFull: "Ibrahim Rehman",
  urdu: "ابراہیم و عائشہ",
  groomFamily: "Rehman Family",
  brideFamily: "Mahmood Family",
  city: "Islamabad, Pakistan",
  bismillah: true,
  hero: `${A}/s_0.webp`,
  film: {
    seal: `${A}/s_5.webp`, // add src: `${A}/film.mp4` once the film is uploaded
    stills: [[0, `${A}/s_0.webp`], [5.3, `${A}/s_5.webp`], [10.7, `${A}/s_10.webp`], [15, `${A}/s_15.webp`], [19.45, `${A}/s_19.webp`], [25.45, `${A}/s_25.webp`]],
    hero: [0, 4.85], letter: [5.3, 9.2], count: [9.2, 10.7], events: [[10.7, 14.85], [15, 19.3], [19.45, 20.95]], end: [25.45, 29],
    tagline: "A new chapter in our dastaan",
    note: "Your presence is the blessing we are asking for. Over three evenings in May, two families become one, and it would not be complete without the people who have loved us all our lives. Come eat with us, dance with us, make dua with us and stay late. We have saved you a place.",
  },
  intro: "Together with their families, we joyfully invite you to the wedding of",
  groomParents: "Mr & Mrs Khalid Rehman",
  brideParents: "Mr & Mrs Tariq Mahmood",
  rsvpBy: "2027-05-01",
  closing: "We cannot wait to see you there.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-05-14", time: "19:00", venue: "Islamabad Club, Grand Lawn", city: "Islamabad",
      dress: "Yellows, marigold and greens", colours: ["#F2C84B", "#E08A2E", "#6E9A4E"], line: "The first evening", images: [], music: M,
      plan: [["7:00 PM", "Arrival, gajray and dholki"], ["8:30 PM", "Mehndi rasm for the bride"], ["9:30 PM", "Performances by both families"], ["10:30 PM", "Dinner under the lanterns"]] },
    { id: "baraat", name: "Baraat", urdu: "بارات و نکاح", date: "2027-05-16", time: "16:00", venue: "Islamabad Marriott Hotel, Grand Ballroom", city: "Islamabad",
      dress: "Formal, rich jewel tones", colours: ["#8E1F2F", "#1F4E4A", "#C9A15A"], line: "The wedding day", images: [], music: M,
      plan: [["4:00 PM", "Arrival of the baraat"], ["5:00 PM", "Nikah ceremony"], ["7:00 PM", "Dinner is served"], ["9:00 PM", "Rukhsati"]] },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-05-17", time: "20:00", venue: "Islamabad Serena Hotel, Margalla Hall", city: "Islamabad",
      dress: "Formal, pastels, lavender and ivory", colours: ["#B9A6D6", "#E8D9C4", "#F3EDE2"], line: "The celebration", images: [], music: M,
      plan: [["8:00 PM", "Welcome of guests"], ["8:45 PM", "Entry of the couple"], ["9:30 PM", "Walima dinner"], ["11:00 PM", "Family photographs"]] },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYY"],
    ["Qazi Family", "Mariam Qazi", 2, "NYY"],
    ["Siddiqui Family", "Faris Siddiqui", 4, "YYY"],
    ["Mir Family", "Anum Mir", 3, "YYN"],
    ["Hashmi Family", "Daniyal Hashmi", 4, "NYY"],
    ["Chughtai Family", "Mehak Chughtai", 2, "YYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYY"],
    ["Lodhi Family", "Emaan Lodhi", 4, "YYY"],
    ["Kazmi Family", "Adeel Kazmi", 6, "YYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "NYY"],
    ["Nawaz Family", "Taha Nawaz", 5, "YYY"],
    ["Jafri Family", "Areej Jafri", 3, "YYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `ayesha-ibrahim-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
