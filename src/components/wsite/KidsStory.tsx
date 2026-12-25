"use client";
/* eslint-disable @next/next/no-img-element */
/* Six birthday themes built from one story: an opening, the name, a welcome, something that travels,
   the party details, an age reveal, the child, a reply and an ending. Each theme picks its own pictures and moments. */
import { useMemo, useRef, useState } from "react";
import { Ambient, type AmbientTheme } from "@/components/invite/Ambient";
import type { SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { at, Countdown, dayLine, downloadIcs, timeLine, useMusic } from "./WeddingSite";
import { childWord, Footer, ReplyBody, replyBy, rnd, seatsLine, sound, SoundButton, turning, useInView, useOpening, useProgress } from "./kids";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/parisienne/400.css";
import "@fontsource/lilita-one/400.css";
import "@fontsource/chewy/400.css";
import "@fontsource/sniglet/800.css";
import "@fontsource/cinzel-decorative/700.css";
import "@fontsource/eb-garamond/500.css";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/700.css";
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/500-italic.css";
import "@fontsource/pacifico/400.css";
import "@fontsource/comfortaa/700.css";
import "@fontsource/great-vibes/400.css";
import "@fontsource/gluten/600.css";
import "@fontsource/marcellus/400.css";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/700.css";
import "./story.css";

type Fx = "shoot" | "spin" | "flag" | "puff" | "scope" | "dig" | "burst" | "curtain" | "press" | "roar" | "stamp" | "hoist" | "pop" | "ring" | "glow";
type Theme = {
  open: { kind: "pair" | "box" | "launch"; closed: string; open: string; hints: string[]; done: string; focus: [number, number]; zoom: number; cracks?: boolean; extra?: string; extraAt?: [number, number, number] };
  hero: { img: string; kicker: string; above?: boolean };
  party: string; dear: string;
  mover?: { img: string; kicker: (f?: SiteFamily) => string; line: string; rotate?: number };
  details: { title: string; sub?: string; stops?: { bg: string; at: [number, number][]; path?: boolean }; friends?: string[] };
  age: { img: string; after?: string; title: string; hint: string; taps?: number; fx: Fx };
  child: { img: string; line: string };
  reply: { img: string; after?: string; title: string; hint: string; fx: Fx; sound: keyof typeof sound };
  end: { img: string; line: string };
  /** Gentle living effect over the first picture and the ending: bubbles, glitter, petals… */
  amb?: AmbientTheme;
};

const THEMES: Record<string, Theme> = {
  unicorn: {
    open: { kind: "pair", closed: "gate", open: "gateOpen", hints: ["Tap to open the cloud gate"], done: "Welcome to the cloud kingdom", focus: [50, 46], zoom: 3.4 },
    hero: { img: "kingdom", kicker: "Welcome to the cloud kingdom" },
    party: "a unicorn birthday party", dear: "Dear",
    mover: { img: "unicorn", kicker: f => (f ? `The unicorn is on its way for the ${f.name}` : "The unicorn is on its way"), line: "to carry you to the cloud kingdom." },
    details: { title: "Hop across the cloud islands", sub: "Each island floats up as you reach it.", stops: { bg: "islands", at: [[32, 22], [71, 40], [32, 56], [66, 78]] } },
    age: { img: "star", title: "Make a wish on the star", hint: "Tap the star", fx: "shoot" },
    child: { img: "girl", line: "A magical day is coming…" },
    reply: { img: "gift", after: "giftOpen", title: "Open your gift", hint: "Tap the gift", fx: "burst", sound: "sparkle" },
    end: { img: "rainbow", line: "See you in the clouds!" },
  },
  ballerina: {
    open: { kind: "box", closed: "box", open: "boxOpen", hints: ["Wind the key", "Wind it again…", "One more turn!"], done: "", focus: [50, 50], zoom: 1.12, extra: "figurine", extraAt: [39, 56, 30] },
    hero: { img: "boxOpen", kicker: "Welcome to the show", above: true },
    party: "a ballet birthday party", dear: "Dear",
    details: { title: "Follow the dancing slippers", sub: "Each step brings one more detail.", friends: ["slippers", "slippers", "slippers", "slippers"] },
    age: { img: "figurine", title: "Make her twirl", hint: "Tap the ballerina", fx: "spin" },
    child: { img: "girl", line: "Get ready for her big performance…" },
    reply: { img: "stage", after: "stageOpen", title: "Raise the curtain", hint: "Tap the curtain", fx: "curtain", sound: "sparkle" },
    end: { img: "roses", line: "See you at the show!" },
  },
  space: {
    open: { kind: "launch", closed: "pad", open: "pad", hints: ["Tap to start the countdown"], done: "Lift-off!", focus: [58.5, 83], zoom: 1, extra: "rocket" },
    hero: { img: "space", kicker: "Mission control is calling" },
    party: "a space birthday party", dear: "Calling the",
    mover: { img: "rocket", kicker: f => (f ? `A rocket is on its way for the ${f.name}` : "A rocket is on its way"), line: "to fly you to the party.", rotate: 90 },
    details: { title: "Fly past the planets", sub: "Each planet holds one detail of the mission.", friends: ["p1", "p2", "p3", "p4"] },
    age: { img: "moon", title: "Land on the moon", hint: "Tap the moon", fx: "flag" },
    child: { img: "boy", line: "Mission briefing coming soon…" },
    reply: { img: "button", title: "Ready for launch?", hint: "Press the button", fx: "press", sound: "beep" },
    end: { img: "end", line: "See you in orbit!" },
  },
  dino: {
    open: { kind: "pair", closed: "egg", open: "eggOpen", hints: ["Tap the egg", "It's moving…", "One more tap!"], done: "Hello, little dino!", focus: [50, 63], zoom: 1.15, cracks: true },
    hero: { img: "valley", kicker: "Welcome to Dino Valley" },
    party: "a dinosaur birthday party", dear: "Dear",
    details: { title: "Our dinosaur friends bring the details", friends: ["d1", "d2", "d3"] },
    age: { img: "volcano", title: "Wake up the volcano", hint: "Tap the volcano", fx: "puff" },
    child: { img: "boy", line: "The adventure starts soon…" },
    reply: { img: "trex", title: "Wake the baby T-rex", hint: "Tap the T-rex", fx: "roar", sound: "roar" },
    end: { img: "sunset", line: "See you in Dino Valley!" },
  },
  safari: {
    open: { kind: "pair", closed: "gate", open: "gateOpen", hints: ["Tap to open the safari gate"], done: "The adventure begins", focus: [50, 62], zoom: 3 },
    hero: { img: "savanna", kicker: "Welcome to the safari" },
    party: "a safari birthday party", dear: "Dear",
    mover: { img: "jeep", kicker: f => (f ? `The safari jeep is coming for the ${f.name}` : "The safari jeep is on its way"), line: "Hold on to your hats!" },
    details: { title: "Look who's peeking out!", sub: "Our animal friends bring the details.", friends: ["a1", "a2", "a3", "a4"] },
    age: { img: "binoculars", title: "What can you see?", hint: "Tap the binoculars", fx: "scope" },
    child: { img: "boy", line: "Ready for the adventure?" },
    reply: { img: "pass", title: "Your safari pass", hint: "Tap the pass", fx: "stamp", sound: "knock" },
    end: { img: "sunset", line: "See you on safari!" },
  },
  pirate: {
    open: { kind: "pair", closed: "rolled", open: "map", hints: ["Tap to untie the map"], done: "Ahoy!", focus: [50, 55], zoom: 1.12 },
    hero: { img: "bay", kicker: "Ahoy! Land in sight" },
    party: "a pirate birthday party", dear: "Ahoy,",
    mover: { img: "ship", kicker: f => (f ? `The ship is sailing for the ${f.name}` : "The ship is setting sail"), line: "to bring you to Treasure Island." },
    details: { title: "Follow the treasure map", sub: "The trail draws itself as you go.", stops: { bg: "map", at: [[47, 22], [61, 35], [57, 60], [56, 77]], path: true } },
    age: { img: "x", after: "dug", title: "X marks the spot", hint: "Tap to dig", taps: 3, fx: "dig" },
    child: { img: "boy", line: "All hands on deck soon…" },
    reply: { img: "flag", title: "Hoist the flag", hint: "Tap the flag", fx: "hoist", sound: "sparkle" },
    end: { img: "sunset", line: "See you on Treasure Island, matey!" },
  },
  tea: {
    open: { kind: "pair", closed: "closed", open: "garden", hints: ["Tap to open the garden gate"], done: "Welcome to the tea party", focus: [50, 62], zoom: 2.2 },
    hero: { img: "garden", kicker: "You are invited to a garden tea party" },
    party: "a garden tea party", dear: "Dear",
    mover: { img: "girl", kicker: f => (f ? `The tea is on its way for the ${f.name}` : "The tea is on its way"), line: "Pinkies up, the kettle is singing." },
    details: { title: "The bunnies have the details", friends: ["bunnies", "gate", "bunnies"] },
    age: { img: "cake", title: "Who is the cake for?", hint: "Tap the cake", fx: "pop" },
    child: { img: "table", line: "The table is set and waiting…" },
    reply: { img: "teacup", title: "Pour yourself a cup", hint: "Tap the teacup", fx: "burst", sound: "sparkle" },
    end: { img: "sunset", line: "See you at the tea party!" },
    amb: "petals",
  },
  painter: {
    open: { kind: "pair", closed: "studio", open: "paper", hints: ["Tap the blank canvas"], done: "Let's paint!", focus: [31, 55], zoom: 2.6 },
    hero: { img: "paper", kicker: "Our little artist is turning a year older" },
    party: "a paint party", dear: "Dear",
    mover: { img: "girl", kicker: f => (f ? `Our little artist is painting an invite for the ${f.name}` : "Our little artist is on her way"), line: "with her biggest brush." },
    details: { title: "Painted for you", sub: "Every colour holds one detail.", friends: ["palette", "crayons", "splash"] },
    age: { img: "cake", title: "What does the cake say?", hint: "Tap the cake", fx: "pop" },
    child: { img: "park", line: "Easels are up, smocks are on…" },
    reply: { img: "splash", title: "Add your splash", hint: "Tap the paint", fx: "burst", sound: "pop" },
    end: { img: "studio", line: "See you at the paint party!" },
    amb: "confetti",
  },
  sea: {
    open: { kind: "pair", closed: "closed", open: "reef", hints: ["Tap to dive"], done: "Bubbles up, explorer!", focus: [50, 52], zoom: 2.4 },
    hero: { img: "shallow", kicker: "Calling all deep sea explorers" },
    party: "a deep sea birthday party", dear: "Ahoy,",
    mover: { img: "sub", kicker: f => (f ? `The submarine is diving for the ${f.name}` : "The submarine is diving"), line: "to bring you to the reef." },
    details: { title: "The sea friends have your details", friends: ["fish", "bubbles", "fish"] },
    age: { img: "chest", title: "Open the treasure chest", hint: "Tap the chest", fx: "pop" },
    child: { img: "reef", line: "The dive starts soon…" },
    reply: { img: "octopus", title: "Wave to the octopus", hint: "Tap the octopus", fx: "roar", sound: "pop" },
    end: { img: "deep", line: "See you under the sea!" },
    amb: "bubbles",
  },
  fire: {
    open: { kind: "pair", closed: "station", open: "inside", hints: ["Tap to open the station doors"], done: "Fire crew, roll out!", focus: [50, 70], zoom: 2.2 },
    hero: { img: "street", kicker: "Calling all little heroes" },
    party: "a fire station birthday party", dear: "Calling the",
    mover: { img: "engine", kicker: f => (f ? `The fire engine is racing to the ${f.name}` : "The fire engine is on its way"), line: "Lights on, ladder up!" },
    details: { title: "Spotty has the details", friends: ["dog", "cake", "dog"] },
    age: { img: "bell", title: "Ring the fire bell", hint: "Tap the bell", fx: "ring" },
    child: { img: "inside", line: "Helmets on, the party starts soon…" },
    reply: { img: "boy", title: "Join the fire crew", hint: "Tap the firefighter", fx: "burst", sound: "beep" },
    end: { img: "station", line: "See you at the fire station!" },
  },
  camp: {
    open: { kind: "pair", closed: "closed", open: "night", hints: ["Tap to unzip the tent"], done: "Welcome to camp!", focus: [50, 66], zoom: 2.4 },
    hero: { img: "trail", kicker: "Grab your lantern, scouts" },
    party: "a camping birthday party", dear: "Dear",
    mover: { img: "scout", kicker: f => (f ? `Our little scout is hiking to the ${f.name}` : "Our little scout is on the trail"), line: "with a lantern for the way." },
    details: { title: "Follow the trail", sub: "The owl and the tent keep the details.", friends: ["owl", "tent", "cake"] },
    age: { img: "fire", title: "Light the campfire", hint: "Tap the fire", fx: "glow" },
    child: { img: "lake", line: "Marshmallows at the ready…" },
    reply: { img: "owl", title: "Hoot back to the owl", hint: "Tap the owl", fx: "roar", sound: "pop" },
    end: { img: "night", line: "See you around the campfire!" },
    amb: "gold",
  },
  origami: {
    open: { kind: "pair", closed: "closed", open: "village", hints: ["Tap the paper moon"], done: "Bismillah", focus: [50, 42], zoom: 2.2 },
    hero: { img: "sky", kicker: "With gratitude to Allah" },
    party: "the Aqiqah", dear: "Dear",
    mover: { img: "boat", kicker: f => (f ? `A paper boat is sailing to the ${f.name}` : "A paper boat is on its way"), line: "carrying our happy news." },
    details: { title: "Folded with love", sub: "Each paper friend holds one detail.", friends: ["cranes", "flowers", "moon"] },
    age: { img: "cradle", title: "What does the name mean?", hint: "Tap the cradle", fx: "glow" },
    child: { img: "pond", line: "Our family has grown by one…" },
    reply: { img: "cranes", title: "Send your duas", hint: "Tap the paper cranes", fx: "burst", sound: "sparkle" },
    end: { img: "village", line: "Your duas mean the world to us" },
    amb: "glitter",
  },
  felt: {
    open: { kind: "pair", closed: "night", open: "hill", hints: ["Tap to wake the sun"], done: "Good morning, little one", focus: [50, 40], zoom: 1.5 },
    hero: { img: "shelf", kicker: "With gratitude to Allah" },
    party: "the Aqiqah", dear: "Dear",
    mover: { img: "sheep", kicker: f => (f ? `A little lamb is hopping to the ${f.name}` : "A little lamb is on its way"), line: "with our happy news." },
    details: { title: "Soft little details", friends: ["sun", "clouds", "moon"] },
    age: { img: "basket", title: "What does the name mean?", hint: "Tap the basket", fx: "glow" },
    child: { img: "hill", line: "Wrapped in duas and wool…" },
    reply: { img: "sheep", title: "Send a soft dua", hint: "Tap the lamb", fx: "burst", sound: "pop" },
    end: { img: "night", line: "Sleep tight, little one" },
    amb: "glitter",
  },
  bulbul: {
    open: { kind: "pair", closed: "closed", open: "garden", hints: ["Tap the nest"], done: "A new song in the garden", focus: [50, 52], zoom: 2 },
    hero: { img: "paper", kicker: "With gratitude to Allah" },
    party: "the Aqiqah", dear: "Dear",
    mover: { img: "bulbul", kicker: f => (f ? `A bulbul is flying to the ${f.name}` : "A bulbul is flying to you"), line: "with our happy news." },
    details: { title: "From our garden", friends: ["branch", "nest", "branch"] },
    age: { img: "ribbon", title: "What does the name mean?", hint: "Tap the bulbul", fx: "glow" },
    child: { img: "garden", line: "Our nest is a little fuller…" },
    reply: { img: "nest", title: "Leave a dua in the nest", hint: "Tap the nest", fx: "burst", sound: "sparkle" },
    end: { img: "border", line: "Jazak Allah for your duas" },
    amb: "petals",
  },
  rain: {
    open: { kind: "pair", closed: "street", open: "rainbow", hints: ["Tap to stop the rain"], done: "Here comes the rainbow", focus: [50, 40], zoom: 1.5 },
    hero: { img: "window", kicker: "With gratitude to Allah" },
    party: "the Aqiqah", dear: "Dear",
    mover: { img: "duck", kicker: f => (f ? `A little duck is splashing to the ${f.name}` : "A little duck is on its way"), line: "puddle by puddle." },
    details: { title: "Showers of blessings", friends: ["cloud", "pram", "cloud"] },
    age: { img: "umbrella", title: "What does the name mean?", hint: "Tap the umbrella", fx: "glow" },
    child: { img: "rainbow", line: "After every rain, a rainbow…" },
    reply: { img: "umbrella", title: "Send your duas", hint: "Tap the umbrella", fx: "burst", sound: "sparkle" },
    end: { img: "street", line: "Thank you for your duas" },
    amb: "glitter",
  },
  candy: {
    open: { kind: "pair", closed: "gate", open: "map", hints: ["Tap to open the candy gate"], done: "Welcome to Lollipop Land", focus: [50, 62], zoom: 2.2 },
    hero: { img: "map", kicker: "Welcome to Lollipop Land" },
    party: "a candy birthday party", dear: "Dear",
    mover: { img: "car", kicker: f => (f ? `A candy car is zooming to the ${f.name}` : "A candy car is on its way"), line: "with a pocket full of sweets." },
    details: { title: "Sweet details", sub: "Every treat holds one.", friends: ["tree", "house", "tree"] },
    age: { img: "cake", title: "Who is the castle cake for?", hint: "Tap the cake", fx: "pop" },
    child: { img: "gate", line: "The candy gates open soon…" },
    reply: { img: "candy", title: "Unwrap your reply", hint: "Tap the sweet", fx: "burst", sound: "sparkle" },
    end: { img: "sunset", line: "See you in Lollipop Land!" },
    amb: "glitter",
  },
  mela: {
    open: { kind: "pair", closed: "night", open: "fair", hints: ["Tap to switch on the fair"], done: "Welcome to the mela!", focus: [30, 45], zoom: 1.8 },
    hero: { img: "fair", kicker: "Roll up, roll up, it's a birthday mela!" },
    party: "a birthday mela", dear: "Dear",
    mover: { img: "rickshaw", kicker: f => (f ? `The mela rickshaw is coming for the ${f.name}` : "The mela rickshaw is on its way"), line: "Beep beep, hop in!" },
    details: { title: "Ride by ride", sub: "Every ride holds one detail.", friends: ["horse", "candy", "horse"] },
    age: { img: "wheel", title: "Spin the Ferris wheel", hint: "Tap the wheel", fx: "spin" },
    child: { img: "stalls", line: "The stalls are opening soon…" },
    reply: { img: "balloons", title: "Grab a balloon", hint: "Tap the balloons", fx: "burst", sound: "pop" },
    end: { img: "night", line: "See you at the mela!" },
    amb: "confetti",
  },
  bunny: {
    open: { kind: "pair", closed: "dusk", open: "map", hints: ["Knock on the little door"], done: "Come in, come in!", focus: [52, 74], zoom: 2.4 },
    hero: { img: "party", kicker: "You're invited down the bunny burrow" },
    party: "a cosy burrow birthday party", dear: "Dear",
    mover: { img: "bunny", kicker: f => (f ? `Bunny is lighting the way for the ${f.name}` : "Bunny is lighting the way"), line: "down the tunnels to the party room." },
    details: { title: "Room by room", sub: "Every burrow room holds one detail.", friends: ["lamp", "basket", "lamp"] },
    age: { img: "cake", title: "Light the carrot cake", hint: "Tap the cake", fx: "glow" },
    child: { img: "map", line: "The party room is nearly ready…" },
    reply: { img: "basket", title: "Leave a basket of flowers", hint: "Tap the basket", fx: "burst", sound: "pop" },
    end: { img: "dusk", line: "See you down the burrow!" },
    amb: "petals",
  },
  robot: {
    open: { kind: "pair", closed: "night", open: "floor", hints: ["Switch on the factory"], done: "Factory on!", focus: [50, 62], zoom: 1.6 },
    hero: { img: "control", kicker: "The birthday factory is open" },
    party: "a robot factory birthday party", dear: "Dear",
    mover: { img: "drone", kicker: f => (f ? `A delivery drone is flying to the ${f.name}` : "A delivery drone is on its way"), line: "with your invitation in its box." },
    details: { title: "Built part by part", sub: "Every part holds one detail.", friends: ["gears", "toolbox", "gears"] },
    age: { img: "robot", title: "Power up the robot", hint: "Tap the robot", fx: "ring" },
    child: { img: "floor", line: "The robot is almost built…" },
    reply: { img: "button", title: "Press the big red button", hint: "Press the button", fx: "press", sound: "beep" },
    end: { img: "night", line: "See you at the factory!" },
    amb: "stars",
  },
  farm: {
    open: { kind: "pair", closed: "night", open: "farm", hints: ["Tap to wake the farm"], done: "Good morning, farm!", focus: [50, 45], zoom: 1.5 },
    hero: { img: "barn", kicker: "You're invited to a woolly farm party" },
    party: "a crochet farm birthday party", dear: "Dear",
    mover: { img: "tractor", kicker: f => (f ? `The little tractor is driving to the ${f.name}` : "The little tractor is on its way"), line: "chug, chug, all the way to the party." },
    details: { title: "Around the farm", sub: "Every animal holds one detail.", friends: ["cow", "chicks", "cow"] },
    age: { img: "cake", title: "Pop up the candles", hint: "Tap the cake", fx: "pop" },
    child: { img: "farm", line: "The animals are getting ready…" },
    reply: { img: "eggs", title: "Pick up the egg basket", hint: "Tap the basket", fx: "burst", sound: "pop" },
    end: { img: "night", line: "See you on the farm!" },
    amb: "petals",
  },
  planet: {
    open: { kind: "pair", closed: "night", open: "planet", hints: ["Tap to bring the sun up"], done: "Welcome to our little planet", focus: [50, 50], zoom: 1.5 },
    hero: { img: "planet", kicker: "Our whole little world is celebrating" },
    party: "a tiny planet birthday party", dear: "Dear",
    mover: { img: "bike", kicker: f => (f ? `A little rider is pedalling to the ${f.name}` : "A little rider is on the way"), line: "round the planet to the party house." },
    details: { title: "All around the planet", sub: "Every stop holds one detail.", friends: ["house", "sun", "house"] },
    age: { img: "cake", title: "Light up the cake", hint: "Tap the cake", fx: "glow" },
    child: { img: "garden", line: "The party garden is ready…" },
    reply: { img: "gift", title: "Open your gift", hint: "Tap the gift", fx: "burst", sound: "sparkle" },
    end: { img: "night", line: "See you on our planet!" },
    amb: "balloons",
  },
  popup: {
    open: { kind: "pair", closed: "book", open: "city", hints: ["Tap to open the book"], done: "Pop!", focus: [50, 62], zoom: 1.6 },
    hero: { img: "city", kicker: "A pop-up birthday is about to unfold" },
    party: "a pop-up city birthday party", dear: "Dear",
    mover: { img: "car", kicker: f => (f ? `A paper car is driving to the ${f.name}` : "A paper car is on its way"), line: "along the folded road." },
    details: { title: "Page by page", sub: "Every pop-up holds one detail.", friends: ["house", "tree", "house"] },
    age: { img: "cake", title: "Pop up the cake", hint: "Tap the cake", fx: "pop" },
    child: { img: "park", line: "The paper park is folding open…" },
    reply: { img: "envelope", title: "Send your paper reply", hint: "Tap the envelope", fx: "burst", sound: "pop" },
    end: { img: "park", line: "See you in Pop-up City!" },
    amb: "confetti",
  },
  islands: {
    open: { kind: "pair", closed: "clouds", open: "islands", hints: ["Tap to part the clouds"], done: "Welcome to the cloud islands", focus: [50, 45], zoom: 1.5 },
    hero: { img: "clouds", kicker: "Float away to a birthday in the clouds" },
    party: "a cloud island birthday party", dear: "Dear",
    mover: { img: "balloon", kicker: f => (f ? `A hot-air balloon is floating to the ${f.name}` : "A hot-air balloon is floating your way"), line: "from island to island." },
    details: { title: "Island to island", sub: "Every island holds one detail.", friends: ["island", "rainbow", "island"] },
    age: { img: "cake", title: "Land on the cake island", hint: "Tap the cake", fx: "glow" },
    child: { img: "castle", line: "The cake castle is waiting…" },
    reply: { img: "star", title: "Send a star balloon", hint: "Tap the star", fx: "burst", sound: "sparkle" },
    end: { img: "castle", line: "See you in the clouds!" },
    amb: "glitter",
  },
  marble: {
    open: { kind: "pair", closed: "night", open: "run", hints: ["Tap to drop the marble"], done: "Here it rolls!", focus: [50, 20], zoom: 1.4 },
    hero: { img: "playroom", kicker: "Ready, set, roll to the party" },
    party: "a marble run birthday party", dear: "Dear",
    mover: { img: "marble", kicker: f => (f ? `A marble is rolling to the ${f.name}` : "A marble is rolling your way"), line: "down every ramp and loop." },
    details: { title: "Ramp by ramp", sub: "Every stop holds one detail.", friends: ["bell", "loop", "bell"] },
    age: { img: "cup", title: "Drop the marbles in the cup", hint: "Tap the cup", fx: "pop" },
    child: { img: "run", line: "The marbles are lined up…" },
    reply: { img: "lever", title: "Pull the lever", hint: "Tap the lever", fx: "press", sound: "knock" },
    end: { img: "night", line: "See you at the party!" },
    amb: "confetti",
  },
  ladybug: {
    open: { kind: "pair", closed: "dusk", open: "path", hints: ["Tap to wake the garden"], done: "Good morning, little garden", focus: [50, 55], zoom: 1.6 },
    hero: { img: "village", kicker: "A tiny garden is having a birthday" },
    party: "a ladybug garden birthday party", dear: "Dear",
    mover: { img: "ladybug", kicker: f => (f ? `A ladybug is walking to the ${f.name}` : "A ladybug is on her way"), line: "along the garden path." },
    details: { title: "Along the garden path", sub: "Every mushroom house holds one detail.", friends: ["house", "dew", "house"] },
    age: { img: "cake", title: "Light the berry cake", hint: "Tap the cake", fx: "glow" },
    child: { img: "village", line: "The mushroom village is ready…" },
    reply: { img: "tulip", title: "Open the tulip", hint: "Tap the tulip", fx: "burst", sound: "sparkle" },
    end: { img: "dusk", line: "See you in the garden!" },
    amb: "butterflies",
  },
  quilt: {
    open: { kind: "pair", closed: "night", open: "quilt", hints: ["Tap to unfold the quilt"], done: "Bismillah", focus: [50, 40], zoom: 1.5, extra: "bundle", extraAt: [50, 62, 46] },
    hero: { img: "quilt", kicker: "With gratitude to Allah" },
    party: "the Aqiqah", dear: "Dear",
    mover: { img: "needle", kicker: f => (f ? `A needle is stitching a patch for the ${f.name}` : "A needle is stitching your patch"), line: "into our quilt of duas." },
    details: { title: "Patch by patch", sub: "Every patch holds one detail.", friends: ["moon", "lamb", "moon"] },
    age: { img: "bundle", title: "What does the name mean?", hint: "Tap the little quilt", fx: "glow" },
    child: { img: "crib", line: "Wrapped in duas and love…" },
    reply: { img: "heart", title: "Stitch on your dua", hint: "Tap the heart patch", fx: "burst", sound: "sparkle" },
    end: { img: "night", line: "Jazak Allah for your duas" },
    amb: "glitter",
  },
  hoop: {
    open: { kind: "pair", closed: "table", open: "hoop", hints: ["Tap to start stitching"], done: "Bismillah", focus: [50, 55], zoom: 1.7 },
    hero: { img: "hoop", kicker: "With gratitude to Allah" },
    party: "the Aqiqah", dear: "Dear",
    mover: { img: "needle", kicker: f => (f ? `A needle is stitching for the ${f.name}` : "A needle is stitching for you"), line: "one little stitch at a time." },
    details: { title: "Stitched with love", sub: "Every stitch holds one detail.", friends: ["pram", "moon", "pram"] },
    age: { img: "ring", title: "What does the name mean?", hint: "Tap the hoop", fx: "glow" },
    child: { img: "garden", line: "A keepsake for our little one…" },
    reply: { img: "floss", title: "Pull a thread for your dua", hint: "Tap the threads", fx: "burst", sound: "sparkle" },
    end: { img: "garden", line: "Jazak Allah for your duas" },
    amb: "glitter",
  },
  valley: {
    open: { kind: "pair", closed: "night", open: "valley", hints: ["Tap the moon"], done: "Bismillah", focus: [50, 30], zoom: 1.6 },
    hero: { img: "valley", kicker: "With gratitude to Allah" },
    party: "the Aqiqah", dear: "Dear",
    mover: { img: "stork", kicker: f => (f ? `A little stork is flying to the ${f.name}` : "A little stork is flying to you"), line: "with our happy news." },
    details: { title: "Across the valley", sub: "Every house holds one detail.", friends: ["house", "moon", "house"] },
    age: { img: "cradle", title: "What does the name mean?", hint: "Tap the cradle", fx: "glow" },
    child: { img: "nursery", line: "Our home has a new little heart…" },
    reply: { img: "heart", title: "Send a soft heart", hint: "Tap the heart", fx: "burst", sound: "pop" },
    end: { img: "night", line: "Thank you for your duas" },
    amb: "stars",
  },
  puzzle: {
    open: { kind: "pair", closed: "night", open: "puzzle", hints: ["Tap the last puzzle piece"], done: "Bismillah", focus: [50, 40], zoom: 1.6, extra: "piece", extraAt: [50, 44, 26] },
    hero: { img: "shelf", kicker: "With gratitude to Allah" },
    party: "the Aqiqah", dear: "Dear",
    mover: { img: "duck", kicker: f => (f ? `A wooden duck is rolling to the ${f.name}` : "A wooden duck is rolling your way"), line: "with our happy news." },
    details: { title: "Piece by piece", sub: "Every piece holds one detail.", friends: ["rainbow", "piece", "rainbow"] },
    age: { img: "cradle", title: "What does the name mean?", hint: "Tap the cradle", fx: "glow" },
    child: { img: "puzzle", line: "The last piece of our family…" },
    reply: { img: "heart", title: "Place your heart block", hint: "Tap the heart", fx: "burst", sound: "knock" },
    end: { img: "night", line: "Jazak Allah for your duas" },
    amb: "stars",
  },
  lace: {
    open: { kind: "pair", closed: "window", open: "journal", hints: ["Tap to open the journal"], done: "Bismillah", focus: [50, 50], zoom: 1.5, extra: "roses", extraAt: [50, 58, 40] },
    hero: { img: "journal", kicker: "With gratitude to Allah" },
    party: "the Aqiqah", dear: "Dear",
    mover: { img: "butterfly", kicker: f => (f ? `A butterfly is fluttering to the ${f.name}` : "A butterfly is fluttering to you"), line: "with our happy news." },
    details: { title: "Pressed with love", sub: "Every flower holds one detail.", friends: ["roses", "lace", "roses"] },
    age: { img: "rattle", title: "What does the name mean?", hint: "Tap the rattle", fx: "glow" },
    child: { img: "doily", line: "A new page in our story…" },
    reply: { img: "envelope", title: "Seal your dua", hint: "Tap the envelope", fx: "burst", sound: "sparkle" },
    end: { img: "window", line: "Jazak Allah for your duas" },
    amb: "petals",
  },

};

function Opening({ site, t, onFirst, onDone }: { site: Site; t: Theme; onFirst: () => void; onDone: () => void }) {
  const A = site.art!, O = t.open;
  const need = O.hints.length;
  const [taps, setTaps] = useState(0);
  const [count, setCount] = useState<number | null>(null);
  const [shake, setShake] = useState(0);
  const open = taps >= need && (O.kind !== "launch" || count === 0);
  const tap = () => {
    if (taps >= need) return;
    if (taps === 0) onFirst();
    const n = taps + 1; setTaps(n); setShake(s => s + 1);
    if (O.kind === "launch") {
      [3, 2, 1].forEach((v, i) => setTimeout(() => { setCount(v); sound.beep(); }, i * 800));
      setTimeout(() => { setCount(0); sound.rumble(); }, 2400);
      setTimeout(onDone, 5600);
      return;
    }
    if (O.kind === "box") sound.knock(); else if (O.cracks) sound.knock(); else sound.sparkle();
    if (n === need) { setTimeout(sound.sparkle, 300); setTimeout(onDone, O.kind === "box" ? 4600 : 3300); }
  };
  const [fx, fy] = O.focus;
  return (
    <div className={`kx-open kx-open-${O.kind} ${open ? "open" : "closed"}`}>
      <button className="kx-open-stage" onClick={tap} aria-label={O.hints[Math.min(taps, need - 1)]} style={{ transformOrigin: `${fx}% ${fy}%`, ["--zoom" as string]: O.zoom }}>
        <img loading="lazy" decoding="async" src={A[O.closed]} alt="" draggable={false} key={`c${shake}`} className={`kx-open-closed ${shake && !open ? "kx-jolt" : ""}`} />
        {O.open !== O.closed && <img loading="lazy" decoding="async" src={A[O.open]} alt="" draggable={false} className="kx-open-open" />}
        {O.cracks && (
          <svg className="kx-cracks" viewBox="0 0 100 100" style={{ left: `${fx}%`, top: `${fy}%` }} aria-hidden>
            {taps >= 1 && <path d="M50 18 L44 30 L53 38 L46 50" />}
            {taps >= 2 && <path d="M53 38 L64 44 L60 56 M46 50 L36 56 L40 66" />}
          </svg>
        )}
        {O.kind === "pair" && O.extra && O.extraAt && (
          <span className="kx-prop" style={{ left: `${O.extraAt[0]}%`, top: `${O.extraAt[1]}%`, width: `${O.extraAt[2]}%` }} aria-hidden><img loading="lazy" decoding="async" src={A[O.extra]} alt="" /></span>
        )}
        {O.kind === "box" && O.extra && O.extraAt && (
          <span className="kx-figurine" style={{ left: `${O.extraAt[0]}%`, top: `${O.extraAt[1]}%`, height: `${O.extraAt[2]}%` }} aria-hidden><img loading="lazy" decoding="async" src={A[O.extra]} alt="" /></span>
        )}
        {O.kind === "launch" && O.extra && (
          <>
            <span className="kx-smoke" style={{ left: `${fx}%`, top: `${fy}%` }} aria-hidden>{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ ["--x" as string]: `${((rnd(i, 41) - .5) * 260).toFixed(1)}px`, ["--s" as string]: `${(60 + rnd(i, 42) * 90).toFixed(1)}px`, animationDelay: `${(rnd(i, 43) * .5).toFixed(2)}s` }} />)}</span>
            <span className="kx-liftoff" style={{ left: `${fx}%` }} aria-hidden><img loading="lazy" decoding="async" src={A[O.extra]} alt="" /><i className="kx-flame" /></span>
          </>
        )}
        {O.kind !== "launch" && <span className="kx-glow" style={{ left: `${fx}%`, top: `${fy}%` }} aria-hidden />}
      </button>
      {count !== null && count > 0 && <p className="kx-count" key={count} aria-live="assertive">{count}</p>}
      <p className="kx-open-hint" aria-live="polite">{open ? O.done : count !== null ? "" : O.hints[Math.min(taps, need - 1)]}</p>
      {need > 1 && <p className="kx-dots" aria-hidden>{O.hints.map((_, i) => <span key={i} className={i < taps ? "on" : ""} />)}</p>}
      {!open && taps === 0 && <span className="kx-open-name" aria-hidden>{site.kid!.name}</span>}
    </div>
  );
}

