// Oyuncunun kendi yüzü. Her yüz baştan sona çizilmiş gerçekçi bir portredir; kaş, göz, burun ve ağız aynı ölçüye oturtulmuş
// diğer portrelerden yumuşak kenarla alınır. Saç, sakal, başlık ve kıyafet ayrı katmandır. Resimler assets/portre/ altındadır.

const range = name => Array.from({ length: 6 }, (_, index) => `${name}-${index + 1}`);

export const SKINS = ["#ffffff", "#f6e0c6", "#e6c4a0", "#c99c74", "#a27452"];
export const HAIRS = [["#2f2926", "Siyah"], ["#5f402b", "Kahverengi"], ["#94693f", "Kumral"], ["#84452a", "Kızıl"], ["#ab8a5c", "Sarı"]];
export const IRISES = ["#33221a", "#6b4526", "#6f7c50", "#6489a6", "#858f94"];
// Her rengin parlaklığı ve bebek çevresindeki sıcak halkanın payı.
const EYE_LIGHT = [[.55, 0], [1, 0], [.62, .5], [.6, .25], [.62, .12]];
const GREY = "#aea493";

// Oyuncunun seçebildiği bölümler. "yok" boş bırakır.
const FEATURES = { yuz: range("yuz"), kas: range("kas"), goz: range("goz"), burun: range("burun"), agiz: range("agiz") };
export const PARTS = {
  e: { ...FEATURES, sac: ["yok", ...range("sac-e")], biyik: ["yok", ...range("biyik")], baslik: ["yok", "fes", "kalpak", "kabalak", "kasket", "sarik", "fotr"], kiyafet: range("kiyafet-e") },
  k: { ...FEATURES, sac: ["yok", ...range("sac-k")], biyik: ["yok"], baslik: ["yok", "yazma", "carsaf", "klos", "ipek", "hemsire", "bere"], kiyafet: range("kiyafet-k") }
};
// Çevrimdışı oynamak ve denetim için bütün resim adları.
export const FACE_FILES = [
  ...["e", "k"].flatMap(sex => ["g", "y", "c"].flatMap(age => range(`yuz-${sex}-${age}`))), ...range("topuz"), ...range("cocuksac-e"), ...range("cocuksac-k"), ...range("biyik"),
  ...["e", "k"].flatMap(sex => [...range(`sac-${sex}`).flatMap(name => [name, `${name}-m`]), ...range(`kiyafet-${sex}`), ...range(`gogus-${sex}`), ...PARTS[sex].baslik.slice(1).flatMap(name => [name, `${name}-m`])]), ...PARTS.k.baslik.slice(1).map(name => `${name}-sac`)
];
export const PART_NAMES = { yuz: "Yüz", sac: "Saç", kas: "Kaş", goz: "Göz", burun: "Burun", agiz: "Ağız", biyik: "Bıyık ve sakal", baslik: "Başlık", kiyafet: "Kıyafet" };

export const defaultFace = (sex = "e") => sex === "k"
  ? { sex, ten: 0, sacRenk: 1, gozRenk: 1, yuz: "yuz-1", kas: "kas-1", goz: "goz-1", burun: "burun-1", agiz: "agiz-1", sac: "sac-k-2", biyik: "yok", baslik: "yok", kiyafet: "kiyafet-k-2" }
  : { sex, ten: 0, sacRenk: 0, gozRenk: 1, yuz: "yuz-1", kas: "kas-1", goz: "goz-1", burun: "burun-1", agiz: "agiz-1", sac: "sac-e-1", biyik: "biyik-2", baslik: "yok", kiyafet: "kiyafet-e-2" };

export function randomFace(sex) {
  const pick = list => list[Math.floor(Math.random() * list.length)], face = { sex, ten: Math.floor(Math.random() * 4), sacRenk: Math.floor(Math.random() * HAIRS.length), gozRenk: Math.floor(Math.random() * IRISES.length) };
  for (const [part, list] of Object.entries(PARTS[sex])) face[part] = pick(list);
  if (Math.random() < .5) face.baslik = "yok";
  return face;
}

