// Longer write-ups, carried over from the old portfolio. The text is as it was there.
// Blocks: h (heading), p (text), img, row (phones side by side), split (text beside a video), caption.

const STORIES = [
  {
    id: "onco-why",
    project: "oncotrack",
    title: "A place to reflect",
    lead: "On designing for cancer patients without making them feel like patients.",
    platform: "iOS",
    tech: "Swift, SwiftUI, SwiftData, Figma",
    blocks: [
      { intro: "OncoTrack was my university dissertation: an iPhone app for medication, mood, symptoms and a journal during cancer treatment. This conversation is about how it should feel." },
      { q: "Why design this?", a: [
        "Apps designed to support cancer patients feel clinical. They already get enough of that feeling.",
      ] },
      { pull: "A personal place for reflection and mental sanctuary." },
      { q: "What should it feel like instead?", a: [
        "People deserve to use software that makes them feel calm, that feels comfortable, that feels designed for them and what they are going through.",
        "I wanted to build a personal place for reflection and mental sanctuary.",
      ] },
      { screen: "img/yyvCVblieawG81dyGAWhjoygMY.webp", bg: "#2b4a57", alt: "Choosing what to log: mood, journal entry or medication" },
      { caption: "There is no account and no server: entries are stored on the phone." },
    ],
  },
  {
    id: "home-page",
    project: "oncotrack",
    title: "One day at a time",
    lead: "On a home page that only asks about today.",
    platform: "iOS",
    tech: "Swift, SwiftUI, Figma",
    blocks: [
      { intro: "The first thing OncoTrack shows is a single day: what was logged, and a friendly greeting inviting the next entry." },
      { q: "Why only today?", a: [
        "To take life one day at a time is a common and powerful sentiment. When designing for those battling a journey like cancer, it's important to resonate with something like that.",
      ] },
      { pull: "To take life one day at a time." },
      { row: [
        { src: "img/YzB21f5WaAnJVb7ROgShwGTyVTQ.webp", alt: "The home page on a difficult day" },
        { src: "img/V0UgfY1Au724JvkpDogFJmuSYtU.webp", alt: "The home page in the evening" },
        { src: "img/Ph9OzoetwBQLa6jE0gemnlZgiQM.webp", alt: "The home page in the afternoon" },
      ] },
      { q: "So what matters on that page?", a: [
        "What's important is how you feel now, how you did, and what you will do today.",
      ] },
      { img: "img/4xWjdVKNYBCy7NThophscCvKs.webp", alt: "Early card designs in Figma" },
      { caption: "Medication, journal and mood cards were designed one at a time in Figma, then combined and tested with users." },
    ],
  },
  {
    id: "mood-wave",
    project: "oncotrack",
    title: "A feeling in motion",
    lead: "On showing a mood without asking you to name a face.",
    platform: "iOS",
    tech: "Swift, SwiftUI",
    blocks: [
      { intro: "Logging a mood in OncoTrack means dragging a slider and watching water respond." },
      { q: "Why not a row of faces?", a: [
        "Mood is not discrete. It can be hard to categorise and definitively label how you feel.",
        "Discrete values also make it harder to communicate the minor fluctuations and differences day to day.",
      ] },
      { pull: "Mood is not discrete." },
      { q: "How does the wave speak?", a: [
        "As your logged mood grows more extreme, the wave amplifies and increases in frequency. It evokes energy at the extremes, whether that be positive or negative.",
      ] },
      { clip: "img/mood-wave-video.mp4" },
      { q: "And colour?", a: [
        "Colour is another way. We traverse through neutral grey to a positive green and the warmth of orange in the positive, and the loneliness of blue and the discomfort of purple in the negative.",
      ] },
      { q: "Why does it turn jagged?", a: [
        "The negative end of the spectrum sees the wave grow more jagged, evoking unrest and mirroring the image of an unruly sea.",
      ] },
      { caption: "A word beside the slider names the mood too, so nothing depends on telling colours apart." },
    ],
  },
  {
    id: "gym-quiet",
    project: "gymapp-ios",
    title: "Out of mind, by design",
    lead: "On building a training app that thinks for you without asking for your attention.",
    platform: "iOS",
    tech: "Swift, SwiftUI, SwiftData",
    blocks: [
      { intro: "GymApp logs your strength training and works out what comes next. This first conversation is about why it exists, and how something that clever can stay so quiet." },
      { q: "Where did it begin?", a: [
        "I've always found that many free tracking apps didn't offer the progression systems and flexibility, such as multiple gyms, to train the way I wanted to. I'd have to adjust how I was logging my workout to fit the app, not vice versa.",
      ] },
      { q: "Smarter apps exist. What was wrong with them?", a: [
        "Other apps that did offer smart features felt cluttered or disruptive, their 'smartness' taking away from the simple, out-of-mind experience I wanted, to feel focused at the gym.",
      ] },
      { pull: "Peace of mind without the loss of autonomy." },
      { q: "So how should a smart app behave?", a: [
        "GymApp is intentionally discreet. It adjusts your workout from learned behaviours to help you keep peace of mind that you're training optimally, without overloading you with popups and suggestions.",
        "We always favoured making the right decision for the user, offering an explanation if wanted, and allowing them to overrule, rather than constant suggestions and asks.",
      ] },
      { screen: "img/gym-exercise.webp", bg: "#4a1718", alt: "An exercise page leading with the last weight lifted" },
      { caption: "A stalled lift gets one small tag that opens the reason. Any target can be changed, and suggestions can be switched off for an exercise." },
    ],
  },
  {
    id: "gym-home",
    project: "gymapp-ios",
    title: "The starting point",
    lead: "On designing a Home screen that reads like time passing.",
    platform: "iOS",
    tech: "Swift, SwiftUI, SwiftData",
    blocks: [
      { intro: "Home holds your history, today's workout and your week on one continuous page. Here's why each sits where it does." },
      { q: "What did you want Home to be?", a: [
        "I wanted Home to truly feel like the starting point for how a user interacts with the app.",
      ] },
      { q: "Why does your history sit above today?", a: [
        "Its layout has a chronology to it: my past workouts are on the page, leading up to what I will do today and my week overview.",
        "It's easy and quick to navigate, and there's a more thematic sense of your gym journey feeling continuous.",
      ] },
      { detail: "calendar" },
      { pull: "My history is not tucked away. It leads directly up to today." },
      { q: "And today itself?", a: [
        "I wanted the active program to act as a smart stack: what I want should be on top.",
        "But people and their gym schedules aren't always perfect. Sometimes I want to skip a routine or jump to a different day in my program, and it should be easy to do so.",
        "It's another example of how the app subtly and unobtrusively nudges you on the right path, but never forces or restricts your own decision making.",
      ] },
      { detail: "stack" },
      { caption: "An early design asked whether to skip the next routine when you started another. That question was removed." },
      { q: "Why end on weekly sets?", a: [
        "The bars are a simple way of keeping the user informed. What should I focus on today? Which muscles need training?",
        "And it's rewarding to keep those bars topped up as I work out through the week.",
      ] },
      { detail: "bars" },
      { caption: "Tried and cut: cards for weekly stats, readiness and briefings, and a Start bar pinned to the screen." },
    ],
  },
  {
    id: "gym-machine",
    project: "gymapp-ios",
    title: "Progression that travels",
    lead: "On smart targets that know one machine isn't another.",
    platform: "iOS",
    tech: "Swift, SwiftUI, SwiftData",
    blocks: [
      { intro: "A weight stack's numbers only mean something on the machine they came from. This conversation is about progression that understands that." },
      { q: "Which feature are you most proud of?", a: [
        "How the app can adjust machine targets and progression between different equipment.",
      ] },
      { q: "Why does it matter?", a: [
        "Anyone who's worked out at multiple gyms, or even just at a gym with several types of the same machine or cables, knows the numbers on the plates don't always equate to the difficulty of the lift.",
      ] },
      { screen: "img/gym-equipment.webp", bg: "#3a3a3c", alt: "Choosing which cable stack or machine is in use, mid-workout" },
      { q: "What did you do before?", a: [
        "When I've used other apps in a different gym to usual, I've resorted to guesstimating equivalent numbers, or just refraining from logging a lift to avoid 'messing up' my charts and targets.",
        "So building an app that can adapt itself to this situation is incredibly useful.",
      ] },
      { pull: "The numbers on the plates don't always equate to the difficulty of the lift." },
      { screen: "img/gym-new-machine.webp", bg: "#3a3a3c", alt: "A workout with a new machine tag" },
      { h: "How It Works" },
      { p: "Each machine keeps its own history, so its targets and stall warnings come only from what you've lifted on it." },
      { p: "A machine you've never used starts at 70% of your usual load, with a small “new machine” tag. There's no calibration screen. Your first two sets adjust the ones that follow." },
      { p: "Starting light costs an easy set. Starting heavy could mean a failed rep, so the mistake is chosen to fall on the safe side." },
      { p: "Over time, the app learns how your machines compare, judged against your own strength at the time, so getting stronger isn't mistaken for an easier machine. One bad day can't skew it." },
      { p: "Your progress stays a single line across every machine, with no false jumps or drops. The weights you logged are never changed, and personal records stay with the machine you set them on." },
    ],
  },
  {
    id: "isomap",
    project: "nesw-compass",
    title: "Drawing a world from above",
    lead: "A map drawn block by block with your own textures.",
    platform: "Minecraft",
    tech: "Java, Fabric",
    blocks: [
      { p: "You can see through water to the sea floor, lamps stay lit at night, and ground under trees and roofs is shaded by how much sky reaches it." },
      { img: "img/isomap-fog.webp", alt: "The world map with clouds over unexplored land" },
      { caption: "What you haven't explored sits under cloud." },
      { h: "Never Lose Yourself" },
      { p: "When something hides you, a small egg-shaped window opens in it, as in old role-playing games. Underground, the map changes to your surroundings by itself." },
    ],
  },
  {
    id: "compass",
    project: "nesw-compass",
    title: "Finding your way at a glance",
    lead: "Where am I heading? Answered without opening anything.",
    platform: "Minecraft",
    tech: "Java, Fabric",
    blocks: [
      { p: "A slim bar of directions and waypoints that stays fully on screen at any size and hides while a menu or chat is open." },
      { h: "It Guesses Politely" },
      { p: "Name a waypoint and it gets a fitting icon. Draw your own in the pixel editor if you'd rather. Places you visit often show from further away." },
      { h: "For More Eyes" },
      { p: "There are six themes, including a colour-blind safe one, and a high-contrast outline option." },
      { h: "Moving In" },
      { p: "Other map mods' waypoints appear on the bar. If you remove one, a single command copies its waypoints over, custom icons included, and leaves the old files untouched." },
      { h: "Failing Softly" },
      { p: "If a game update breaks a connection to another mod, that one feature is switched off with a note in the log, and the compass carries on." },
    ],
  },
  {
    id: "fair-play",
    project: "nesw-compass",
    title: "Choosing what not to show",
    lead: "The most capable map isn't the fairest one.",
    platform: "Minecraft",
    tech: "Java, Fabric",
    blocks: [
      { p: "A map mod can easily show things a player shouldn't know. I drew that line in the design." },
      { p: "Hostile mobs and other players never appear. Animals show only where a screenshot from that angle would show them. The cave view reveals only the space near where you have been, so ores and hidden rooms stay hidden." },
      { p: "Marking structures runs only in single player, because many servers ban it. A warning was considered and rejected: it would have left the banned behaviour one toggle away." },
    ],
  },
];
