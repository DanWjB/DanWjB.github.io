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
  const root = document.documentElement;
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
  root.addEventListener("pointerleave", away);
  // Fingers brush them aside while the page scrolls as usual.
  const touch = (e) => moveTo(e.touches[0].clientX, e.touches[0].clientY);
  addEventListener("touchstart", touch, { passive: true });
  addEventListener("touchmove", touch, { passive: true });
  addEventListener("touchend", away);
  addEventListener("touchcancel", away);
  // A cursor that stays still also pushes whatever scrolls underneath it.
  addEventListener("scroll", () => pointer && wake(), { passive: true });
  addEventListener("pagehide", save);
  // Flowers dealt on top of one another ease apart once the page has its final layout.
  addEventListener("load", wake);
  addEventListener("resize", wake);
}

