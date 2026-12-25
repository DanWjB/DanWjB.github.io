// Every project on the site lives in this file. To add one, copy an entry and edit it.
// group: "apps" | "mods" | "tools"
// tiles: the cards shown for the project. span is the width out of 6, tall makes it double height.
// Every tile shows an image from the project. story is the id of its write-up in stories.js.
// phone: a bare full-screen screenshot, drawn in a phone outline. shot: part of a screen, so just round its corners.

// Folder the images live in.
const IMG = "img/";

const ICONS = {
  Swift: "0GRAoUugYc7knl383pz6LJwc.svg",
  SwiftUI: "Kmrv9m7Vvl8GUp9wSK7hQhgrJo.png",
  SwiftData: "31S7SlIwoIWOjz0WUlM8WILEY.webp",
  Figma: "niJElMeydZHdu9toztNahiFXk.webp",
  Kotlin: "PVJPTTe62P17B1Pjn4xYd7tYms.webp",
  Jetpack: "qoDeYYFwA3jiIW9szDPCIbTDE.webp",
  Room: "fpXjPaAhqsng30wqBZ225dyEtjU.svg",
  Java: "java-original.svg",
  Fabric: "fabric.png",
  Legacy4J: "legacy4j.webp",
  "C#": "csharp-original.svg",
  Windows: "windows11-original.svg",
};

const PHOTO = "WI5XrgDR1od0PBKcot9YeUes.webp";

const PROJECTS = [
  {
    id: "gymapp-ios",
    group: "apps",
    name: "GymApp",
    line: "A strength log that does the thinking between sets.",
    tags: ["Swift", "SwiftUI", "SwiftData"],
    about: [
      "An iPhone app for recording workouts set by set. It fills in your next weight and reps, so logging is usually one tap.",
      "Every screen answers to one rule: collections look like Apple Music, measurements of you look like Fitness.",
    ],
    tiles: [
      { story: "gym-design", title: "One rule for every screen", sub: "Music for your things, Fitness for your numbers", img: "gym-exercise.webp", phone: true, bg: "#4a1718", span: 2, tall: true },
      { story: "gym-medals", title: "Making records feel earned", img: "gym-medals-tile.webp", shot: true, bg: "#f2f2f7", ink: "#000", span: 2 },
      { story: "gym-less", title: "Taking things away", img: "gym-program.webp", phone: true, bg: "#14223f", span: 2 },
      { story: "gym-machine", title: "A machine you've never used", img: "gym-new-machine.webp", shot: true, bg: "#fff", ink: "#000", span: 2 },
      { story: "gym-honest", title: "Warning only when it's true", img: "gym-progress.webp", shot: true, alt: "An estimated one rep max rising over three months", bg: "#4a1718", span: 2 },
    ],
  },
  {
    id: "oncotrack",
    group: "apps",
    name: "OncoTrack",
    line: "Taking cancer treatment one day at a time.",
    tags: ["Swift", "SwiftUI", "SwiftData", "Figma"],
    about: [
      "My university dissertation: an iPhone app that brings medication, mood, symptoms and a journal into one calm timeline.",
    ],
    tiles: [
      { story: "mood-wave", title: "Showing a feeling", sub: "A feeling isn't one of five faces", img: "mood-wave-tile.mp4", bg: "#2e2618", span: 2, tall: true, fit: "cover" },
      { story: "home-page", title: "Only today", img: "q2a3r75i6xbAenJk8gjxfnIRCI.webp", bg: "#fff", ink: "#000", span: 2 },
      { story: "figma", title: "Layout before style", img: "wyh9KzPWqZ77GS4qtngaed6QxI.webp", bg: "#1f1f1f", span: 2, fit: "cover" },
      { story: "medication", title: "Never colour alone", img: "1g999WdDuZjmRtVEZ7dIacDl00.webp", alt: "A medication in OncoTrack", bg: "#a48d7a", span: 2 },
      { story: "journal", title: "Room for context", img: "3FEpFap4MZzWITPpjA7Hmqjgycw.webp", alt: "Writing a journal entry", bg: "#bfbfbf", ink: "#000", span: 2 },
    ],
  },
  {
    id: "shelf",
    group: "apps",
    hidden: true, // until there are screenshots from the TV
    name: "Shelf",
    line: "An Android TV home screen, learned from tvOS.",
    tags: ["Java", "Android"],
    about: [
      "My TV's home screen was busy, so I made a quiet one: a row of large tiles, a backdrop that follows your focus, and a clock.",
      "I used Apple TV as the teacher, measuring how tvOS behaves and matching it on a very different machine.",
    ],
    tiles: [
      { story: "shelf-measured", title: "Measured, not guessed", big: "±20 ms", sub: "Motion timed from screen recordings of tvOS", bg: "#1b131a", span: 3, tall: true },
      { story: "shelf-less", title: "Starting again, smaller", big: "No", sub: "If tvOS doesn't have it, neither does Shelf", bg: "#161616", span: 3 },
      { story: "shelf-switch", title: "One button to play", big: "1 press", sub: "Wake the PC, move the sound, switch the input", bg: "#141a12", span: 3 },
    ],
  },
  {
    id: "nesw-compass",
    group: "mods",
    name: "RPG Compass + Isometric Map",
    line: "Two Minecraft mods that feel like they were always there.",
    tags: ["Java", "Fabric"],
    about: [
      "A compass bar and an isometric map, each useful alone and better together.",
    ],
    tiles: [
      { story: "isomap", title: "Drawing a world from above", img: "isomap-terrain.webp", alt: "An isometric coastline and forest", bg: "#10161d", span: 4 },
      { story: "compass", title: "Finding your way at a glance", img: "compass-icon.webp", alt: "", bg: "#2e3a5c", span: 2 },
      { story: "fair-play", title: "Choosing what not to show", img: "isomap-fog.webp", alt: "Clouds covering unexplored land", bg: "#c0d8ff", ink: "#000", span: 6, tall: true, fit: "cover" },
    ],
  },
  {
    id: "brightness-sync",
    group: "tools",
    name: "BrightnessSync",
    line: "Laptop brightness keys for your external monitors.",
    tags: ["C#", "Windows"],
    about: [
      "The brightness keys stop at the edge of the laptop screen. This tiny tray app carries them on to external monitors over DDC/CI.",
      "The aim was for it to feel like part of Windows: the same keys, and a slider that follows your theme and accent colour.",
    ],
    links: [{ label: "View on GitHub", url: "https://github.com/DanWjB/BrightnessSync" }],
    tiles: [],
  },
  {
    id: "pocket-notes",
    group: "tools",
    name: "Pocket Notes",
    line: "A notebook that looks like it shipped with the game.",
    tags: ["Java", "Fabric"],
    about: [
      "Press one key and a page opens beside the world. Press Escape and it saves. There is nothing else to learn.",
      "It borrows the game's own book texture and sits to the right, so chat stays visible while you write.",
    ],
    tiles: [],
  },
];

// The projects that get their own bento on the home page, strongest first.
const FEATURED = ["gymapp-ios", "oncotrack", "nesw-compass"];

// Card images for the rest. A project with no entry here is a card of words only.
const COVERS = {};
