// Oyun kiplerinin arayüzden bağımsız mantığı. scripts/audit-modes.mjs bu dosyayı doğrudan sınar.
import { HISTORICAL, SOLEMN, NEEDS_CONTEXT, TRACE_BOOKS, SCENARIOS, CHALLENGES, COLLAPSES, DAILY_TITLES, DUO_GOALS, QUIZ } from "./modes-data.js";
import { CHARACTERS } from "./campaigns-characters.js";
import { ERAS } from "./campaigns-eras.js";
import { MAIN_STYLE } from "./campaign-ana-tavir.js";
import { HAYAT, ORIGINS, HOMES, HABITS, DREAMS, IZLER, izArt, pickIz, heroFlags, fill } from "./campaign-hayat.js";
import { pickEnding } from "./endings.js";

export const METRIC_KEYS = ["legitimacy", "army", "treasury", "diplomacy"];
export const CAMPAIGNS = [HAYAT, ...CHARACTERS, ...ERAS];
// Oyuncuya açık karakter ve dönemler. Diğerleri menüde "Yakında" diye görünür ve açılmaz;
// bir hikâyeyi yayına almak için kimliğini bu listeye eklemek yeterlidir.
const OPEN_CAMPAIGNS = new Set(["enver", "abdulhamid"]);
export const isOpen = ({ kind, id }) => (kind !== "character" && kind !== "era") || OPEN_CAMPAIGNS.has(id);
export const OPEN_LIST = CAMPAIGNS.filter(isOpen);
export const MAIN_SAVE_KEY = "miras.web.save.v8";
export const PROFILE_KEY = "miras.profile.v1";
export const QUIZ_LENGTH = 10;
export const DUO_LENGTH = 14;
export const DAILY_LENGTH = 8;
export const DUO_SEAL_COST = 4;

const clamp = value => Math.max(0, Math.min(100, value));

/* ---------- Kip tanımları ---------- */

export const MODES = {
  main: { title: "Ana Hikâye", scale: 1, archive: true, compare: true },
  fog: { title: "Zor Mod", scale: 1.35, archive: true, compare: true, fog: true, collapse: COLLAPSES },
  challenge: { title: "Meydan Okumalar", scale: 1, archive: true, compare: true },
  scenario: { title: "Kritik Anlar", scale: 1, archive: true, compare: true },
  trace: { title: "Gerçekte Ne Oldu?", free: true, guess: true },
  daily: { title: "Günlük Kriz", scale: 2, free: true },
  quiz: { title: "Gerçek mi, Uydurma mı?", free: true, guess: true },
  character: { title: "Karakter Hikâyeleri", scale: 1, campaign: true },
  life: { title: "Kendi Hayatınız", scale: 1, campaign: true },
  era: { title: "Yeni Dönemler", scale: 1, campaign: true },
  duo: { title: "İki Kişilik", scale: 1.5, free: true, collapse: COLLAPSES }
};

export const saveKey = ({ kind, id }) => kind === "main" ? MAIN_SAVE_KEY : `miras.save.${kind}${id ? `.${id}` : ""}`;
export const modeOf = state => state?.mode && MODES[state.mode.kind] ? state.mode : { kind: "main", id: null };