function Mover({ site, t, family }: { site: Site; t: Theme; family?: SiteFamily }) {
  const ref = useRef<HTMLElement>(null);
  const p = useProgress(ref);
  const k = Math.min(1, Math.max(0, (p - .12) / .4)), e = 1 - Math.pow(1 - k, 3);
  const M = t.mover!;
  return (
    <section ref={ref} className="kx-mover">
      <p className="kx-kicker">{M.kicker(family)}</p>
      <div className="kx-track">
        <span className="kx-trail" style={{ transform: `scaleX(${e.toFixed(3)})` }} aria-hidden />
        <div className="kx-traveller" style={{ transform: `translateX(${((e - 1) * 120).toFixed(2)}%)` }}>
          <img loading="lazy" decoding="async" src={site.art![M.img]} alt="" style={M.rotate ? { transform: `rotate(${M.rotate}deg)` } : undefined} />
        </div>
      </div>
      <p className="kx-body">{M.line}</p>
    </section>
  );
}

const facts = (site: Site, e: SiteEvent) => {
  const end = e.end ? timeLine({ ...e, time: e.end }) : "";
  return [["When", dayLine(e)], ["Time", end ? `${timeLine(e)} to ${end}` : timeLine(e)], ["Where", e.venue, e.city], ["Dress-up", e.dress]] as [string, string, string?][];
};

