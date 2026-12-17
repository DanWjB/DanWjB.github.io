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

// Flowers like paper cut-outs, which scatter away from the cursor. In the opening they lie loose;
// further down, each starts in one of a few set spots.
// Add a flower: drop flower-NAME.webp in the img folder and list NAME here.
const FLOWERS = ["roses", "roses-red", "roses-pink", "sunflower", "sunflower-open", "aster", "tulip", "clematis", "lily"];
// Where the loose flowers land: [across %, down %, size in px]. Each visit nudges and turns them a little.
const SCATTER = [[5, 14, 260], [95, 12, 280], [9, 84, 230], [90, 80, 250], [19, 45, 190], [81, 47, 200], [30, 95, 180], [70, 94, 190], [50, 4, 160]];
const SCATTER_PHONE = [[1, 2, 125], [99, 1, 135], [6, 91, 130], [94, 90, 135], [0, 56, 100], [100, 55, 105]];
// [which part of the page, its possible spots (size, position and tilt are in style.css)]
const SPOTS = [
  ["#oncotrack", ["f-onco", "f-onco-low", "f-onco-left"]],
  ["#gymapp-ios", ["f-gym", "f-gym-top", "f-gym-right"]],
  ["#nesw-compass", ["f-compass", "f-compass-low", "f-compass-left"]],
  ["#more", ["f-more", "f-more-right"]],
  ["#about", ["f-about", "f-about-right", "f-about-low"]],
];