// Seçilen kipin zaman çizelgesini, gösterge adlarını ve kurallarını tek nesnede toplar.
export function buildRun(mode, library, state = {}) {
  const base = MODES[mode.kind];
  const run = { ...base, kind: mode.kind, id: mode.id ?? null, key: saveKey(mode), name: base.title,
    timeline: library.timeline, cardOf: id => library.cards.get(id), labels: null, intro: [], terminal: Boolean(base.archive) };
  const deck = ids => ids.map(id => library.timeline.find(entry => entry.id === id)).filter(Boolean);
  if (base.campaign) {
    const campaign = CAMPAIGNS.find(item => item.id === mode.id);
    const cards = new Map(campaign.scenes.map(item => [item.card.id, item.card]));
    Object.assign(run, { campaign, name: campaign.title, labels: campaign.labels, timeline: campaign.scenes.map(item => item.entry),
      cardOf: id => cards.get(id), guide: campaign.guide,
      intro: [...campaign.intro, { date: campaign.years, title: "Dört denge", text: campaign.goal, metrics: true, art: campaign.art }] });
    run.collapse = Object.fromEntries(METRIC_KEYS.map(key => [key, {
      id: `fall_${key}`, title: mode.kind === "life" ? "Hikâyeniz Erken Bitti" : "Yolunuz Yarıda Kaldı", symbol: "∅", subtitle: `${campaign.labels[key]} tükendi`, body: campaign.falls[key]
    }]));
  }
  if (mode.kind === "life") {
    // Metinler oyuncunun adına, geçmişine ve o ana kadarki kararlarına göre dolar.
    const hero = cleanHero(state.hero), text = value => fill(value, hero, state.flags || heroFlags(hero)), card = run.cardOf;
    const side = choice => { const title = text(choice.title); return { ...choice, title, short: title, consequence: text(choice.consequence) }; };
    run.hero = hero;
    run.cardOf = id => { const raw = card(id); return raw && { ...raw, art: /^iz_\w+_1$/.test(id) ? izArt(hero, [id.slice(0, -2)]) : raw.art, title: text(raw.title), place: text(raw.place), speaker: text(raw.speaker), role: text(raw.role), text: text(raw.text), note: text(raw.note), left: side(raw.left), right: side(raw.right) }; };
    run.intro = run.intro.map(item => ({ ...item, title: text(item.title), text: text(item.text), art: item.art === "dogum" ? ORIGINS[hero.origin].art : item.art === "iz" ? izArt(hero, state.flags || heroFlags(hero)) : item.art }));
    run.textOf = text;
  }
  run.style = run.campaign ? run.campaign.moods ? run.campaign : null : run.terminal ? MAIN_STYLE : null;
  if (mode.kind === "scenario") {
    const scenario = SCENARIOS.find(item => item.id === mode.id);
    Object.assign(run, { scenario, name: scenario.title, intro: scenario.intro });
  }
  if (mode.kind === "challenge") {
    const challenge = CHALLENGES.find(item => item.id === mode.id);
    Object.assign(run, { challenge, name: challenge.title });
  }
  if (mode.kind === "trace") {
    run.book = TRACE_BOOKS.find(item => item.id === mode.id);
    run.name = `${run.title} · ${run.book.title}`;
    run.timeline = traceDeck(run.book, library);
    const cards = library.cards.size ? traceCards(run.book, library) : new Map();
    run.cardOf = id => cards.get(id);
  }
  if (mode.kind === "daily" || mode.kind === "duo") run.timeline = deck(state.deck || []);
  if (mode.kind === "quiz") {
    const items = new Map(QUIZ.map(item => [item.id, item]));
    run.timeline = (state.deck || []).filter(id => items.has(id)).map(id => ({ id, year: 0, month: 1, when: {} }));
    run.cardOf = id => quizCard(items.get(id));
  }
  return run;
}

function quizCard(item) {
  const side = title => ({ title, short: title, consequence: "", metrics: {}, qualities: {}, flags: [], months: 0 });
  return { id: item.id, title: item.title, speaker: "Bir haber", role: "Gerçek mi, uydurma mı?", year: item.year, place: item.place, text: item.text, note: item.note,
    answer: item.answer ? "right" : "left", art: item.art, required: [], left: side("Bu uydurma"), right: side("Bu gerçek") };
}

// Kaynak kartlarda gerçek yol çoğunlukla sağdadır. Tahmin ele verilmesin diye her defterde
// kartların yarısının doğru cevabı sola, yarısınınki sağa, sabit bir karışımla yerleştirilir.
export function traceCards(book, library) {
  const deck = traceDeck(book, library), scored = deck.filter(entry => !SOLEMN[entry.id]);
  const sides = shuffle(scored.map((_, index) => index % 2 ? "left" : "right"), random(1908 + Number(book.id)));
  return new Map(deck.map(({ id }) => {
    const card = library.cards.get(id), truth = realSide(id), wanted = SOLEMN[id] ? truth : sides.pop();
    return [id, truth === wanted ? { ...card, answer: truth } : { ...card, left: card.right, right: card.left, flipped: true, answer: wanted }];
  }));
}

/* ---------- Kurallar ---------- */

export function branchMatches(when, state) {
  const has = flag => state.flags.includes(flag);
  return (when.all || []).every(has) && !(when.none || []).some(has) && (!(when.any || []).length || when.any.some(has))
    && Object.entries(when.minMetrics || {}).every(([key, value]) => (state.metrics[key] || 0) >= value)
    && Object.entries(when.maxMetrics || {}).every(([key, value]) => (state.metrics[key] || 0) <= value);
}