function Stop({ i, x, y, f }: { i: number; x: number; y: number; f: [string, string, string?] }) {
  const ref = useRef<HTMLDivElement>(null);
  const lit = useInView(ref, { once: true, margin: "-28% 0px -28% 0px" });
  return (
    <div ref={ref} className={`kx-stop ${lit ? "lit" : ""} ${x > 50 ? "right" : "left"}`} style={{ left: `${x}%`, top: `${y}%`, transitionDelay: `${i * 40}ms` }}>
      <span className="kx-stop-glow" aria-hidden />
      <div className="kx-stop-card"><p className="kx-label">{f[0]}</p><p className="kx-value">{f[1]}</p>{f[2] && <p className="kx-extra">{f[2]}</p>}</div>
    </div>
  );
}

function MapPath({ pts }: { pts: [number, number][] }) {
  const ref = useRef<SVGSVGElement>(null);
  const p = useProgress(ref);
  const k = Math.min(1, Math.max(0, (p - .15) / .6));
  const P = pts.map(([x, y]) => [x, y * 1.778]);
  const d = P.reduce((s, [x, y], i) => i ? `${s} Q ${((P[i - 1][0] + x) / 2 + (i % 2 ? 12 : -12)).toFixed(1)} ${((P[i - 1][1] + y) / 2).toFixed(1)} ${x} ${y}` : `M ${x} ${y - 14} L ${x} ${y}`, "");
  return (
    <svg ref={ref} className="kx-path" viewBox="0 0 100 177.8" preserveAspectRatio="none" aria-hidden>
      <path d={d} pathLength={1} style={{ strokeDashoffset: (1 - k).toFixed(3) }} />
    </svg>
  );
}

