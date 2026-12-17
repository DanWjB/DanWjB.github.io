const el = (tag, attrs = {}, ...kids) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) node.setAttribute(k, v);
  node.append(...kids.filter(Boolean));
  return node;
};

const chips = (tags) =>
  el("ul", { class: "chips" }, ...tags.map((t) =>
    el("li", {}, ICONS[t] && el("img", { src: IMG + ICONS[t], alt: "" }), t)));

const heading = (p, level = "h2") =>
  el("header", { class: "project-head" },
    el("div", { class: "title" }, el(level, {}, p.name), el("p", {}, p.line)),
    chips(p.tags));

const byId = (id) => PROJECTS.find((p) => p.id === id);
const caseLink = (id) => `case-study.html?s=${id}`;
// Which case study a tile opens: its written one, or one made from the tile itself.
const tileId = (t, p) => t.story || `${p.id}-${(t.title || "screen").toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

// A short silent video that plays on repeat, in place of a heavy animated GIF.
function loop(file, label) {
  const video = el("video", { src: IMG + file, autoplay: "", loop: "", playsinline: "", "aria-label": label });
  video.muted = true;
  return video;
}

function tile(t, p) {
  const cls = `tile w${t.span}${t.tall ? " tall" : ""}${t.fit === "cover" ? " cover" : ""}${t.title ? " titled" : ""}`;
  return el("a", { class: cls, href: caseLink(tileId(t, p)), style: `background:${t.bg};color:${t.ink || "#fff"}` },
    t.title && el("h3", {}, t.title + " ›"),
    t.sub && el("p", {}, t.sub),
    t.img && t.img.endsWith(".mp4")
      ? loop(t.img, t.alt || t.title)
      : t.img
      ? el("img", { src: IMG + t.img, alt: t.alt || t.title || "", loading: "lazy" })
      : el("div", { class: "placeholder slot" }, el("span", {}, "picture to come")));
}

// A screenshot if the project has one, otherwise a labelled placeholder.
function cover(p) {
  const c = COVERS[p.id];
  return c
    ? el("div", { class: "cover-art", style: `background:${c.bg}` }, el("img", { src: IMG + c.img, alt: "", loading: "lazy" }))
    : el("div", { class: "cover-art placeholder" }, el("span", {}, "picture to come"));
}

const showcase = (p) =>
  el("section", { id: p.id },
    heading(p),
    el("div", { class: "bento" }, ...p.tiles.map((t) => tile(t, p))));

// Projects without a bento of their own are a single card that opens their case study.
const card = (p, span) =>
  el("a", { class: `card w${span}`, href: caseLink(p.id) },
    el("div", { class: "card-body" }, el("h3", {}, p.name + " ›"), el("p", {}, p.line)),
    cover(p));

const featured = document.getElementById("featured");
if (featured) {
  document.getElementById("photo").src = IMG + PHOTO;
  featured.append(...FEATURED.map((id) => showcase(byId(id))));

  const others = PROJECTS.filter((p) => !FEATURED.includes(p.id));
  document.getElementById("others").append(...others.map((p) => card(p, 3)));

  // The bentos are built after the page loads, so jump to the linked section now.
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
}

const shot = (i) => el("img", { src: i.src || i.img, alt: i.alt, loading: "lazy" });

function block(b) {
  if (b.h) return el("h2", {}, b.h);
  if (b.p) return el("p", {}, b.p);
  if (b.todo) return el("p", { class: "todo" }, "To come: " + b.todo);
  if (b.caption) return el("p", { class: "caption" }, b.caption);
  if (b.img) return el("figure", {}, shot(b));
  if (b.row) return el("div", { class: "row" }, ...b.row.map(shot));
  if (b.screen) return el("div", { class: "screen", style: `background:${b.bg}` }, el("img", { src: b.screen, alt: b.alt }));
  if (b.placeholder) return el("div", { class: "placeholder big" }, el("span", {}, "picture to come"));
  if (b.link) return el("p", { class: "out" }, el("a", { class: "button", href: b.url }, b.link + " ›"));
  const video = el("video", { src: b.video, controls: "", loop: "", playsinline: "", autoplay: "" });
  video.muted = true;
  return el("div", { class: "split" }, el("p", {}, b.split), video);
}

// The outline every unwritten case study shows until a real one is added.
const OUTLINE = [
  ["The problem", "What needed solving, and who it was for."],
  ["Design decisions", "The choices that shaped it, with sketches or before and after."],
  ["Building it", "One interesting technical challenge and how it was solved."],
  ["Looking back", "Where it stands now, and what I would change."],
].flatMap(([h, text]) => [{ h }, { todo: text }]);

// Written case studies come from stories.js. Any other card gets one built from what the
// project already says about itself, ready to be replaced by a written one with the same id.
function findStudy(id) {
  const written = STORIES.find((x) => x.id === id);
  if (written) return { ...written, project: byId(written.project) };
  for (const p of PROJECTS) {
    const t = p.tiles.find((t) => tileId(t, p) === id);
    if (t && FEATURED.includes(p.id))
      return { project: p, title: t.title, lead: p.line, tech: p.tags.join(", "), blocks: [
        t.img ? { screen: IMG + t.img, bg: t.bg, alt: t.alt || t.title } : { placeholder: true },
        ...OUTLINE,
      ] };
    if (p.id === id)
      return { project: p, title: p.name, lead: p.line, tech: p.tags.join(", "), blocks: [
        ...p.about.map((text) => ({ p: text })),
        COVERS[p.id] ? { screen: IMG + COVERS[p.id].img, bg: COVERS[p.id].bg, alt: p.name } : { placeholder: true },
        ...OUTLINE,
        ...(p.links || []).map((l) => ({ link: l.label, url: l.url })),
      ] };
  }
}

const page = document.getElementById("case-study");
if (page) {
  const s = findStudy(new URLSearchParams(location.search).get("s"));
  if (!s) {
    page.append(el("h1", { class: "story-title" }, "Case study not found"));
  } else {
    const p = s.project;
    document.title = `${s.title} · Daniel Banks`;
    page.append(
      el("h1", { class: "story-title" }, s.title),
      s.lead ? el("p", { class: "lead" }, s.lead) : "",
      s.platform ? el("p", { class: "meta" }, el("b", {}, "Platform: "), s.platform) : "",
      chips(s.tech.split(", ")),
      el("div", { class: "story" }, ...s.blocks.map(block)));
  }
}

// "Take me home." puts you back where you were on the home page.
const tookMeHome = !!sessionStorage.getItem("goBack");
sessionStorage.removeItem("goBack");
const cameBack = tookMeHome || performance.getEntriesByType("navigation")[0]?.type === "back_forward";
if (featured) {
  const rows = [...document.querySelectorAll(".bento")];
  document.addEventListener("click", (e) => {
    if (e.target.closest("a.tile, a.card"))
      sessionStorage.setItem("place", JSON.stringify({ y: scrollY, x: rows.map((r) => r.scrollLeft) }));
  });
  const place = JSON.parse(sessionStorage.getItem("place") || "null");
  if (tookMeHome && place) {
    const restore = () => {
      rows.forEach((r, i) => (r.scrollLeft = place.x[i]));
      scrollTo({ top: place.y, behavior: "instant" });
    };
    restore();
    // Headings can change height once the fonts arrive.
    document.fonts.ready.then(restore);
  }
}
if (page) document.querySelector(".back").addEventListener("click", () => sessionStorage.setItem("goBack", "1"));

// Flowers laid over the home page like cut-outs in a scrapbook.
// Each visit uses one spot from every group below, chosen at random, so flowers never bunch up.
// FLOWERS are dealt into the chosen spots, each used at most once.
// Add a flower: drop flower-NAME.webp in the img folder and list NAME here.
const FLOWERS = ["roses", "roses-red", "roses-pink", "sunflower", "sunflower-open", "aster", "tulip", "clematis", "lily"];
// [which part of the page, its possible spots (size, position and tilt are in style.css)]
const SPOTS = [
  [".opening", ["f-top-right", "f-low-right"]],
  [".opening", ["f-top-left", "f-high-left"]],
  ["#oncotrack", ["f-onco", "f-onco-low", "f-onco-left"]],
  ["#gymapp-ios", ["f-gym", "f-gym-top", "f-gym-right"]],
  ["#nesw-compass", ["f-compass", "f-compass-low", "f-compass-left"]],
  ["#more", ["f-more", "f-more-right"]],
  ["#about", ["f-about", "f-about-right", "f-about-low"]],
];

if (featured) {
  // Coming back from a case study keeps the same arrangement; a fresh visit deals a new one.
  let layout = cameBack && JSON.parse(sessionStorage.getItem("layout") || "null");
  if (!layout) {
    const deck = [...FLOWERS];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    layout = SPOTS.map(([, spots], i) => ({ flower: deck[i % deck.length], spot: spots[Math.floor(Math.random() * spots.length)] }));
    sessionStorage.setItem("layout", JSON.stringify(layout));
  }
  layout.forEach(({ flower, spot }, i) => {
    const [where] = SPOTS[i];
    const img = el("img", { class: `flower ${spot}`, alt: "", "aria-hidden": "true", loading: where === ".opening" ? "eager" : "lazy" });
    img.src = `${IMG}flower-${flower}.webp`;
    document.querySelector(where)?.append(img);
  });
}