if (featured) {
  const nudge = (by) => (Math.random() * 2 - 1) * by;
  // Coming back from a case study keeps everything where it was left; a fresh visit deals again.
  let layout = cameBack && JSON.parse(sessionStorage.getItem("scrapbook") || "null");
  if (!layout) {
    const deck = [...FLOWERS];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    const scatter = matchMedia("(max-width: 760px)").matches ? SCATTER_PHONE : SCATTER;
    layout = {
      loose: scatter.map(([x, y, size], i) => ({ flower: deck[i], size, x: x + nudge(3), y: y + nudge(4), tilt: nudge(35), z: 2 + i })),
      set: SPOTS.map(([, spots], i) => ({ flower: deck[deck.length - 1 - i], spot: spots[Math.floor(Math.random() * spots.length)] })),
    };
  }
  const save = () => sessionStorage.setItem("scrapbook", JSON.stringify(layout));
  save();

  const flower = (name, className, where) => {
    const img = el("img", { class: `flower ${className}`, alt: "", "aria-hidden": "true" });
    img.src = `${IMG}flower-${name}.webp`;
    document.querySelector(where)?.append(img);
    return img;
  };
  // Every flower can be pushed: f.dx and f.dy are how far it has travelled from where it was put down,
  // f.turn how far it has spun.
  const place = (img, f, lean = "", lift = 0) => {
    img.style.transform = `translate(${f.dx || 0}px, ${f.dy || 0}px) ${lean} rotate(calc(var(--tilt) + ${f.turn || 0}deg)) scale(${1 + lift * 0.07})`;
    img.style.filter = `drop-shadow(0 ${10 + lift * 14}px ${14 + lift * 12}px rgba(0, 0, 0, .55))`;
  };
  // Speed across, speed down and spin. Each sheet catches the air a little differently.
  const sheet = (img, f) => {
    place(img, f);
    return { img, f, vx: 0, vy: 0, spin: 0, weight: 0.85 + Math.random() * 0.4, phase: Math.random() * 7 };
  };
  const loose = layout.loose.map((f) => {
    const img = flower(f.flower, "loose", ".opening");
    img.style.left = `${f.x}%`;
    img.style.top = `${f.y}%`;
    img.style.zIndex = f.z;
    img.style.setProperty("--size", f.size);
    img.style.setProperty("--tilt", `${f.tilt}deg`);
    return sheet(img, f);
  });
  const settled = layout.set.map((f, i) => {
    const img = flower(f.flower, f.spot, SPOTS[i][0]);
    img.setAttribute("loading", "lazy");
    return sheet(img, f);
  });
  const sheets = [...loose, ...settled];

  // The cursor (or a finger) pushes nearby flowers away. They glide, turn, lift a little and settle.
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pointer = null; // where it is, and how fast it is moving
  let running = false;
  let last = 0;

  const step = (now) => {
    const dt = last ? Math.max(0.5, Math.min((now - last) / 16.7, 3)) : 1; // first frame after waking counts as one
    last = now;
    const pageHeight = document.body.offsetHeight;
    let moving = false;
    // Where everything is now, then let neighbours nudge each other. They may overlap a little.
    const spots = sheets.map((p) => {
      const box = p.img.getBoundingClientRect();
      return { p, x: box.left + box.width / 2, y: box.top + box.height / 2, r: p.img.offsetWidth * 0.3 };
    });
    spots.forEach((a, i) => {
      for (const b of spots.slice(i + 1)) {
        const gap = Math.hypot(b.x - a.x, b.y - a.y);
        const overlap = a.r + b.r - gap;
        if (overlap <= 0) continue;
        // Direction from a to b; two in exactly the same place part at random.
        const nx = gap ? (b.x - a.x) / gap : Math.cos(a.p.phase);
        const ny = gap ? (b.y - a.y) / gap : Math.sin(a.p.phase);
        // A soft shove apart, plus some of the speed of whichever one ran into the other.
        const closing = (a.p.vx - b.p.vx) * nx + (a.p.vy - b.p.vy) * ny;
        const shove = overlap * 0.006 * dt + Math.max(0, closing) * 0.3;
        a.p.vx -= (nx * shove) / a.p.weight;
        a.p.vy -= (ny * shove) / a.p.weight;
        b.p.vx += (nx * shove) / b.p.weight;
        b.p.vy += (ny * shove) / b.p.weight;
        if (!calm && closing > 1) {
          a.p.spin -= closing * 0.04;
          b.p.spin += closing * 0.04;
        }
      }
    });
    for (const { p, x, y } of spots) {
      const { f, img } = p;
      if (pointer) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const away = Math.hypot(dx, dy) || 1;
        const reach = img.offsetWidth * 0.45 + 50;
        if (away < reach) {
          const near = 1 - away / reach;
          // A steady push outwards, plus a gust in the direction the cursor is travelling.
          p.vx += (((dx / away) * near * 2.4 + pointer.vx * near * 0.09) / p.weight) * dt;
          p.vy += (((dy / away) * near * 2.4 + pointer.vy * near * 0.09) / p.weight) * dt;
          // Pushed off centre, so it turns as it goes.
          if (!calm) p.spin += ((dx * pointer.vy - dy * pointer.vx) / (away * reach)) * -near * 0.5 + Math.sin(p.phase + now / 90) * near * 0.12;
        }
      }
      const drag = Math.pow(0.91, dt);
      p.vx *= drag;
      p.vy *= drag;
      p.spin *= Math.pow(0.93, dt);
      const speed = Math.hypot(p.vx, p.vy);
      if (speed < 0.05 && Math.abs(p.spin) < 0.03) {
        if (p.lift) place(img, f);
        p.vx = p.vy = p.spin = p.lift = 0;
        continue;
      }
      moving = true;
      // Soft edges at the sides, top and bottom of the page, so nothing is lost off it.
      if ((x < 0 && p.vx < 0) || (x > root.clientWidth && p.vx > 0)) p.vx *= -0.4;
      const down = y + scrollY;
      if ((down < 0 && p.vy < 0) || (down > pageHeight - img.offsetWidth / 2 && p.vy > 0)) p.vy *= -0.4;
      // Paper doesn't travel in a straight line: it swerves a touch while it is still quick.
      const sway = calm ? 0 : Math.sin(p.phase + now / 160) * speed * 0.12;
      f.dx = (f.dx || 0) + (p.vx - (p.vy / (speed || 1)) * sway) * dt;
      f.dy = (f.dy || 0) + (p.vy + (p.vx / (speed || 1)) * sway) * dt;
      f.turn = (f.turn || 0) + p.spin * dt;
      p.lift = Math.min(speed / 12, 1);
      const bend = (v) => (calm ? 0 : Math.max(-28, Math.min(28, v * 2.6)));
      place(img, f, `perspective(700px) rotateX(${-bend(p.vy)}deg) rotateY(${bend(p.vx)}deg)`, p.lift);
    }
    if (pointer) {
      pointer.vx *= 0.8;
      pointer.vy *= 0.8;
    }
    if (moving) requestAnimationFrame(step);
    else {
      running = false;
      save();
    }
  };
  const root = document.documentElement;
  const wake = () => {
    if (running) return;
    running = true;
    last = 0;
    requestAnimationFrame(step);
  };
  const moveTo = (x, y) => {
    const clamp = (v) => Math.max(-40, Math.min(40, v));
    pointer = { x, y, vx: pointer ? clamp(x - pointer.x) : 0, vy: pointer ? clamp(y - pointer.y) : 0 };
    wake();
  };
  const away = () => (pointer = null);
  addEventListener("pointermove", (e) => e.pointerType !== "touch" && moveTo(e.clientX, e.clientY));
  document.documentElement.addEventListener("pointerleave", away);
  // Fingers brush them aside while the page scrolls as usual.
  const touch = (e) => moveTo(e.touches[0].clientX, e.touches[0].clientY);
  addEventListener("touchstart", touch, { passive: true });
  addEventListener("touchmove", touch, { passive: true });
  addEventListener("touchend", away);
  addEventListener("touchcancel", away);
  addEventListener("scroll", () => pointer && wake(), { passive: true });
  addEventListener("pagehide", save);
  // Flowers dealt on top of one another ease apart once the page has its final layout.
  addEventListener("load", wake);
  addEventListener("resize", wake);
}