function Friend({ src, i, f }: { src?: string; i: number; f: [string, string, string?] }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = useProgress(ref);
  const k = Math.min(1, Math.max(0, (p - .08) / .32)), e = 1 - Math.pow(1 - k, 3);
  const right = i % 2 === 1, dir = right ? 1 : -1;
  return (
    <div ref={ref} className={`kx-friend ${right ? "right" : "left"} ${src ? "" : "solo"}`}>
      {src && <div className="kx-friend-img" style={{ transform: `translateX(${(dir * (1 - e) * 120).toFixed(2)}%)` }}><img loading="lazy" decoding="async" src={src} alt="" style={right ? { transform: "scaleX(-1)" } : undefined} /></div>}
      <div className="kx-sign" style={{ opacity: e.toFixed(3), transform: `translateY(${((1 - e) * 16).toFixed(1)}px)` }}>
        <p className="kx-label">{f[0]}</p><p className="kx-value">{f[1]}</p>{f[2] && <p className="kx-extra">{f[2]}</p>}
      </div>
    </div>
  );
}

function Details({ site, t, e }: { site: Site; t: Theme; e: SiteEvent }) {
  const A = site.art!, D = t.details, F = facts(site, e);
  return (
    <section className="kx-details">
      <h2 className="kx-h2">{D.title}</h2>
      {D.sub && <p className="kx-sub">{D.sub}</p>}
      {D.stops && (
        <div className="kx-stops" style={{ backgroundImage: `url(${A[D.stops.bg]})` }}>
          {D.stops.path && <MapPath pts={D.stops.at} />}
          {D.stops.at.map(([x, y], i) => <Stop key={i} i={i} x={x} y={y} f={F[i]} />)}
        </div>
      )}
      {D.friends && F.map((f, i) => <Friend key={i} i={i} src={D.friends![i] ? A[D.friends![i]] : undefined} f={f} />)}
      {site.kid?.note && <p className="kx-note"><span>Good to know:</span> {site.kid.note}</p>}
      <div className="kx-actions">
        <button className="kx-btn" onClick={() => downloadIcs(site, e)}>Add to calendar</button>
        {e.map ? <a className="kx-btn" href={e.map} target="_blank" rel="noopener noreferrer">Directions</a> : <p className="kx-small">Directions will be added once the venue is confirmed.</p>}
      </div>
    </section>
  );
}