// Kaydedilmiş yüzde bilinmeyen parça varsa varsayılanı kullan.
export function cleanFace(face) {
  const sex = face?.sex === "k" ? "k" : "e", base = defaultFace(sex), clean = { ...base };
  for (const part of Object.keys(PARTS[sex])) if (PARTS[sex][part].includes(face?.[part])) clean[part] = face[part];
  for (const [key, list] of [["ten", SKINS], ["sacRenk", HAIRS], ["gozRenk", IRISES]]) if (Number.isInteger(face?.[key]) && list[face[key]]) clean[key] = face[key];
  return clean;
}

// Bütün resimler 512 birimlik ortak karededir: gözler aynı yerde durur.
// Portre ölçüleri: sol göz x, y, sağ göz x, y, burun altı, ağız, çene, çene genişliği. g genç, y yaşlı, c çocuk.
const SIZE = 512, EYE = 212;
const FACES = {
  "e-g": [[209.4, 208.8, 301, 209.8, 282, 311.8, 376.9, 89], [208.2, 209.5, 300.9, 209.6, 271.3, 304.7, 376, 90], [208.8, 208.6, 300.8, 209.1, 295, 324.2, 390.4, 78.5], [209.1, 209.5, 300.3, 209.5, 271.8, 304.1, 371.5, 90], [208.7, 209.4, 302, 207.9, 289.7, 316.7, 379.2, 87.5], [209.6, 209.8, 301.3, 209.6, 274.4, 305.4, 376.8, 90]],
  "e-y": [[209.4, 209.1, 301.4, 209.9, 283.3, 312.4, 377.1, 89], [207.6, 209.5, 300.3, 210, 271.8, 302.2, 373.9, 90], [209.9, 208.7, 302, 209.5, 297.3, 325, 391.1, 80], [208.7, 209.6, 300.1, 209.6, 273.1, 304.4, 371.7, 90], [208.3, 208.8, 301.5, 208.9, 291.4, 316.8, 381, 87.5], [209.5, 210.1, 301.4, 209.7, 276.4, 306.5, 378.5, 90]],
  "e-c": [[209.9, 209.7, 300.6, 209.1, 276, 306.1, 366.6], [209.2, 209.9, 301.4, 208.9, 268.6, 300.6, 365.5], [210, 208.7, 301.1, 209.5, 293.4, 320.6, 381.3], [210, 209.7, 300.7, 209.5, 269.7, 301, 366.6], [209.4, 209.4, 301.5, 208.7, 283, 309.9, 368.4], [209.8, 210.6, 300.9, 209.2, 269.7, 299.7, 366.4]],
  "k-g": [[209.6, 209.9, 300.8, 209, 278.7, 307.8, 367.2, 84.5], [209.4, 210, 300.3, 208.8, 271.4, 300.5, 360.9, 93.5], [210.1, 208.7, 301.3, 209.9, 285.3, 313.2, 374.8, 82.5], [210.1, 210.3, 300.4, 208.7, 279.5, 306.5, 364, 79.5], [209.1, 209, 301.2, 209.5, 280, 307.6, 366.7, 86], [209, 211.1, 300, 208.6, 271.3, 302.4, 369.8, 93]],
  "k-y": [[209.2, 209.5, 301.1, 209.4, 280.6, 308.6, 368.4, 85], [209.2, 209.8, 300.5, 209, 272.6, 301.6, 361.8, 93], [209.9, 208.7, 301.4, 210.2, 288.2, 315.2, 377.1, 83.5], [210.1, 210.3, 300.5, 208.9, 280.4, 307, 363.8, 80], [209.4, 209.2, 301.5, 209.8, 281.3, 308.7, 367.4, 86.5], [209.9, 211.4, 300.7, 208.7, 270.5, 302.1, 365.1, 94.5]],
  "k-c": [[209.8, 210.1, 300.7, 208.7, 277.2, 305.1, 361.8], [210.8, 209.9, 300.9, 208.9, 270.5, 300.6, 360.4], [210.2, 208.7, 301.1, 209.9, 284.4, 311.7, 368.8], [211, 210.1, 300.3, 209.4, 276.8, 303, 356.5], [208.8, 209.1, 300.7, 209.6, 276.6, 302.8, 360.8], [210.5, 211.1, 300.4, 209, 269.5, 298.7, 361.3]]
};
// Göz bebeği halkaları: sol x, y, yarıçap, sağ x, y, yarıçap.
const PUPILS = {
  "e-g": [[208.5, 210, 9, 301, 210.5, 9], [207, 210.8, 8.3, 301.8, 211, 8.3], [209, 210.8, 8.8, 301, 210.5, 8.8], [208.8, 212.3, 8.8, 300.8, 212, 8.8], [208.8, 211.3, 8.5, 301.3, 210.3, 8.5], [208.5, 211, 8.3, 301.3, 210.8, 8]],
  "e-y": [[208.5, 211.5, 8.8, 301, 211.5, 8.5], [208, 210.5, 8.5, 301.8, 211.3, 8], [209.5, 211.5, 8.8, 302, 211.3, 8.8], [208.8, 210.3, 9, 301.8, 210.3, 8.8], [207.5, 211.3, 8.8, 300, 211, 8.3], [209.5, 211, 8.3, 302.5, 210.8, 8]],
  "e-c": [[209, 209.5, 9.3, 300.8, 209.3, 9], [208, 210.8, 8.8, 300.8, 209.8, 8.5], [208.3, 211.3, 9, 300.8, 211.3, 9], [208.3, 213.3, 8.8, 300.3, 212.8, 8.8], [209, 211.5, 8.8, 300.5, 211, 8.8], [208.8, 211.3, 8.3, 301.3, 210.8, 8.3]],
  "k-g": [[209.5, 210.3, 9, 301, 210.8, 8.8], [209.5, 212, 9, 301.3, 210.5, 9], [208.3, 211, 8.5, 300, 211, 8.5], [209.8, 212.5, 8.5, 301, 210.8, 8.8], [209.3, 211, 8.8, 301.8, 210.3, 9], [209, 212, 8.8, 302, 210, 8.8]],
  "k-y": [[208.8, 210.3, 9, 301.5, 209.3, 9], [208.3, 212.3, 8.8, 300.3, 210.8, 9], [209.3, 211, 8.5, 302.5, 211, 8.5], [209.8, 210.5, 9, 300.8, 210.3, 9], [208.3, 212, 8.8, 301.5, 211.3, 8.8], [208.8, 212.3, 8.3, 301.5, 210.3, 8.5]],
  "k-c": [[209.3, 211.5, 9, 300.8, 210, 9], [208.3, 212.3, 9.3, 299.8, 211.5, 9.3], [208.8, 210.3, 8.8, 300.8, 210.5, 9], [209.3, 212.8, 8.8, 299, 211.8, 9.3], [208.5, 210.5, 9, 300.8, 210.5, 9.3], [208.3, 212, 8.8, 300, 210.5, 9]]
};
// Sakal çizimlerinin kendi ölçüleri: burun altı, ağız, çene. Yüzün çene genişliği FACES satırlarının son sayısıdır.
const BEARDS = [[276.3, 308.1, 373.2], [274.3, 307.7, 371.3], [276.4, 308.3, 372.7], [276.4, 308.2, 379.4], [277.6, 308.8, 377.2], [276.2, 308.3, 374.4]], BEARD_WIDTH = 92;
const GROUND = { none: ["#3c5a66", "#0b1c28"], vicdan: ["#b98643", "#24170f"], cesaret: ["#93393a", "#1b0e13"], temkin: ["#3b5f7c", "#07131f"], demir: ["#54302c", "#0a0c10"] };
// Kadın başlıklarının altından görünen saç, başlıkla birlikte çizilmiştir; ayrı saç konmaz.
const OWN_HAIR = new Set(PARTS.k.baslik.slice(1));
// Başlık varken erkek saçının görüneceği en yüksek nokta.
const BRIM = { fes: 176, kalpak: 178, kabalak: 178, kasket: 168, sarik: 182, fotr: 178 };
// Huyun yüze etkisi: kaş iç ucu, kaş dış ucu, ağız köşesi, göz kapağı (piksel; eksi yukarı).
const MOODS = { vicdan: [-4, 1, -4, 0], cesaret: [3, -3, -1.5, 0], temkin: [1, 2, 0, 2.5], demir: [6, -1, 3.5, 1] };