export function nextIndex(run, state) {
  for (let index = state.cursor; index < run.timeline.length; index++) {
    const entry = run.timeline[index], card = run.cardOf(entry.id);
    if (!card) continue;
    if (run.free || (branchMatches(entry.when, state) && card.required.every(flag => state.flags.includes(flag)))) return index;
  }
  return -1;
}

export function effects(run, choice) {
  if (run.guess) return {};
  return Object.fromEntries(Object.entries(choice.metrics).map(([key, value]) => [key, Math.round(value * run.scale)]));
}

export function applyChoice(run, state, choice) {
  for (const [key, delta] of Object.entries(effects(run, choice))) state.metrics[key] = clamp(state.metrics[key] + delta);
  if (!run.free) for (const [key, delta] of Object.entries(choice.qualities)) state.qualities[key] = Math.max(-30, Math.min(30, (state.qualities[key] || 0) + delta));
  if (!run.free) state.flags = [...new Set([...state.flags, ...choice.flags])];
  trackExtremes(state);
}

export function trackExtremes(state) {
  state.low ||= { ...state.metrics };
  state.high ||= { ...state.metrics };
  for (const key of METRIC_KEYS) {
    state.low[key] = Math.min(state.low[key], state.metrics[key]);
    state.high[key] = Math.max(state.high[key], state.metrics[key]);
  }
}

export function collapseOf(run, state) {
  if (!run.collapse) return null;
  const key = METRIC_KEYS.find(item => state.metrics[item] <= 0);
  return key ? run.collapse[key] : null;
}

export function campaignEnding(campaign, state) {
  return campaign.endings.find(item => branchMatches(item.when, state));
}

export function endingOf(run, state) {
  return run.campaign ? campaignEnding(run.campaign, state) : pickEnding(state);
}

/* ---------- Oyuncunun yarattığı kişi ---------- */