// Clicking the name moves to the next pattern filling its letters.
// Use your own: drop a picture in the img folder and add [() => `url(img/NAME.webp)`, size] to the list.
const title = document.querySelector(".opening h1 button");
if (title) {
  // Draws a square tile once, the first time it is wanted.
  const rand = (to) => Math.random() * to;
  const tile = (draw) => {
    let made;
    return () => {
      if (!made) {
        const canvas = el("canvas");
        canvas.width = canvas.height = 600;
        draw(canvas.getContext("2d"), 600);
        made = `url(${canvas.toDataURL()})`;
      }
      return made;
    };
  };

  // Tortoiseshell, recoloured from deep red-orange to gold. Even its darkest patches stand out from black.
  const shell = new Image();
  shell.src = `${IMG}pattern-tortoiseshell.webp`;
  const tortoiseshell = tile((pen, size) => {
    pen.drawImage(shell, 0, 0, size, size);
    const picture = pen.getImageData(0, 0, size, size);
    // [how light the original is, the colour it becomes]
    const ramp = [[0, [150, 42, 13]], [0.35, [188, 62, 15]], [0.7, [220, 112, 28]], [1, [244, 194, 100]]];
    const d = picture.data;
    for (let i = 0; i < d.length; i += 4) {
      const light = Math.min(1, (0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]) / 190);
      const n = ramp.findIndex(([at], k) => k && light <= at);
      const [from, a] = ramp[n - 1];
      const [to, b] = ramp[n];
      const part = (light - from) / (to - from);
      for (let c = 0; c < 3; c++) d[i + c] = a[c] + (b[c] - a[c]) * part;
    }
    pen.putImageData(picture, 0, 0);
  });
  // Red and black plaid, woven thread by thread in a twill and then brushed with loose fibres, like wool.
  const wool = tile((pen, size) => {
    const check = size / 4; // width of one red and one black band together
    const picture = pen.createImageData(size, size);
    const d = picture.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        // The diagonal rib: which thread is on top here, the upright one or the level one.
        const upright = (x + y) % 20 < 10;
        // Mostly the top thread, with a little of the one beneath showing through.
        const dark = (at) => (at % check < check / 2 ? 1 : 0);
        const shade = 0.68 * dark(upright ? x : y) + 0.32 * dark(upright ? y : x);
        const colour = [222 - 164 * shade, 66 - 52 * shade, 52 - 39 * shade];
        // Each thread is rounded, and no two spots take the dye quite alike.
        const round = 0.86 + 0.28 * Math.sin((((upright ? x : y) % 10) / 10) * Math.PI);
        const grain = round * (0.7 + Math.random() * 0.6);
        const i = (y * size + x) * 4;
        for (let c = 0; c < 3; c++) d[i + c] = colour[c] * grain;
        d[i + 3] = 255;
      }
    }
    pen.putImageData(picture, 0, 0);
    pen.lineWidth = 2.2;
    for (let n = 0; n < 3500; n++) {
      const x = rand(size), y = rand(size), turn = rand(Math.PI * 2), long = 8 + rand(16);
      pen.strokeStyle = n % 3 ? "rgba(255, 150, 130, .22)" : "rgba(20, 0, 0, .28)";
      // Repeated across the edges, so the tile joins up with itself.
      for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) {
        pen.beginPath();
        pen.moveTo(x + ox, y + oy);
        pen.quadraticCurveTo(x + ox + Math.cos(turn) * long * 0.5 + 2, y + oy + Math.sin(turn) * long * 0.5 - 2, x + ox + Math.cos(turn) * long, y + oy + Math.sin(turn) * long);
        pen.stroke();
      }
    }
  });
  const fills = [
    // [picture, size, material: the id of its lighting in index.html]
    [tortoiseshell, "1.4em", "gloss"],
    [wool, "1.6em", "wool"],
  ];

  // The gloss leans towards the cursor, gently: the light travels only part of the way, and eases there.
  const lights = document.querySelectorAll("#gloss fePointLight");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let aim = null;
  let at = null;
  const shineFrom = () => {
    at.x += (aim.x - at.x) * 0.12;
    at.y += (aim.y - at.y) * 0.12;
    for (const light of lights) light.setAttribute("x", at.x.toFixed(1));
    for (const light of lights) light.setAttribute("y", at.y.toFixed(1));
    if (Math.abs(aim.x - at.x) + Math.abs(aim.y - at.y) > 0.5) requestAnimationFrame(shineFrom);
    else at.resting = true;
  };
  const follow = (e) => {
    if (still || !title.classList.contains("patterned")) return;
    const box = title.getBoundingClientRect();
    aim = {
      x: box.width / 2 + (e.clientX - box.left - box.width / 2) * 0.6,
      y: -10 + (e.clientY - box.top - box.height / 2) * 0.2,
    };
    if (!at) at = { x: 200, y: -20, resting: true };
    if (at.resting) {
      at.resting = false;
      requestAnimationFrame(shineFrom);
    }
  };
  addEventListener("pointermove", follow);
  addEventListener("pointerdown", follow);

  // Fingerprints and smears for the tortoiseshell: white marks on nothing, the size of the name.
  const smudges = () => {
    const { width, height } = title.getBoundingClientRect();
    const canvas = el("canvas");
    canvas.width = Math.ceil(width * 2);
    canvas.height = Math.ceil(height * 2);
    const pen = canvas.getContext("2d");
    pen.scale(2, 2);
    pen.strokeStyle = "#fff";
    pen.lineCap = "round";
    // Prints: rings of broken ridges, fainter towards the outside.
    for (let n = 0; n < 7; n++) {
      pen.save();
      pen.translate((width * (n + 0.2 + rand(0.6))) / 7, height * (0.25 + rand(0.5)));
      const drag = [3 + rand(5), rand(4) - 2];
      pen.rotate(rand(Math.PI * 2));
      const size = height * (0.16 + rand(0.08));
      for (let r = 2; r < size; r += 3.4) {
        const strength = 0.75 * (1 - (r / size) * 0.6);
        pen.lineWidth = 2.2;
        pen.beginPath();
        for (let a = 0; a <= 6.4; a += 0.2) {
          const wobble = r + Math.sin(a * 3 + r * 0.3) * 1.2;
          if (Math.random() < 0.18) pen.moveTo(Math.cos(a) * wobble * 0.75, Math.sin(a) * wobble);
          else pen.lineTo(Math.cos(a) * wobble * 0.75, Math.sin(a) * wobble);
        }
        // the print itself, then two fainter copies pulled along the direction of the wipe
        [1, 0.45, 0.22].forEach((fade, k) => {
          pen.save();
          pen.translate(drag[0] * k, drag[1] * k);
          pen.globalAlpha = strength * fade;
          pen.stroke();
          pen.restore();
        });
      }
      pen.restore();
    }
    // Wiped smears and a little dust.
    for (let n = 0; n < 60; n++) {
      const x = rand(width), y = rand(height);
      pen.globalAlpha = 0.07 + rand(0.1);
      pen.lineWidth = 3 + rand(12);
      pen.beginPath();
      pen.moveTo(x, y);
      pen.quadraticCurveTo(x + 25, y - 4 - rand(14), x + 30 + rand(40), y - rand(12));
      pen.stroke();
    }
    pen.fillStyle = "#fff";
    for (let n = 0; n < 90; n++) {
      pen.globalAlpha = 0.3 + rand(0.6);
      pen.fillRect(rand(width), rand(height), 0.6 + rand(1), 0.6 + rand(1));
    }
    const mark = document.querySelector("#gloss feImage");
    mark.setAttribute("width", width);
    mark.setAttribute("height", height);
    mark.setAttribute("href", canvas.toDataURL());
  };
  document.fonts.ready.then(smudges);
  addEventListener("resize", smudges);

  const wear = (i) => {
    const [image, size, material] = fills[i];
    title.style.filter = `url(#${material})`;
    title.classList.add("patterned");
    title.style.backgroundImage = image();
    title.style.backgroundSize = size;
    sessionStorage.setItem("name", i);
  };
  // A material at random on each visit (the same one after a case study); each click swaps it.
  const kept = cameBack && sessionStorage.getItem("name");
  let worn = (kept ? +kept : Math.floor(rand(fills.length))) % fills.length;
  shell.decode().then(() => wear(worn));
  title.addEventListener("click", async () => {
    await shell.decode();
    wear((worn = (worn + 1) % fills.length));
  });
}