const images = new Map();
function load(name) {
  if (!images.has(name)) images.set(name, new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = `assets/portre/${name}.webp`;
  }));
  return images.get(name);
}

const board = size => { const canvas = document.createElement("canvas"); canvas.width = canvas.height = size; return canvas; };
const rgb = hex => [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16));
const mix = (from, to, share) => from.map((value, index) => value + (to[index] - value) * share);

// Gri saç katmanını seçilen renge boyar.
function dye(image, tone, size) {
  const canvas = board(size), pen = canvas.getContext("2d", { willReadFrequently: true });
  pen.drawImage(image, 0, 0, size, size);
  const data = pen.getImageData(0, 0, size, size), pixels = data.data;
  for (let index = 0; index < pixels.length; index += 4) if (pixels[index + 3]) {
    const light = pixels[index] / 110;
    for (let channel = 0; channel < 3; channel++) pixels[index + channel] = light <= 1 ? tone[channel] * light : tone[channel] + (tone[channel] * .32 + 34) * (1 - Math.exp(1.15 - light * 1.15));
  }
  pen.putImageData(data, 0, 0);
  return canvas;
}

// Başka bir portreden alınan bölüm: yumuşak kenarlı elipslerle kesilir.
function patch(image, ovals, size) {
  const canvas = board(size), pen = canvas.getContext("2d"), unit = size / SIZE, mask = board(size), brush = mask.getContext("2d");
  for (const [x, y, width, height] of ovals) {
    brush.setTransform(width * unit, 0, 0, height * unit, x * unit, y * unit);
    const edge = brush.createRadialGradient(0, 0, 0, 0, 0, 1);
    edge.addColorStop(0, "#000"); edge.addColorStop(.66, "#000"); edge.addColorStop(.84, "rgba(0,0,0,.5)"); edge.addColorStop(1, "rgba(0,0,0,0)");
    brush.fillStyle = edge; brush.fillRect(-1, -1, 2, 2);
  }
  pen.drawImage(image, 0, 0, size, size);
  pen.globalCompositeOperation = "destination-in";
  pen.drawImage(mask, 0, 0);
  return canvas;
}