export const NAME_LIMIT = 14;
export const cleanName = value => String(value || "").replace(/[^\p{L}\p{M}' -]/gu, "").replace(/\s+/g, " ").trim().slice(0, NAME_LIMIT).trim();

export function cleanHero(hero) {
  const sex = hero?.sex === "k" ? "k" : "e", faith = hero?.faith === "h" ? "h" : "m", one = (list, value, fallback) => Object.hasOwn(list, value) ? value : fallback;
  let dream = one(DREAMS, hero?.dream, "gazeteci");
  if (DREAMS[dream].only && !DREAMS[dream].only({ sex, faith })) dream = "gazeteci";
  return { sex, faith, name: cleanName(hero?.name) || (faith === "h" ? sex === "k" ? "Maria" : "Yorgo" : sex === "k" ? "Zeynep" : "Kemal"), origin: one(ORIGINS, hero?.origin, "istanbul"), home: one(HOMES, hero?.home, "esnaf"), habit: one(HABITS, hero?.habit, "vicdan"), dream, iz: one(IZLER, hero?.iz, null), face: hero?.face || null };
}

export function beginLife(state, hero) {
  state.hero = cleanHero(hero);
  state.hero.iz ||= pickIz(state.hero);
  state.flags = heroFlags(state.hero);
  const { start } = ORIGINS[state.hero.origin], { add } = HOMES[state.hero.home];
  state.metrics = Object.fromEntries(METRIC_KEYS.map(key => [key, start[key] + (add[key] || 0)]));
  state.passed = [];
}

// Arka planda akan tarih: sıradaki sahneden önce olup bitenler, her biri bir kez gösterilir.
export function passageOf(run, state) {
  const at = state.year * 12 + state.month, due = (run.campaign?.passages || []).filter(item => item.at[0] * 12 + item.at[1] <= at && !state.passed?.includes(item.id));
  return due[0] || null;
}

/* ---------- Tavır, yankı ve kararlara göre final (yalnız "style" tanımlı hikâyeler) ---------- */

const picked = (state, key) => { const [id, side] = key.split("."); return state.history.some(item => item.id === id && item.side === side); };
// Ana Hikâye'de her kartın huyu ayrı bir tablodadır; diğer hikâyelerde kartın kendisinde yazar.
const moodAt = (style, id, side) => style.moodAt ? style.moodAt(id, side)
  : Object.keys(style.scenes.find(item => item.card.id === id)?.card[side].qualities || {}).find(key => style.moods[key]);

// Her huyu besleyen karar sayısı. Oyuncunun seçmediği (gerçek tarihten yürütülen) kararlar sayılmaz.
export function moodCounts(style, state) {
  const counts = Object.fromEntries(Object.keys(style.moods).map(key => [key, state.hero?.habit === key ? 4 : 0]));
  for (const item of state.history) { const key = !item.auto && item.side && moodAt(style, item.id, item.side); if (key) counts[key] += 1; }
  return counts;
}

// Baskın tavır. Eşitlikte en son beslenen kazanır; hiç karar verilmediyse null döner.
export function moodOf(style, state) {
  if (!style?.moods) return null;
  const counts = moodCounts(style, state), top = Math.max(...Object.values(counts));
  if (top <= 0) return null;
  for (let index = state.history.length - 1; index >= 0; index--) {
    const { id, side, auto } = state.history[index], key = !auto && side && moodAt(style, id, side);
    if (key && counts[key] === top) return key;
  }
  return Object.keys(counts).find(key => counts[key] === top);
}

export const feeds = (style, item, mood) => !item.auto && moodAt(style, item.id, item.side) === mood;
export const faceOf = (style, state, mood = moodOf(style, state)) => `tavir/${mood || "sefkat"}-${style.faceYears.filter(year => state.year > year).length}`;

export function echoOf(style, state, id) {
  const mood = moodOf(style, state);
  return (style?.echoes?.[id] || []).find(([key]) => key[0] === "@" ? key.slice(1) === mood : picked(state, key))?.[1] || "";
}

export function finaleOf(style, state, id) {
  if (!style?.moods) return null;
  const mood = moodOf(style, state), counts = moodCounts(style, state), sum = light => Object.entries(style.moods).reduce((total, [key, item]) => total + (item.light === light ? counts[key] : 0), 0);
  const bright = sum(true) === sum(false) ? style.moods[mood]?.light !== false : sum(true) > sum(false);
  const say = value => style.avatar ? fill(value, cleanHero(state.hero), state.flags) : value;
  const closing = style.closings[id], file = style.images?.[id] || id;
  return { mood, bright, face: style.avatar || style.faceless ? null : faceOf(style, state, mood), closing: closing?.[bright ? 0 : 1] || "", image: closing ? `final/${file}-${bright ? "isik" : "golge"}` : null,
    legacy: legacyOf(style, state, say) };
}

// "Ardınızda kalanlar": yalnız oyuncunun kendi verdiği kararların resmi ve cümlesi.
export function legacyOf(style, state, say = value => value) {
  return (style.legacy || []).flatMap(([name, scene, left, right]) => ["left", "right"].filter(side => state.history.some(item => item.id === scene && item.side === side && !item.auto)).map(side => (
    { image: Array.isArray(name) ? name[side === "left" ? 0 : 1] : `miras/${name}-${side}`, text: say(side === "left" ? left : right) })));
}

/* ---------- Tarihçi karşılaştırması ---------- */

export function compareHistory(history) {
  const scored = history.filter(item => !item.auto && item.side && HISTORICAL[item.id]);
  const hit = scored.filter(item => item.side === HISTORICAL[item.id]).length;
  return { total: scored.length, hit, first: scored.find(item => item.side !== HISTORICAL[item.id]) || null };
}

export function traceDeck(book, library) {
  const at = ([year, month]) => year * 12 + month;
  return library.timeline.filter(entry => (HISTORICAL[entry.id] || SOLEMN[entry.id])
    && at([entry.year, entry.month]) >= at(book.from) && at([entry.year, entry.month]) <= at(book.to));
}
export const isSolemn = id => Boolean(SOLEMN[id]);
export const realSide = id => HISTORICAL[id] || SOLEMN[id];

/* ---------- Başlangıç senaryoları ---------- */

// Başlangıç tarihine kadar gerçek tarihin yolunu yürür; seçilen kararlar günlüğe "auto" olarak yazılır.
export function walkHistory(scenario, library, state, describe) {
  const run = { free: false, scale: 1 };
  for (const [index, entry] of library.timeline.entries()) {
    if (entry.id === scenario.from) { state.cursor = index; break; }
    const card = library.cards.get(entry.id), side = realSide(entry.id);
    if (!side || !branchMatches(entry.when, state) || !card.required.every(flag => state.flags.includes(flag))) continue;
    applyChoice(run, state, card[side]);
    state.seen.push(card.id);
    state.history.push({ ...describe(entry, card, side), auto: true });
  }
  state.metrics = { ...scenario.metrics };
  state.low = { ...scenario.metrics };
  state.high = { ...scenario.metrics };
  state.lastOutcome = null;
}

/* ---------- Rastgele desteler ---------- */

export function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items, rng) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  return list;
}

