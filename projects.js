// Every project on the site lives in this file. To add one, copy an entry and edit it.
// group: "apps" | "mods" | "tools"
// tiles: the cards shown for the project. span is the width out of 6, tall makes it double height.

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
    id: "oncotrack",
    group: "apps",
    name: "OncoTrack",
    line: "A mobile companion for cancer patients.",
    tags: ["Swift", "SwiftUI", "SwiftData", "Figma"],
    about: [
      "My university dissertation: an iPhone app that helps someone going through cancer treatment take it one day at a time.",
      "It brings medication schedules and reminders, a mood check-in, a journal and reports into one place.",
      "I built it with an MVVM architecture, kept the data in SwiftData, and tested it with users to work through accessibility and usability problems.",
    ],
    tiles: [
      { story: "home-page", title: "The Home Page", sub: "Taking treatment one day at a time", img: "q2a3r75i6xbAenJk8gjxfnIRCI.webp", bg: "#fff", ink: "#000", span: 2, tall: true },
      { story: "mood-wave", title: "The Mood Wave", img: "mood-wave-tile.mp4", bg: "#2e2618", span: 2, fit: "cover" },
      { story: "figma", title: "Using Figma for Prototyping", img: "wyh9KzPWqZ77GS4qtngaed6QxI.webp", bg: "#1f1f1f", span: 2, fit: "cover" },
      { title: "A journal", img: "3FEpFap4MZzWITPpjA7Hmqjgycw.webp", alt: "Writing a journal entry", bg: "#bfbfbf", span: 2 },
      { title: "Medication", img: "1g999WdDuZjmRtVEZ7dIacDl00.webp", alt: "OncoTrack screen", bg: "#a48d7a", span: 2 },
    ],
  },
  {
    id: "gymapp-ios",
    group: "apps",
    name: "GymApp",
    line: "A personal fitness tracker for iPhone.",
    tags: ["Swift", "SwiftUI", "SwiftData"],
    about: [
      "A workout tracker with routines, programmes, exercise history and stats. It started as an Android app, and the iPhone version has kept growing.",
      "The current design direction is Apple Music crossed with Fitness: every routine and exercise has artwork, and the content leads the screen.",
      "It is covered by unit and integration tests written with Swift Testing and XCTest.",
    ],
    // A tile without an img shows a placeholder. Add img: "file.png" (in the img folder) when you have the shot.
    tiles: [
      { title: "Artwork first", bg: "#24130f", span: 2, tall: true },
      { title: "Active workout", bg: "#101b14", span: 2 },
      { title: "Where it started", img: "ZupDd7ozcmAqqfUIROycRsY2aWc.webp", alt: "The first version of GymApp on Android", bg: "#ffddc2", ink: "#000", span: 2 },
      { title: "Rest timer", bg: "#1d160f", span: 2 },
      { title: "Muscle and volume", bg: "#10161d", span: 2 },
    ],
  },
  {
    id: "nesw-compass",
    group: "mods",
    name: "NESW Compass + Isomap",
    line: "Two Minecraft mods that work as a pair: a compass bar and an isometric map.",
    tags: ["Java", "Fabric"],
    about: [
      "NESW Compass adds a beta-style compass bar showing directions and your waypoints, with a built-in pixel editor for drawing waypoint icons.",
      "Isomap renders your world as an Alpha-style isometric map. With both installed, the compass's waypoints appear on the map and can be edited from there.",
      "NESW Compass Teams is a small add-on that shows each player's team next to their name.",
    ],
    tiles: [
      { title: "Isomap", bg: "#10161d", span: 2, tall: true },
      { title: "The compass bar", bg: "#141a12", span: 2 },
      { title: "Icon editor", bg: "#1d160f", span: 2 },
      { title: "Waypoints", bg: "#1b131a", span: 2 },
      { title: "Teams", bg: "#161616", span: 2 },
    ],
  },
  {
    id: "hot-join",
    group: "tools",
    name: "Hot-Join port",
    line: "Press START to join in splitscreen. Experimental.",
    tags: ["Java", "Legacy4J"],
    about: [
      "An add-on that opens an extra game window for each controller, so friends can join in splitscreen.",
      "It started as a port of Jab125's Hot-Join (LGPL-2.1). I reworked the networking, process handling, window layout and Legacy4J integration.",
      "It is experimental and only partly tested.",
    ],
    links: [{ label: "Original Hot-Join by Jab125", url: "https://github.com/Jab125/hot-join" }],
    tiles: [],
  },
  {
    id: "brightness-sync",
    group: "tools",
    name: "BrightnessSync",
    line: "Laptop brightness keys for your external monitors.",
    tags: ["C#", "Windows"],
    about: [
      "A tiny Windows tray app that lets your keyboard's brightness keys control external monitors over DDC/CI.",
      "Left-click the tray icon for a brightness slider that follows your Windows theme and accent colour.",
    ],
    links: [{ label: "View on GitHub", url: "https://github.com/DanWjB/BrightnessSync" }],
    tiles: [],
  },
];

// The projects that get their own bento on the home page, strongest first.
// Once GymApp has new screenshots, move "gymapp-ios" to the front.
const FEATURED = ["oncotrack", "gymapp-ios", "nesw-compass"];

// Card images for the rest. A project with no entry here gets a placeholder.
const COVERS = {};