// Yüzün hazır hâli: gövde portresi + seçilen kaş, göz, burun, ağız.
function compose(pen, age, face, art, size) {
  const at = name => Number(name.at(-1)) - 1, table = FACES[`${face.sex}-${age}`], own = table[at(face.yuz)], unit = size / SIZE;
  pen.drawImage(art[age][at(face.yuz)], 0, 0, size, size);
  const put = (part, spots, shift) => {
    const index = at(face[part]);
    if (index === at(face.yuz)) return;
    const other = table[index];
    pen.drawImage(patch(art[age][index], spots(other), size), 0, shift(own, other) * unit);
  };
  put("burun", spot => [[256, (EYE + spot[4]) / 2 + 9, 30, (spot[4] - EYE) / 2 + 16], [256, spot[4] - 10, 40, 24]], (a, b) => a[4] - b[4]);
  put("agiz", spot => [[256, spot[5] + 1, 58, 24]], (a, b) => a[5] - b[5]);
  put("goz", spot => [[spot[0], spot[1] + 3, 40, 23], [spot[2], spot[3] + 3, 40, 23]], () => 0);
  put("kas", spot => [[spot[0] - 2, spot[1] - 29, 50, 19], [spot[2] + 2, spot[3] - 29, 50, 19]], () => 0);
}

