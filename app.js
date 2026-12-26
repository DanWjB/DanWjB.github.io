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

function tile(t, p) {
  const cls = `tile w${t.span}${t.tall ? " tall" : ""}`;
  return el("a", { class: cls, href: caseLink(t.story), style: `background:${t.bg};color:${t.ink || "#fff"}` },
    ART[t.story](),
    el("div", { class: "words" }, el("h3", {}, t.title + " ›"), t.sub && el("p", {}, t.sub)));
}

const showcase = (p) =>
  el("section", { id: p.id },
    heading(p),
    el("div", { class: "bento" }, ...p.tiles.map((t) => tile(t, p))));

// Projects without a bento of their own are a single card that opens their case study.
const card = (p, span) =>
  el("a", { class: `card w${span}`, href: caseLink(p.id) },
    el("div", { class: "card-body" }, el("h3", {}, p.name + " ›"), el("p", {}, p.line)),
    ART[p.id]());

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
  if (b.intro) return el("p", { class: "intro" }, b.intro);
  if (b.pull) return el("blockquote", {}, b.pull);
  // One part of the Home artwork, with the rest dimmed.
  if (b.detail) return el("div", { class: `detail on-${b.detail}` }, ART["gym-home"]());
  if (b.clip) {
    const clip = el("video", { class: "clip", src: b.clip, controls: "", loop: "", playsinline: "", autoplay: "" });
    clip.muted = true;
    return clip;
  }
  if (b.q) return el("section", { class: "qa" }, el("h2", {}, b.q), ...b.a.map((t) => el("p", {}, t)));
  if (b.h) return el("h2", {}, b.h);
  if (b.p) return el("p", {}, b.p);
  if (b.caption) return el("p", { class: "caption" }, b.caption);
  if (b.img) return el("figure", {}, shot(b));
  if (b.row) return el("div", { class: "row" }, ...b.row.map(shot));
  if (b.screen) return el("div", { class: "screen", style: `background:${b.bg}` }, el("img", { src: b.screen, alt: b.alt }));
  if (b.link) return el("p", { class: "out" }, el("a", { class: "button", href: b.url }, b.link + " ›"));
  const video = el("video", { src: b.video, controls: "", loop: "", playsinline: "", autoplay: "" });
  video.muted = true;
  return el("div", { class: "split" }, el("p", {}, b.split), video);
}

// Written case studies come from stories.js. A card without one gets a page built from what the project says about itself.
function findStudy(id) {
  const written = STORIES.find((x) => x.id === id);
  if (written) return { ...written, project: byId(written.project) };
  const p = byId(id);
  if (p)
    return { project: p, title: p.name, lead: p.line, tech: p.tags.join(", "), blocks: [
      ...p.about.map((text) => ({ p: text })),
      ...(p.links || []).map((l) => ({ link: l.label, url: l.url })),
    ] };
}

const heroColour = (id) =>
  PROJECTS.flatMap((p) => p.tiles).find((t) => t.story === id)?.bg || "#161616";

// The following article in the same project, for projects with written ones.
function nextStory(id, p) {
  const written = p.tiles.filter((t) => STORIES.some((s) => s.id === t.story && s.blocks.some((b) => b.q)));
  const i = written.findIndex((t) => t.story === id);
  if (i < 0 || written.length < 2) return "";
  const next = written[(i + 1) % written.length];
  return el("a", { class: "next", href: caseLink(next.story) }, el("span", {}, "Next conversation"), el("b", {}, next.title + " ›"));
}

const page = document.getElementById("case-study");
if (page) {
  const id = new URLSearchParams(location.search).get("s");
  const s = findStudy(id);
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
      ART[id] ? el("div", { class: "hero", style: `background:${heroColour(id)}` }, ART[id]()) : "",
      el("div", { class: "story" }, ...s.blocks.map(block), nextStory(id, s.project)));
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
