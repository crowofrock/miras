// Karakter ve dönem kiplerinin kısa yazım biçimi. Ana oyundaki kart yapısının aynısını üretir.
const METRIC = { m: "legitimacy", o: "army", h: "treasury", d: "diplomacy" };

function parseMetrics(text) {
  return Object.fromEntries(text.split(" ").filter(Boolean).map(part => [METRIC[part[0]], Number(part.slice(1))]));
}

// "+bayrak" gerekli, "!bayrak" olmamalı, "?bir|iki" en az biri.
export function parseWhen(text = "") {
  const when = { all: [], none: [], any: [] };
  for (const part of text.split(" ").filter(Boolean)) {
    if (part[0] === "+") when.all.push(part.slice(1));
    if (part[0] === "!") when.none.push(part.slice(1));
    if (part[0] === "?") when.any.push(...part.slice(1).split("|"));
  }
  return when;
}

// Beşinci alan isteğe bağlı tavır harfidir: s şefkat, t temkin, y yenilik, g gurur; v vicdan, c cesaret, d demir.
const MOOD = { s: "sefkat", t: "temkin", y: "yenilik", g: "gurur", v: "vicdan", c: "cesaret", d: "demir" };

const choice = ([title, consequence, metrics, flags = "", mood]) => ({
  title, short: title, consequence, metrics: parseMetrics(metrics), qualities: mood ? { [MOOD[mood]]: 1 } : {}, flags: flags.split(" ").filter(Boolean), months: 0
});

export function scene(id, date, place, speaker, role, title, text, note, left, right, when = "", art) {
  const [year, month] = date.split("-").map(Number);
  return {
    entry: { id, year, month, when: parseWhen(when) },
    card: { id, title, speaker, role, place, text, note, left: choice(left), right: choice(right), art, required: [] }
  };
}

export function outcome(id, when, title, subtitle, symbol, body, hint, limits = {}) {
  return { id, when: { ...parseWhen(when), ...limits }, title, subtitle, symbol, body, hint };
}
