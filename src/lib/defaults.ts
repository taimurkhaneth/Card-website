import type { Content, EventItem, Kind } from "./types";

export function defaultContent(kind: Kind): Content {
  if (kind === "birthday") {
    return {
      kind,
      brideName: "", groomName: "", brideFamily: "", groomFamily: "",
      personName: "Zoya", ageText: "5", eventTitle: "Birthday party",
      showBismillah: false, verse: "", verseSource: "",
      intro: "You are invited to",
      message: "Come celebrate with cake, games and a lot of noise. Bring your best party hat.",
      urduMessage: "",
      closing: "See you there",
      hashtag: "#ZoyaTurns5",
      coverPhoto: "", musicUrl: "",
      contacts: [{ name: "Sana", relation: "Mother", phone: "+92 300 1234567" }],
      showCountdown: true, showRsvp: true, showWishes: true, rsvpBy: "",
    };
  }
  return {
    kind,
    brideName: "Ayesha", groomName: "Hamza",
    brideFamily: "Daughter of Mr. & Mrs. Tariq Mehmood",
    groomFamily: "Son of Mr. & Mrs. Khalid Rasheed",
    personName: "", ageText: "", eventTitle: "",
    showBismillah: true,
    verse: "And among His signs is that He created for you mates from among yourselves, that you may find tranquillity in them.",
    verseSource: "Surah Ar-Rum, 30:21",
    intro: "Together with their families",
    message: "We request the honour of your presence and your prayers as we celebrate the wedding of our children.",
    urduMessage: "آپ کی تشریف آوری ہمارے لیے باعثِ مسرت ہوگی",
    closing: "With love and duas",
    hashtag: "#HamzaWedsAyesha",
    coverPhoto: "", musicUrl: "",
    contacts: [
      { name: "Tariq Mehmood", relation: "Bride's family", phone: "+92 300 1234567" },
      { name: "Khalid Rasheed", relation: "Groom's family", phone: "+92 321 7654321" },
    ],
    showCountdown: true, showRsvp: true, showWishes: true, rsvpBy: "",
  };
}

function addDays(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

export function defaultEvents(kind: Kind): Omit<EventItem, "id">[] {
  if (kind === "birthday") {
    return [{ name: "Birthday party", date: addDays(30), startTime: "16:00", endTime: "19:00", venue: "Jungle Play Café", address: "F-7 Markaz, Islamabad", mapUrl: "", dressCode: "Anything with sparkles", note: "" }];
  }
  return [
    { name: "Mehndi", date: addDays(45), startTime: "19:30", endTime: "", venue: "Bride's residence", address: "House 12, Street 4, DHA Phase 2, Islamabad", mapUrl: "", dressCode: "Yellow and green", note: "" },
    { name: "Nikkah & Baraat", date: addDays(46), startTime: "19:00", endTime: "", venue: "Pearl Continental Marquee", address: "Mall Road, Rawalpindi", mapUrl: "", dressCode: "", note: "Nikkah at 7:30 pm, dinner after Isha" },
    { name: "Walima", date: addDays(48), startTime: "20:00", endTime: "", venue: "Serena Hotel, Grand Ballroom", address: "Khayaban-e-Suharwardy, Islamabad", mapUrl: "", dressCode: "Formal", note: "" },
  ];
}

export function mergeContent(kind: Kind, raw: unknown): Content {
  const base = defaultContent(kind);
  if (!raw || typeof raw !== "object") return base;
  return { ...base, ...(raw as Partial<Content>), kind };
}

export const PLAN_LABEL: Record<string, string> = {
  none: "Not activated",
  basic: "Invitation",
  guests: "Invitation + Guest list",
};
