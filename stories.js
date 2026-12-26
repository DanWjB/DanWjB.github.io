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
      { q: "What did you try that didn't work?", a: [
        "When developing GymApp it was easy to get carried away with showing statistics and insights. That information is always nice to have, but it can muddy the water of what's truly important when it comes to making informed, confident decisions.",
        "Trust is always at the core of my designs. When an app dumps a load of information on you, it can feel as if it's saying, “I can't interpret all this, you sort it out.”",
        "When an app is quiet, and deliberate about what it calls your attention to, you can feel that it knows what's meaningful and has your best interest in mind.",
      ] },
      { pull: "“I can't interpret all this, you sort it out.”" },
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
    id: "compass",
    project: "nesw-compass",
    title: "Out of the way",
    lead: "On keeping your waypoints without giving up your screen.",
    platform: "Minecraft",
    tech: "Java, Fabric",
    blocks: [
      { intro: "RPG Compass is a Minecraft mod that gathers your waypoints onto one slim bar. This conversation is about what it clears away." },
      { q: "Why make another waypoint mod?", a: [
        "I've never liked how waypoint mods work in Minecraft. Minimaps and in-world waypoints clutter so much of your screen.",
      ] },
      { pull: "Out of the way, and easy to follow." },
      { q: "What did you do instead?", a: [
        "RPG Compass puts your waypoints out of the way, on a simple compass bar that's easy to follow.",
      ] },
      { q: "And on a server?", a: [
        "It works with claim plugins such as Towny and WorldGuard, marking players' claims and towns on your compass as you discover them, so exploring a server starts to feel like an RPG.",
      ] },
      { caption: "The bar stays on screen at any size, and hides while a menu or chat is open." },
    ],
  },
  {
    id: "isomap",
    project: "nesw-compass",
    title: "Your world, from a new angle",
    lead: "On a map that still looks like Minecraft.",
    platform: "Minecraft",
    tech: "Java, Fabric",
    blocks: [
      { intro: "Isometric Map draws your world block for block, at an angle, using your own resource pack's textures." },
      { q: "Why this view?", a: [
        "I've always liked the old Minecraft alpha screenshots. They give you such a sense of pride and accomplishment to see your world from that perspective.",
      ] },
      { pull: "It still feels so uniquely Minecraft." },
      { q: "Why does that matter?", a: [
        "It still feels so uniquely Minecraft, which is a feeling that so much user-generated content often strays away from.",
      ] },
      { img: "img/isomap-fog.webp", alt: "The world map with clouds over unexplored land" },
      { caption: "It remembers where you've been. Fog and clouds hide the rest." },
      { h: "In the Details" },
      { p: "Trees, roofs, bridges and overhangs stand as you built them. You can see through water, and lamps glow at night. A window opens in whatever hides you on the world map." },
    ],
  },
  {
    id: "fair-play",
    project: "nesw-compass",
    title: "Left to discover",
    lead: "On the things a map shouldn't tell you.",
    platform: "Minecraft",
    tech: "Java, Fabric",
    blocks: [
      { intro: "A map mod can easily show more than a player should know. This conversation is about where the line was drawn." },
      { q: "How did you decide what to leave out?", a: [
        "I've never liked giving the player more information than they should have.",
        "Part of the fun of the game is not knowing what you're going to discover: relying on your own awareness of what's around you, and your own exploring, without cheap tricks like an enemy radar.",
      ] },
      { pull: "Part of the fun is not knowing what you're going to discover." },
      { q: "So what is the map for?", a: [
        "You should learn about your world through your own discoveries and interactions, not by staring at a user interface.",
        "Isometric Map strikes that balance. It encourages and rewards players for expanding their worlds and building interconnected settlements and locations, without detracting from the diegetic nature of Minecraft's interactions and gameplay.",
      ] },
      { q: "What was the hardest call?", a: [
        "Marking structures you've seen is great for exploring, but many servers ban mods that locate them.",
        "A warning would have been the easy route, but it leaves the banned behaviour one toggle away. So on servers, RPG Compass doesn't scan for structures at all.",
        "Claims are still marked, because that only reads what the server has already chosen to show you.",
      ] },
      { h: "Where the Line Sits" },
      { p: "Hostile mobs and other players never appear. The cave view shows only what is near where you have been, so it isn't an x-ray." },
    ],
  },
];