function Age({ site, t, e }: { site: Site; t: Theme; e: SiteEvent }) {
  const A = site.art!, G = t.age, K = site.kid!;
  const need = G.taps ?? 1;
  const [taps, setTaps] = useState(0);
  const [jolt, setJolt] = useState(0);
  const done = taps >= need;
  const tap = () => {
    if (done) return;
    const n = taps + 1; setTaps(n); setJolt(j => j + 1);
    if (n < need) sound.knock(); else if (G.fx === "puff") sound.rumble(); else if (G.fx === "ring") sound.beep(); else sound.sparkle();
  };
  const puffs = useMemo(() => Array.from({ length: 9 }, (_, i) => ({ x: ((rnd(i, 51) - .5) * 70).toFixed(1), s: (40 + rnd(i, 52) * 60).toFixed(1), d: (rnd(i, 53) * .6).toFixed(2) })), []);
  return (
    <section className={`kx-age kx-fx-${G.fx} ${done ? "on" : ""}`}>
      <h2 className="kx-h2">{G.title}</h2>
      <button className="kx-age-btn" onClick={tap} disabled={done} aria-label={G.hint}>
        <span className={`kx-age-art ${jolt && !done ? "kx-jolt" : ""}`} key={`j${jolt}`}>
          <img loading="lazy" decoding="async" src={A[G.img]} alt="" draggable={false} className="kx-age-a" />
          {G.after && <img loading="lazy" decoding="async" src={A[G.after]} alt="" draggable={false} className="kx-age-b" />}
        </span>
        {G.fx === "flag" && <span className="kx-moonflag" aria-hidden><i /></span>}
        {G.fx === "puff" && <span className="kx-puffs" aria-hidden>{puffs.map((p, i) => <i key={i} style={{ ["--x" as string]: `${p.x}px`, ["--s" as string]: `${p.s}px`, animationDelay: `${p.d}s` }} />)}</span>}
        {G.fx === "shoot" && <span className="kx-trailstar" aria-hidden />}
        <span className="kx-sparkle" aria-hidden />
      </button>
      {!done && <p className="kx-hint">{`${G.hint}${need > 1 && taps > 0 ? ` (${need - taps} more)` : ""}`}</p>}
      <div className="kx-age-reveal" aria-hidden={!done}>
        {G.fx === "scope" ? (
          <div className="kx-scope" style={{ backgroundImage: `url(${A[t.hero.img]})` }}><span>{K.age}</span></div>
        ) : K.aqiqah ? <span className="kx-meaning-name">{K.name}</span> : <span className="kx-age-n">{K.age}</span>}
        <p className="kx-age-line">{K.aqiqah ? K.meaning : `${K.name} ${turning(site)}`}</p>
        <Countdown to={at(e)} label={K.aqiqah ? "Until the Aqiqah" : "Until the party"} />
      </div>
    </section>
  );
}

