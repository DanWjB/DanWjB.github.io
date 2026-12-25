// Every project on the site lives in this file. To add one, copy an entry and edit it.
// group: "apps" | "mods" | "tools"
// tiles: the cards shown for the project. span is the width out of 6, tall makes it double height.
// A tile shows img, or big: a short figure or phrase set large. story is the id of its write-up in stories.js.
// shot: the img is a bare screenshot, so round its corners.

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
      { story: "gym-design", title: "One rule", sub: "Music for your things, Fitness for your numbers", img: "gym-exercise.webp", shot: true, bg: "#4a1718", span: 2, tall: true },
      { story: "gym-medals", title: "Records you can hold", img: "gym-medals-tile.webp", shot: true, bg: "#f2f2f7", ink: "#000", span: 2 },
      { story: "gym-less", title: "Taking things away", img: "gym-program.webp", shot: true, bg: "#14223f", span: 2 },
      { story: "gym-machine", title: "A new machine", img: "gym-new-machine.webp", shot: true, bg: "#fff", ink: "#000", span: 2 },
      { story: "gym-honest", title: "Testing my own advice", big: "30–45%", sub: "How often a warning was nagging the wrong people", bg: "#10161d", span: 2 },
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
      { story: "mood-wave", title: "The Mood Wave", sub: "A feeling isn't one of five faces", img: "mood-wave-tile.mp4", bg: "#2e2618", span: 2, tall: true, fit: "cover" },
      { story: "home-page", title: "Today", img: "q2a3r75i6xbAenJk8gjxfnIRCI.webp", bg: "#fff", ink: "#000", span: 2 },
      { story: "figma", title: "Figma first", img: "wyh9KzPWqZ77GS4qtngaed6QxI.webp", bg: "#1f1f1f", span: 2, fit: "cover" },
      { story: "medication", title: "Medication", img: "1g999WdDuZjmRtVEZ7dIacDl00.webp", alt: "A medication in OncoTrack", bg: "#a48d7a", span: 2 },
      { story: "journal", title: "A journal", img: "3FEpFap4MZzWITPpjA7Hmqjgycw.webp", alt: "Writing a journal entry", bg: "#bfbfbf", ink: "#000", span: 2 },
    ],
  },
  {
    id: "shelf",
    group: "apps",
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
      { story: "isomap", title: "Your world, from above", img: "isomap-terrain.webp", bg: "#10161d", span: 4 },
      { story: "compass", title: "The compass bar", img: "compass-icon.webp", alt: "", bg: "#2e3a5c", span: 2 },
      { story: "fair-play", title: "Deliberately not radar", big: "Fair", sub: "What the map chooses not to show", bg: "#141a12", span: 3 },
      { story: "switching", title: "Moving in", big: "0 setup", sub: "Your old waypoints come with you", bg: "#1d160f", span: 3 },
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
const FEATURED = ["gymapp-ios", "oncotrack", "shelf", "nesw-compass"];

// Card images for the rest. A project with no entry here is a card of words only.
const COVERS = {};