// İfade ve göz rengi: küçük kaydırmalar yüzün kendi çizgilerini büker, üstüne çizgi eklenmez.
function express(canvas, pupils, spot, mood, iris, brow, size) {
  const pen = canvas.getContext("2d", { willReadFrequently: true }), unit = size / SIZE, source = pen.getImageData(0, 0, size, size), from = source.data;
  const move = MOODS[mood], [lx, ly, rx, ry, , mouth] = spot;
  // Kaşlar saç rengine yaklaşır.
  for (const [cx, cy] of [[lx - 2, ly - 29], [rx + 2, ry - 29]]) paint(cx, cy, 52, 20, (r, g, b, near) => {
    const light = (r * .3 + g * .59 + b * .11), dark = Math.min(1, Math.max(0, (138 - light) / 60)) * Math.min(1, near * 2.2) * brow[3];
    return dark ? [r, g, b].map((value, channel) => value + (Math.min(255, brow[channel] * (.55 + light / 130)) - value) * dark) : null;
  });
  // Göz: çizilmiş halkanın kendi ışığı ve gölgesi korunur, yalnız rengi değişir. Göz bebeği, parıltı ve kapak gölgesi yerinde kalır.
  if (iris) for (const [cx, cy, radius] of [pupils.slice(0, 3), pupils.slice(3)]) paint(cx, cy, radius + 1, radius + 1, (r, g, b, near, dx, dy) => {
    const light = r * .3 + g * .59 + b * .11, far = Math.hypot(dx, dy) / radius, angle = Math.atan2(dy, dx);
    const soft = (from, to, value) => { const t = Math.min(1, Math.max(0, (value - from) / (to - from))); return t * t * (3 - 2 * t); };
    // Parıltı, göz akı ve kapak derisi boyanmaz.
    const share = (1 - soft(.86, 1.06, far)) * (1 - soft(92, 128, light)) * (dy < -radius * .45 ? 1 - soft(34, 60, r - b) : 1);
    if (share <= 0) return null;
    const ring = soft(.3, .52, far) * (1 - .62 * soft(.7, .98, far)), shade = .5 + .5 * soft(-.75, .25, dy / radius);
    const fibre = 1 + .14 * Math.sin(angle * 17 + Math.sin(angle * 5) * 2) * soft(.35, .6, far);
    const warm = (1 - soft(.4, .72, far)) * iris[4], glow = (.42 + light / 95) * ring * shade * fibre;
    return [r, g, b].map((value, channel) => {
      const base = value * (1 - .45 * ring), hue = iris[channel] + ([112, 82, 46][channel] - iris[channel]) * warm;
      return value + (Math.min(235, base * .55 + hue * glow * iris[3]) - value) * share;
    });
  });
  function paint(cx, cy, w, h, change) {
    for (let y = Math.round((cy - h) * unit); y <= (cy + h) * unit; y++) for (let x = Math.round((cx - w) * unit); x <= (cx + w) * unit; x++) {
      const near = 1 - Math.hypot((x / unit - cx) / w, (y / unit - cy) / h), index = (y * size + x) * 4;
      if (near <= 0) continue;
      const next = change(from[index], from[index + 1], from[index + 2], near, x / unit - cx, y / unit - cy);
      if (next) { from[index] = next[0]; from[index + 1] = next[1]; from[index + 2] = next[2]; }
    }
  }
  if (move) {
    const target = pen.createImageData(size, size), to = target.data;
    to.set(from);
    const pulls = [[lx + 26, ly - 26, 30, 17, move[0]], [rx - 26, ry - 26, 30, 17, move[0]], [lx - 30, ly - 24, 28, 17, move[1]], [rx + 30, ry - 24, 28, 17, move[1]],
      [256 - 35, mouth, 22, 17, move[2]], [256 + 35, mouth, 22, 17, move[2]], [lx, ly - 9, 32, 8, move[3]], [rx, ry - 9, 32, 8, move[3]]].filter(item => item[4]);
    for (let y = Math.round((EYE - 60) * unit); y < (mouth + 30) * unit; y++) for (let x = Math.round(150 * unit); x < 362 * unit; x++) {
      let lift = 0;
      for (const [cx, cy, w, h, by] of pulls) { const far = ((x / unit - cx) / w) ** 2 + ((y / unit - cy) / h) ** 2; if (far < 6) lift += by * Math.exp(-far); }
      if (Math.abs(lift) < .05) continue;
      const row = Math.min(size - 2, Math.max(0, y - lift * unit)), top = Math.floor(row), part = row - top, index = (y * size + x) * 4, a = (top * size + x) * 4, b = a + size * 4;
      for (let channel = 0; channel < 4; channel++) to[index + channel] = from[a + channel] * (1 - part) + from[b + channel] * part;
    }
    pen.putImageData(target, 0, 0);
  } else pen.putImageData(source, 0, 0);
}

// Ten rengi nokta nokta uygulanır; böylece boynun yarı saydam alt ucu da aynı tonda kalır.
function tan(canvas, tone, size) {
  if (tone === "#ffffff") return;
  const pen = canvas.getContext("2d"), image = pen.getImageData(0, 0, size, size), { data } = image, [red, green, blue] = rgb(tone).map(value => value / 255);
  for (let at = 0; at < data.length; at += 4) { data[at] *= red; data[at + 1] *= green; data[at + 2] *= blue; }
  pen.putImageData(image, 0, 0);
}

