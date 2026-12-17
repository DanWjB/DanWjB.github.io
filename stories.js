// Longer write-ups, carried over from the old portfolio. The text is as it was there.
// Blocks: h (heading), p (text), img, row (phones side by side), split (text beside a video), caption.

const STORIES = [
  {
    id: "home-page",
    project: "oncotrack",
    title: "The Home Page",
    lead: "OncoTrack's home page gives cancer patients a focused view of the day ahead.",
    platform: "iOS",
    tech: "Swift, SwiftUI",
    blocks: [
      { row: [
        { src: "img/YzB21f5WaAnJVb7ROgShwGTyVTQ.webp", alt: "Home page screen" },
        { src: "img/V0UgfY1Au724JvkpDogFJmuSYtU.webp", alt: "Home page screen" },
        { src: "img/Ph9OzoetwBQLa6jE0gemnlZgiQM.webp", alt: "Home page screen" },
      ] },
      { p: "Cards are used to show entries such as logged medications, journal writings, and mood check-ins—These are laid out in a timeline, broken up by a friendly greeting prompting the user to add a new entry." },
      { img: "img/4xWjdVKNYBCy7NThophscCvKs.webp", alt: "Early card designs in Figma" },
      { caption: "Screenshot of early card designs in Figma." },
      { screen: "img/yyvCVblieawG81dyGAWhjoygMY.webp", bg: "#7ad9ff", alt: "Choosing what to log" },
      { caption: "Quick logging from the home page." },
    ],
  },
  {
    id: "mood-wave",
    project: "oncotrack",
    title: "The Mood Wave",
    lead: "Using sine waves to represent emotion.",
    platform: "iOS",
    tech: "Swift, SwiftUI",
    blocks: [
      { split: "OncoTrack allows patients to reflect on their daily wellness. This created the need to analogise feelings on a simple to understand scale.",
        video: "img/mood-wave-video.mp4" },
      { h: "Why Waves?" },
      { p: "Many options presented themselves, emojis seemed an obvious, universal way of representing different emotions. However, this came with a major drawback, emojis are discrete, meaning they can't represent emotions on a fully continuous spectrum, making it hard to capture the minute differences from day to day." },
      { p: "A wave on the other hand, can be manipulated continuously in its frequency and amplitude, as well as in colour. More extreme moods cause the wave to grow taller and denser, appearing more 'energetic'." },
      { h: "Handling Negativity" },
      { p: "Then came the problem of differentiating a 'happy' wave from an 'unhappy' one. Whilst the change in colour did this to an extent, a way was required to distinguish opposing moods also by shape." },
      { p: "As a wave enters the negative portion it grows jagged, following a zig-zag approximation instead of a typical sine function. The tapering edges of the wave help mirror the image of a rough sea, evoking tension and uncertainty." },
      { screen: "img/3cnLsSk1ZSu53F2z0QGG0QsyxQ.webp", bg: "#32d059", alt: "Logging symptoms" },
      { caption: "Logging symptoms." },
      { screen: "img/IMz0vRP1wPS3HbXcWvvhJIEWfA.webp", bg: "#ff9f0a", alt: "Mood history" },
      { caption: "Mood history." },
    ],
  },
  {
    id: "figma",
    project: "oncotrack",
    title: "Using Figma for Prototyping",
    platform: "iOS",
    tech: "Figma, Swift, SwiftUI",
    blocks: [
      { img: "img/wyh9KzPWqZ77GS4qtngaed6QxI.webp", alt: "Iterations of the home page design" },
      { p: "Figma was used from day one to discover the best ways to present action and information to the user. Above you can see how the home pages design was iterated upon and refined into what more closely resembles the final product." },
      { img: "img/4xWjdVKNYBCy7NThophscCvKs.webp", alt: "Card designs in Figma" },
      { p: "The home screens cards were designed individually before being combined into a prototype layout." },
      { img: "img/05RZwfiNvsDZvfCCXRIWsmWCBc.webp", alt: "Medication page wireframes in Figma" },
      { p: "Figma allowed for page layouts to be decided upon separately from the design of individual elements. The image above shows how the medication page was created, before introducing the apps stylisation." },
    ],
  },
];