export function freePool(library) {
  return library.timeline.filter(entry => HISTORICAL[entry.id] && !NEEDS_CONTEXT.has(entry.id)).map(entry => entry.id);
}
const inOrder = (ids, library) => library.timeline.filter(entry => ids.includes(entry.id)).map(entry => entry.id);

export function dayNumber(date = new Date()) {
  return Math.max(1, Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(2026, 11, 1)) / 86400000) + 1);
}
export const grade = value => value >= 35 && value <= 65 ? 2 : value >= 20 && value <= 80 ? 1 : 0;

// Günün destesi yalnız takvimden türetilir; herkes aynı krizi alır, internet gerekmez.
export function dailyPuzzle(day, library) {
  const pool = freePool(library);
  for (let salt = 0; ; salt++) {
    const rng = random(day * 7919 + salt * 104729);
    const deck = inOrder(shuffle(pool, rng).slice(0, DAILY_LENGTH), library);
    const metrics = Object.fromEntries(METRIC_KEYS.map(key => [key, 35 + Math.floor(rng() * 31)]));
    if (dailyBest(deck, metrics, library) === 4) return { deck, metrics };
  }
}

function dailyBest(deck, start, library) {
  const steps = deck.map(id => ["left", "right"].map(side => effects(MODES.daily, library.cards.get(id)[side])));
  let best = 0;
  for (let mask = 0; mask < 1 << deck.length && best < 4; mask++) {
    const metrics = { ...start };
    steps.forEach((pair, i) => { for (const [key, delta] of Object.entries(pair[mask >> i & 1])) metrics[key] = clamp(metrics[key] + delta); });
    best = Math.max(best, METRIC_KEYS.filter(key => grade(metrics[key]) === 2).length);
  }
  return best;
}

export function dailyResult(state) {
  const grades = METRIC_KEYS.map(key => grade(state.metrics[key]));
  const greens = grades.filter(value => value === 2).length;
  return { grades, greens, title: DAILY_TITLES[greens], squares: grades.map(value => ["🟥", "🟨", "🟩"][value]).join("") };
}

export function quizDeck(seen, rng = Math.random) {
  const fresh = shuffle(QUIZ.filter(item => !seen.includes(item.id)), rng);
  const rest = shuffle(QUIZ.filter(item => seen.includes(item.id)), rng);
  return shuffle([...fresh, ...rest].slice(0, QUIZ_LENGTH), rng).map(item => item.id);
}

/* ---------- İki danışman ---------- */

export function duoSetup(library, rng = Math.random) {
  const deck = inOrder(shuffle(freePool(library), rng).slice(0, DUO_LENGTH), library);
  return { deck, goals: shuffle(DUO_GOALS, rng).slice(0, 2).map(goal => goal.key) };
}

// Puan, destenin o hedefe verebileceği en iyi ve en kötü sonuca göre ölçülür; kolay hedef avantaj sağlamaz.
export function duoScore(key, history, run) {
  let low = 0, high = 0, got = 0;
  for (const item of history) {
    const card = run.cardOf(item.id);
    const [left, right] = ["left", "right"].map(side => effects(run, card[side])[key] || 0);
    low += Math.min(left, right); high += Math.max(left, right);
    got += item.side === "left" ? left : right;
  }
  return high === low ? 50 : Math.round((got - low) / (high - low) * 100);
}

/* ---------- Kalıcı profil ---------- */

export const emptyProfile = () => ({ endings: {}, campaigns: {}, badges: {}, daily: {}, trace: {}, quiz: { best: 0, rounds: 0, seen: [] }, hero: null, last: null });

export function readProfile(storage) {
  try {
    const saved = JSON.parse(storage.getItem(PROFILE_KEY)) || {}, base = emptyProfile();
    return { ...base, ...saved, quiz: { ...base.quiz, ...saved.quiz } };
  } catch { return emptyProfile(); }
}

export function record(book, id, stamp) {
  const isNew = !book[id];
  book[id] = { count: (book[id]?.count || 0) + 1, first: book[id]?.first || stamp };
  return isNew;
}

export function dailyStreak(daily, today) {
  let day = daily[today] ? today : today - 1, streak = 0;
  while (daily[day]) { streak++; day--; }
  return streak;
}