// Saçın ya da başlığın dışında kalan kafa tası silinir.
function trim(canvas, mask, size) {
  if (!mask) return;
  const pen = canvas.getContext("2d"), shape = board(size), brush = shape.getContext("2d"), unit = size / SIZE;
  brush.drawImage(mask, 0, 0, size, size);
  const fade = brush.createLinearGradient(0, (EYE - 24) * unit, 0, (EYE - 4) * unit);
  fade.addColorStop(0, "rgba(0,0,0,0)"); fade.addColorStop(1, "#000");
  brush.fillStyle = fade; brush.fillRect(0, (EYE - 24) * unit, size, size);
  pen.globalCompositeOperation = "destination-in"; pen.drawImage(shape, 0, 0);
  pen.globalCompositeOperation = "source-over";
}

// age: -1 çocuk, 0 genç, 1 orta yaş, 2 yaşlı.
export async function drawFace(canvas, raw, { mood = "none", age = 0, zoom = 1 } = {}) {
  const face = cleanFace(raw), { sex } = face, child = age < 0, size = canvas.width <= 200 ? 256 : 512;
  const stages = child ? ["c"] : age === 0 ? ["g"] : age === 1 ? ["g", "y"] : ["y"], index = Number(face.yuz.at(-1));
  const used = [...new Set(["yuz", "kas", "goz", "burun", "agiz"].map(part => Number(face[part].at(-1))))];
  const art = { g: [], y: [], c: [] };
  await Promise.all(stages.flatMap(stage => used.map(async number => { art[stage][number - 1] = await load(`yuz-${sex}-${stage}-${number}`); })));
  if (stages.some(stage => used.some(number => !art[stage][number - 1]))) return;
  const hat = child ? "yok" : face.baslik, own = OWN_HAIR.has(hat), beard = child ? "yok" : face.biyik, hair = own || child || face.sac === "yok" ? "yok" : sex === "e" && hat !== "yok" ? "sac-e-5" : face.sac; // başlığın altında yalnız kısa yan saç görünür
  const pick = name => name ? load(name) : null;
  const [chest, wear, beardArt, hairArt, hairMask, knot, hatArt, hatMask, hatHair, childHair] = await Promise.all([
    !child && face.kiyafet.replace("kiyafet", "gogus"), !child && face.kiyafet, beard !== "yok" && beard, hair !== "yok" && hair, hair !== "yok" && `${hair}-m`, sex === "k" && !child && `topuz-${index}`,
    hat !== "yok" && hat, hat !== "yok" && `${hat}-m`, own && `${hat}-sac`, child && `cocuksac-${sex}-${index}`].map(pick));
  const tone = rgb(HAIRS[face.sacRenk][0]), hue = age === 2 ? rgb(GREY) : age === 1 ? mix(tone, rgb(GREY), .16) : tone, spot = FACES[`${sex}-${stages[0]}`][index - 1];
  const layer = board(size), pen = layer.getContext("2d"), head = board(size), brush = head.getContext("2d", { willReadFrequently: true });
  // Kafa
  compose(brush, stages[0], face, art, size);
  if (stages[1]) { const older = board(size); compose(older.getContext("2d"), stages[1], face, art, size); brush.globalAlpha = .42; brush.drawImage(older, 0, 0); brush.globalAlpha = 1; }
  express(head, PUPILS[`${sex}-${stages[0]}`][Number(face.goz.at(-1)) - 1], spot, mood, face.gozRenk === 1 ? null : [...rgb(IRISES[face.gozRenk]), ...EYE_LIGHT[face.gozRenk]], [...hue, age === 2 ? .35 : face.sacRenk === 0 ? .25 : .7], size);
  tan(head, SKINS[face.ten], size);
  if (knot) brush.drawImage(dye(knot, hue, size), 0, 0);
  if (childHair) brush.drawImage(dye(childHair, hue, size), 0, 0);
  trim(head, hairMask, size); trim(head, hatMask, size);
  // Gövde, kafa, kıyafet, sakal, saç, başlık
  if (["yazma", "carsaf", "ipek", "hemsire"].includes(hat)) {
    // Örtünün iç gölgesi: dar yüzlerde yanaktan arka plan görünmesin.
    pen.fillStyle = `rgb(${mix(hue, [24, 18, 16], .72).map(Math.round)})`;
    pen.beginPath(); pen.ellipse(256 * size / SIZE, 245 * size / SIZE, 102 * size / SIZE, (hat === "carsaf" ? 205 : 140) * size / SIZE, 0, 0, Math.PI * 2); pen.fill();
  }
  // Saçın ensedeki gölgesi: boyun ile saç arasında parlak bir zemin çizgisi kalmasın.
  if (sex === "k" && !child) {
    pen.save(); pen.beginPath(); pen.rect(0, 225 * size / SIZE, size, size); pen.clip();
    for (const [strands, widths] of [[knot, [.92, .84, .76, .68, .6]], [hairArt, [.95, .9, .85, .8, .75]]]) {
      if (!strands) continue;
      const nape = dye(strands, mix(hue, [10, 8, 8], .7), size);
      for (const width of widths) pen.drawImage(nape, size * (1 - width) / 2, 0, size * width, size);
    }
    pen.restore();
  }
  if (chest) { const body = board(size); body.getContext("2d").drawImage(chest, 0, 0, size, size); tan(body, SKINS[face.ten], size); pen.drawImage(body, 0, 0); }
  pen.drawImage(head, 0, 0);
  if (wear) pen.drawImage(wear, 0, 0, size, size);
  if (beardArt) {
    // Sakal iki parçada oturur: burundan ağza ve ağızdan çeneye. Böylece her çene boyuna ve genişliğine uyar.
    const [nose, mouth, chin] = BEARDS[Number(beard.at(-1)) - 1], strands = dye(beardArt, hue, size), unit = size / SIZE, full = Number(beard.at(-1)) > 3;
    const wide = full ? spot[7] / BEARD_WIDTH : 1, left = (256 - 256 * wide) * unit, cut = Math.round(mouth * unit), upper = full ? (spot[5] - spot[4]) / (mouth - nose) : 1, lower = full ? (spot[6] - spot[5]) / (chin - mouth) : 1;
    pen.drawImage(strands, 0, 0, size, cut, left, spot[5] * unit - cut * upper, size * wide, cut * upper);
    pen.drawImage(strands, 0, cut, size, size - cut, left, spot[5] * unit, size * wide, (size - cut) * lower);
  }
  if (hairArt) {
    const strands = dye(hairArt, hue, size);
    pen.save();
    if (hatArt) { pen.beginPath(); pen.rect(0, BRIM[hat] * size / SIZE, size, size); pen.clip(); }
    pen.drawImage(strands, 0, 0);
    pen.restore();
  }
  if (hatArt) pen.drawImage(hatArt, 0, 0, size, size);
  if (hatHair) pen.drawImage(dye(hatHair, hue, size), 0, 0);
  // Zemin ve kadraj: yüz karenin ortasına alınır.
  const out = canvas.getContext("2d"), scale = canvas.width / SIZE * zoom * (child ? 1.08 : 1.03), middle = canvas.width / 2;
  out.setTransform(1, 0, 0, 1, 0, 0);
  ground(out, mood, canvas.width);
  out.imageSmoothingQuality = "high";
  out.drawImage(layer, middle - 256 * scale, zoom > 1 ? middle - 232 * scale : 0, SIZE * scale, SIZE * scale);
}

function ground(pen, mood, size) {
  const [near, far] = GROUND[mood] || GROUND.none, wash = pen.createRadialGradient(size * .5, size * .42, size * .08, size * .5, size * .5, size * .74);
  wash.addColorStop(0, near); wash.addColorStop(1, far);
  pen.fillStyle = wash; pen.fillRect(0, 0, size, size);
}

// Aynı yüz bir kez çizilir, sonra bellekteki resim kullanılır.
const cache = new Map();
export function faceURL(face, look = {}, size = 320) {
  const key = JSON.stringify([face, look, size]);
  if (!cache.has(key)) {
    if (cache.size > 60) cache.clear();
    cache.set(key, (async () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      await drawFace(canvas, face, look);
      return canvas.toDataURL("image/jpeg", .92);
    })());
  }
  return cache.get(key);
}
