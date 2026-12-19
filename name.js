// The name on the home page is plain white. Clicking it dresses the letters in tortoiseshell, then wool, then plain again.
// Each material is a picture for the letters plus its own lighting in index.html (#gloss and #wool).
// To add one: write a picture (see tile), add it to fills below, and give it a filter there.
const title = document.querySelector(".opening h1 button");
if (title) {
  const rand = (to) => Math.random() * to;
  // A square picture drawn once, the first time it is wanted, and repeated across the letters.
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
    for (const light of lights) {
      light.setAttribute("x", at.x.toFixed(1));
      light.setAttribute("y", at.y.toFixed(1));
    }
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

  // Fingerprints and smears for the tortoiseshell: white marks, the size of the name, that the gloss filter shows near its reflection.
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

  // Plain white until it is clicked. Each click then moves to the next material, and after the last one back to plain.
  const wear = (i) => {
    worn = i;
    title.classList.toggle("patterned", i >= 0);
    if (i < 0) {
      title.style.filter = title.style.backgroundImage = title.style.backgroundSize = "";
    } else {
      const [image, size, material] = fills[i];
      title.style.filter = `url(#${material})`;
      title.style.backgroundImage = image();
      title.style.backgroundSize = size;
    }
    sessionStorage.setItem("name", i);
  };
  // After a case study the name is as it was left.
  const kept = cameBack ? sessionStorage.getItem("name") : null;
  let worn = -1;
  if (kept !== null && +kept >= 0) shell.decode().then(() => wear(+kept % fills.length));
  title.addEventListener("click", async () => {
    await shell.decode();
    wear(worn + 1 >= fills.length ? -1 : worn + 1);
  });
}