function Reply({ site, t, family, replies, events }: { site: Site; t: Theme; family?: SiteFamily; replies: SiteReply[]; events: SiteEvent[] }) {
  const A = site.art!, R = t.reply;
  const [state, setState] = useState<"wait" | "act" | "open">(replies.length ? "open" : "wait");
  const by = replyBy(site);
  const go = () => { if (state !== "wait") return; sound[R.sound](); setState("act"); setTimeout(() => setState("open"), 1500); };
  return (
    <section className={`kx-reply kx-fx-${R.fx} ${state}`} id="reply">
      <h2 className="kx-h2">{R.title}</h2>
      {by && <p className="kx-by">Kindly reply by {by}</p>}
      <button className="kx-reply-btn" onClick={go} disabled={state !== "wait"} aria-label={R.hint}>
        {R.fx === "hoist" && <span className="kx-mast" aria-hidden />}
        <span className="kx-reply-art">
          <img loading="lazy" decoding="async" src={A[R.img]} alt="" draggable={false} className="kx-reply-a" />
          {R.after && <img loading="lazy" decoding="async" src={A[R.after]} alt="" draggable={false} className="kx-reply-b" />}
        </span>
        {R.fx === "stamp" && <span className="kx-stamp" aria-hidden>Welcome, explorer</span>}
        {R.fx === "burst" && <span className="kx-confetti" aria-hidden>{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${i * 20}deg`, ["--d" as string]: `${(70 + rnd(i, 61) * 80).toFixed(1)}px`, ["--c" as string]: ["#F7A8C4", "#B9A3E8", "#A6DCC4", "#FFE08A", "#9FD0F5"][i % 5] }} />)}</span>}
      </button>
      {state === "wait" && <p className="kx-hint">{R.hint}</p>}
      {state === "open" && <div className="kx-card kx-form-card"><ReplyBody site={site} family={family} events={events} replies={replies} cls="kx" /></div>}
    </section>
  );
}

function Ending({ site, t }: { site: Site; t: Theme }) {
  const ref = useRef<HTMLElement>(null);
  const on = useInView(ref, { once: true, margin: "-25% 0px" });
  const square = t.end.img === "roses";
  return (
    <section ref={ref} className={`kx-end ${on ? "on" : ""} ${square ? "kx-end-cut" : ""}`}>
      <span className="kx-end-pic">
        <img src={site.art![t.end.img]} alt="" className="kx-end-img" loading="lazy" />
        {t.amb && on && <span className="kx-amb" aria-hidden><Ambient theme={t.amb} /></span>}
      </span>
      <p className="kx-end-line">{t.end.line}</p>
    </section>
  );
}

export default function KidsStory({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const t = THEMES[site.theme!];
  const A = site.art!, K = site.kid!;
  const events = site.events, e = events[0];
  const [opening, done] = useOpening(`kx-in-${site.slug}`);
  const music = useMusic(site.music);
  const H = t.hero;

  return (
    <div className={`kx kx-${site.theme}`} style={A.paper ? { ["--paper" as string]: `url(${A.paper})` } : undefined}>
      <div className="kx-blur" style={{ backgroundImage: `url(${A[H.img]})` }} aria-hidden />
      {opening && <Opening site={site} t={t} onFirst={() => music.play()} onDone={done} />}

      <main className="kx-col">
        <section className={`kx-hero ${H.above ? "above" : ""}`}>
          <div className="kx-hero-text">
            {K.aqiqah && site.bismillah && <p className="kx-bism" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
            <p className="kx-kicker">{H.kicker}</p>
            {K.aqiqah && <p className="kx-turning">we invite you to the Aqiqah of</p>}
            <h1 className="kx-name" aria-label={K.name} style={{ ["--nlen" as string]: Math.max(K.name.length, 4) }}>{K.name.split("").map((c, i) => <span key={i} aria-hidden style={{ animationDelay: `${(.3 + i * .12).toFixed(2)}s` }}>{c}</span>)}</h1>
            {!K.aqiqah && <p className="kx-turning">{turning(site)}</p>}
            <p className="kx-urdu" lang="ur">{K.urdu}</p>
            <p className="kx-date">{dayLine(e)}</p>
          </div>
          <div className="kx-hero-img">
            <img loading="lazy" decoding="async" src={A[H.img]} alt="" />
            {t.open.kind === "box" && t.open.extra && t.open.extraAt && (
              <span className="kx-figurine spin" style={{ left: `${t.open.extraAt[0]}%`, top: `${t.open.extraAt[1]}%`, height: `${t.open.extraAt[2]}%` }} aria-hidden><img loading="lazy" decoding="async" src={A[t.open.extra]} alt="" /></span>
            )}
          </div>
          {t.amb && <div className="kx-amb" aria-hidden><Ambient theme={t.amb} /></div>}
          <span className="kx-twinkles" aria-hidden>{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ left: `${(rnd(i, 71) * 94 + 3).toFixed(1)}%`, top: `${(rnd(i, 72) * 60 + 4).toFixed(1)}%`, animationDelay: `${(-rnd(i, 73) * 4).toFixed(2)}s` }} />)}</span>
        </section>

        <section className="kx-card kx-welcome">
          {family && <p className="kx-dear">{t.dear} {family.name}{t.dear === "Ahoy," ? "!" : ","}</p>}
          <p className="kx-body"><strong>{K.hosts}</strong> invite you to {t.party} {K.aqiqah ? "of" : "for"} their {childWord(site)}</p>
          <p className="kx-welcome-name">{K.name}</p>
          {K.aqiqah ? <p className="kx-body">and ask you to join us in thanking Allah for this blessing.</p> : <p className="kx-body">who {turning(site)}.</p>}
          {K.welcome && <p className="kx-welcome-line">{K.welcome}</p>}
          {family && <p className="kx-seats">{seatsLine(family)}</p>}
        </section>

        {t.mover && <Mover site={site} t={t} family={family} />}
        <Details site={site} t={t} e={e} />
        <Age site={site} t={t} e={e} />

        <section className="kx-child">
          <img src={A[t.child.img]} alt="" loading="lazy" />
          <p className="kx-child-line">{t.child.line}</p>
        </section>

        <Reply site={site} t={t} family={family} replies={replies} events={events} />
        <Ending site={site} t={t} />
        <Footer site={site} cls="kx" />
      </main>

      <SoundButton music={music} cls="kx" />
    </div>
  );
}
