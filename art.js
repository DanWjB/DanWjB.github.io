// The artwork on the bento tiles: one composition for each story, built from the projects' own screens and drawing
// code. Each scales with its tile. Sizes inside are in container units (cqw, cqh, cqmin).

const STILL = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Runs draw(seconds) while the node is on screen. With Reduce Motion it draws one still frame.
function animate(node, draw, stillAt = 2) {
  let frame = 0;
  const tick = (ms) => { draw(ms / 1000); frame = requestAnimationFrame(tick); };
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) STILL ? draw(stillAt) : (frame = requestAnimationFrame(tick));
  }).observe(node);
  new ResizeObserver(() => draw(STILL ? stillAt : performance.now() / 1000)).observe(node);
}

// Matches a canvas to its size on screen and returns that size in CSS pixels.
function fit(canvas) {
  const w = canvas.clientWidth, h = canvas.clientHeight, r = Math.min(devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
  }
  canvas.getContext("2d")?.setTransform(r, 0, 0, r, 0, 0);
  return [w, h];
}

// Where the pointer is over a tile, -1 to 1 on each axis, or null when it is elsewhere.
function pointer(node) {
  const at = { p: null };
  node.addEventListener("pointermove", (e) => {
    const b = node.getBoundingClientRect();
    at.p = [((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1];
  });
  node.addEventListener("pointerleave", () => (at.p = null));
  return at;
}

const div = (cls, ...kids) => el("div", { class: cls }, ...kids);
const picture = (file, cls) => el("img", { class: cls, src: IMG + file, alt: "", loading: "lazy" });

// ---- GymApp: generated covers, after GeneratedCover.swift. Swells climbing over a gradient, coloured by muscle. ----

let covers = 0;
function coverArt(name, muscles, hue, cls) {
  const id = `c${++covers}`;
  const tone = (s, l, h = 0) => `hsl(${hue + h} ${s}% ${l}%)`;
  const ribbon = (y, lit, body, i) =>
    `<linearGradient id="${id}${i}" x1=".4" y1=".4" x2=".6" y2=".8"><stop stop-color="${lit}"/><stop offset="1" stop-color="${body}"/></linearGradient>
     <path transform="rotate(-20 50 ${y})" d="M-35 ${y}C25 ${y + 36} 75 ${y - 36} 135 ${y}V190H-35Z" fill="url(#${id}${i})" style="filter:drop-shadow(0 -2px 6px #0007)"/>`;
  const box = div(`album ${cls}`);
  box.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
    <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${tone(80, 20)}"/><stop offset="1" stop-color="${tone(85, 55, 18)}"/></linearGradient>
    <rect width="100" height="100" fill="url(#${id}g)"/>
    ${ribbon(54, tone(85, 58, 16), tone(75, 42), 1)}${ribbon(74, tone(80, 50), tone(80, 30), 2)}${ribbon(94, tone(75, 40), tone(85, 18), 3)}
  </svg><b>${name}</b><span>${muscles}</span>`;
  return box;
}

// ---- OncoTrack: the mood wave, after the Wave shape in MoodView.swift. ----

const MOODS = [[175, 82, 222], [0, 122, 255], [142, 142, 147], [52, 199, 89], [255, 149, 0]];
const MOOD_NAMES = ["Very Unwell", "Unwell", "Slightly Unwell", "Neutral", "Slightly Well", "Well", "Very Well"];

function moodWave() {
  const canvas = el("canvas"), word = el("b"), dot = el("i");
  const node = div("art mood", canvas, div("mood-ui", word, div("track", dot)));
  const at = pointer(node);
  let mood = 0.8;
  animate(node, (s) => {
    const [w, h] = fit(canvas), g = canvas.getContext("2d");
    if (!w) return;
    const want = at.p ? at.p[0] : Math.sin(s * 0.45) * 0.95;
    mood = STILL ? 0.8 : mood + (want - mood) * 0.06;
    const x = (mood + 1) / 2 * (MOODS.length - 1), i = Math.min(Math.floor(x), MOODS.length - 2);
    const rgb = MOODS[i].map((c, k) => Math.round(c + (MOODS[i + 1][k] - c) * (x - i))).join();
    node.style.setProperty("--mood", `rgb(${rgb})`);
    word.textContent = MOOD_NAMES[Math.min(6, Math.floor((mood + 1) * 3.5))];
    dot.style.left = `${(mood + 1) * 50}%`;

    g.clearRect(0, 0, w, h);
    const phase = s * Math.PI / 4, waves = Math.abs(mood) * 12;
    for (const [amp, alpha, shift] of [[30, 0.55, 1.4], [50, 1, 0]]) {
      const height = Math.max(3, Math.abs(mood) * amp) * (h / 330);
      g.beginPath();
      g.moveTo(0, h);
      for (let px = 0; px <= w; px += 1) {
        const taper = 1 - ((px - w / 2) / (w / 2)) ** 2;
        const a = (px / w) * waves + phase + shift;
        // Smooth above neutral, jagged below it.
        const v = mood < 0 ? Math.abs(((a * 1.5) % (Math.PI * 2)) - Math.PI) / Math.PI * 2 - 1 : Math.sin(a);
        g.lineTo(px, h * 0.6 + taper * height * v);
      }
      g.lineTo(w, h);
      const fill = g.createLinearGradient(0, h * 0.45, 0, h);
      fill.addColorStop(0, `rgba(${rgb},${alpha})`);
      fill.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = fill;
      g.fill();
    }
  }, 4);
  return node;
}

// ---- RPG Compass: the bar, drawn in game-sized pixels and scaled up. ----

const GLYPHS = {
  N: ["1...1", "11..1", "11..1", "1.1.1", "1..11", "1..11", "1...1"],
  E: ["11111", "1....", "1....", "1111.", "1....", "1....", "11111"],
  S: [".1111", "1....", "1....", ".111.", "....1", "....1", "1111."],
  W: ["1...1", "1...1", "1...1", "1.1.1", "1.1.1", "11.11", "1...1"],
};
const PLACES = [
  { at: 28, name: "Home", colour: "#ffd45e", art: ["...1...", "..111..", ".11111.", "1111111", ".1.1.1.", ".1...1.", ".11111."] },
  { at: -52, name: "Mine", colour: "#7fe3ff", art: [".11111.", "1..1..1", "...1...", "...1...", "...1...", "...1...", "...1..."] },
  { at: 100, name: "Village", colour: "#8ee07a", art: ["..111..", ".11111.", "1111111", "1.111.1", "1111111", "11...11", "11...11"] },
];

function compassBar() {
  const canvas = el("canvas", { class: "pixels" }), label = el("b");
  const node = div("art compass", div("glow"), canvas, label);
  const at = pointer(node);
  let yaw = 10;
  animate(node, (s) => {
    const w = 120, h = 30;
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext("2d");
    const want = at.p ? at.p[0] * 110 : Math.sin(s * 0.35) * 80;
    yaw = STILL ? 14 : yaw + (want - yaw) * 0.05;
    const smoke = g.createLinearGradient(0, 0, w, 0);
    smoke.addColorStop(0, "#0000");
    smoke.addColorStop(0.3, "#080c12cc");
    smoke.addColorStop(0.7, "#080c12cc");
    smoke.addColorStop(1, "#0000");
    g.fillStyle = smoke;
    g.fillRect(0, 8, w, 13);
    const place = (deg) => {
      const off = ((deg - yaw + 540) % 360) - 180;
      return Math.abs(off) > 90 ? null : [Math.round(w / 2 + off * 0.6), Math.min(1, (90 - Math.abs(off)) / 30)];
    };
    const stamp = (rows, x, y, colour) => {
      g.fillStyle = colour;
      rows.forEach((row, j) => [...row].forEach((c, i) => c === "1" && g.fillRect(x + i, y + j, 1, 1)));
    };
    for (let deg = 0; deg < 360; deg += 15) {
      const p = place(deg);
      if (!p) continue;
      g.globalAlpha = p[1];
      const letter = deg % 90 === 0 && "NESW"[deg / 90];
      if (letter) stamp(GLYPHS[letter], p[0] - 2, 11, letter === "N" ? "#ff6b5e" : "#fff");
      else { g.fillStyle = "#c8c8c8b0"; g.fillRect(p[0], 13, 1, 3); }
    }
    let near = null;
    for (const m of PLACES) {
      const p = place(m.at);
      if (!p) continue;
      g.globalAlpha = p[1];
      stamp(m.art, p[0] - 2, 12, "#000");
      stamp(m.art, p[0] - 3, 11, m.colour);
      if (Math.abs(p[0] - w / 2) < 10) near = m;
    }
    g.globalAlpha = 1;
    stamp(["11111", ".111.", "..1.."], w / 2 - 2, 4, "#fff");
    label.textContent = near ? near.name : "";
  });
  return node;
}

// ---- The compositions, by story id. ----

const ART = {
  // One filled-in set and one small tag. The reason only unfolds when the tag is opened.
  "gym-quiet": () => {
    const node = div("art quiet", div("note",
      div("name", el("b", {}, "Bench Press"), el("span", {}, "stalled")),
      div("target", el("b", {}, "72.5"), el("i", {}, "kg"), el("b", {}, "8"), el("i", {}, "reps")),
      div("why", el("p", {}, "No progress over the last 4 sessions. Next time the load drops from 80 to 72.5 kg."))));
    animate(node, (s) => node.classList.toggle("open", STILL || s % 7 > 3), 4);
    return node;
  },

  // Home as one line through time: finished days above, today's stack, then the week's sets.
  "gym-home": () => {
    const hues = { p: "#de5454", u: "#4078d1", l: "#42a85c" };
    const past = "p.u.l..p.u.l..p.u.";
    const days = [...past].map((d) => el("i", d === "." ? {} : { class: "done", style: `--c:${hues[d]}` }));
    const cards = [["LEGS", "Quads · Glutes", 138, "back"], ["PULL", "Back · Biceps", 217, "mid"], ["PUSH", "Chest · Triceps", 0, "top"]].map((c) => coverArt(...c));
    cards[2].append(el("em", {}, "▶ Start"));
    const bars = [["Chest", 0.55, 1, "#de5454"], ["Back", 1, 1, "#4078d1"], ["Delts", 0.7, 0.7, "#ed805c"], ["Quads", 1, 1, "#42a85c"], ["Biceps", 0.4, 0.4, "#619adb"], ["Triceps", 0.3, 0.65, "#db667a"]]
      .map(([name, now, then, c]) => div("bar", div("well", el("i", { style: `--now:${now};--then:${then};--c:${c}` }), el("em", {}, "✓")), el("span", {}, name)));
    const node = div("art home", div("timeline",
      div("calendar", ...days, el("i", { class: "today" })),
      div("stack", ...cards),
      div("bars", ...bars)));
    // A workout lands: the bars rise, and any that reach their target dim and take a tick.
    animate(node, (s) => {
      const logged = STILL || s % 7 > 3;
      node.classList.toggle("logged", logged);
      bars.forEach((bar) => {
        const fill = bar.querySelector("i").style;
        bar.classList.toggle("met", +fill.getPropertyValue(logged ? "--then" : "--now") >= 1);
      });
    }, 4);
    return node;
  },

  "gym-machine": () => {
    const row = (n, kg, done) => div(`set${done ? " done" : ""}`, el("i", {}, n), el("span", {}, "40 × 10"), el("b", {}, kg), el("b", {}, "10"), el("em", {}, "✓"));
    const next = [row("2", "40"), row("3", "40")];
    const node = div("art machine", div("glass",
      div("name", el("b", {}, "Cable Fly"), el("span", {}, "new machine")), row("1", "40", true), ...next));
    let shown = "";
    // The first set is logged, then the sets still to do follow it up.
    animate(node, (s) => {
      const kg = STILL || s % 6 > 2.4 ? "45" : "40";
      if (kg === shown) return;
      shown = kg;
      for (const r of next) {
        r.children[2].textContent = kg;
        r.children[1].textContent = `${kg} × 10`;
        r.classList.toggle("moved", kg === "45");
      }
    });
    return node;
  },

  "mood-wave": moodWave,

  "home-page": () => div("art device", picture("q2a3r75i6xbAenJk8gjxfnIRCI.webp")),

  "journal": () => div("art device", picture("3FEpFap4MZzWITPpjA7Hmqjgycw.webp")),

  "figma": () => div("art wall", ...[0, 1].map(() => picture("wyh9KzPWqZ77GS4qtngaed6QxI.webp"))),

  "medication": () => div("art meds",
    ...["taken", "missed"].map((state) => div(`disc ${state}`, div("pill"), el("em", {}, state === "taken" ? "✓" : "!"), el("span", {}, state === "taken" ? "Taken" : "Missed"))),
    div("severity", ...[["Mild", "#0a84ff"], ["Moderate", "#8e8e93"], ["Severe", "#ff9f0a"]].map(([t, c]) => el("span", { style: `--c:${c}` }, t)))),

  "isomap": () => div("art island", div("glow"), picture("isomap-terrain.webp", "land")),

  "compass": compassBar,

  "fair-play": () => div("art fog", picture("isomap-fog.webp")),

  "brightness-sync": () => div("art flyout", div("panel", el("span", {}, "☀"), div("slider", el("i")), el("b", {}, "70"))),

  "pocket-notes": () => div("art book", div("page",
    el("p", {}, "Iron at Y 16"), el("p", {}, "Village past the river"), el("p", {}, "Bring a spare bed"), el("i"))),
};
