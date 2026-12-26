// Every project on the site lives in this file. To add one, copy an entry and edit it.
// group: "apps" | "mods" | "tools"
// tiles: the cards shown for the project. span is the width out of 6, tall makes it double height.
// story is the id of the tile's write-up in stories.js, and of its artwork in art.js.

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
      { story: "gym-quiet", title: "Peace of mind, not notifications", sub: "It makes the call. You can always overrule it.", bg: "#101012", span: 6 },
      { story: "gym-home", title: "Everything leads to today", sub: "Past, then today, then the week", bg: "#0c0c0e", span: 6, tall: true },
      { story: "gym-machine", title: "Same number, different lift", sub: "Every machine keeps its own history", bg: "#f2f2f7", ink: "#000", span: 6 },
      { story: "gym-design", title: "One rule for every screen", sub: "Music for your things, Fitness for your numbers", bg: "#2a0b0d", span: 4, tall: true },
      { story: "gym-medals", title: "Records that feel earned", bg: "#000", span: 2 },
      { story: "gym-covers", title: "Artwork without photos", bg: "#161618", span: 2 },
      { story: "gym-honest", title: "Warning only when it's true", bg: "#0c1410", span: 6 },
      { story: "gym-less", title: "Taking things away", bg: "#e9e9ee", ink: "#000", span: 6, tall: true },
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
      { story: "mood-wave", title: "Showing a feeling", sub: "A feeling isn't one of five faces", bg: "#111014", span: 4, tall: true },
      { story: "home-page", title: "Only today", bg: "#dff3f8", ink: "#000", span: 2, tall: true },
      { story: "figma", title: "Layout before style", bg: "#1b1b1d", span: 2 },
      { story: "medication", title: "Never colour alone", bg: "#1a1208", span: 2 },
      { story: "journal", title: "Room for context", bg: "#d9d5ce", ink: "#000", span: 2 },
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
      { story: "isomap", title: "Drawing a world from above", bg: "#0b1626", span: 4, tall: true },
      { story: "compass", title: "Finding your way at a glance", bg: "#25365a", span: 2 },
      { story: "fair-play", title: "Choosing what not to show", bg: "#c0d8ff", ink: "#000", span: 2 },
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

