import { INTRO, EXTRA, TIMELINE, ECHOES } from "./story-data.js?v=27";
import { plainCard, glossaryFor } from "./sade-metin.js";
import { VISIBLE_ENDINGS, endingArt } from "./endings.js";
import { HISTORICAL, DUO_GOALS, FOG_WORDS, TRACE_RANKS } from "./modes-data.js";
import {
  METRIC_KEYS, OPEN_LIST, PROFILE_KEY, isOpen, DUO_SEAL_COST, buildRun, saveKey, modeOf, nextIndex, effects, applyChoice, trackExtremes,
  collapseOf, endingOf, moodOf, moodCounts, passageOf, feeds, faceOf, echoOf, finaleOf, legacyOf, beginLife, compareHistory, walkHistory, isSolemn, dayNumber, dailyPuzzle, dailyResult, dailyStreak,
  quizDeck, duoSetup, duoScore, readProfile, record
} from "./modes.js";
import { createMenus } from "./modes-ui.js";
import { createCreator } from "./yarat.js";
import { ORIGINS, IZ_FLAGS, pickIz, surnameOf, lineOf } from "./campaign-hayat.js";
import { faceURL, defaultFace } from "./yuz.js";

const METRICS = {
  legitimacy: { label: "Meşruiyet", symbol: "M" },
  army: { label: "Ordu", symbol: "O" },
  treasury: { label: "Hazine", symbol: "H" },
  diplomacy: { label: "Diplomasi", symbol: "D" }
};
const QUALITY_KEYS = ["constitutionalism", "centralization", "warWeariness", "civilianProtection", "germanAlignment", "ententeAlignment", "sovereignty", "pluralism"];
const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const METRIC_GUIDE = {
  legitimacy: "Halkın ve meclisin hükûmete güveni.",
  army: "Askerin gücü ve düzeni.",
  treasury: "Devletin parası.",
  diplomacy: "Diğer devletlerle ilişkiler."
};
const BIRTH_YEAR = 1893; // Kendi Hayatınız
const NativeBridge = {
  available: Boolean(window.__MIRAS_NATIVE__ || window.webkit?.messageHandlers?.native || window.MirasAndroid),
  post(action, payload = {}) {
    try {
      if (window.webkit?.messageHandlers?.native) window.webkit.messageHandlers.native.postMessage({ action, ...payload });
      else if (window.MirasAndroid) window.MirasAndroid.postMessage(JSON.stringify({ action, ...payload }));
    } catch { /* Web sürümünde yerel köprü bulunmaz. */ }
  }
};
const PORTRAITS = {
  "Mahmud Şevket Paşa": ["mahmud-sevket-art.jpg", "Mahmud Şevket Paşa arşiv fotoğrafından uyarlanan oyun portresi"],
  "Ahmed Rıza Bey": ["ahmed-riza-art.jpg", "Ahmed Rıza arşiv fotoğrafından uyarlanan oyun portresi"],
  "Prens Sabahaddin": ["sabahaddin-art.jpg", "Prens Sabahaddin arşiv fotoğrafından uyarlanan oyun portresi"],
  "Ziya Gökalp": ["ziya-gokalp-art.jpg", "Ziya Gökalp arşiv fotoğrafından uyarlanan oyun portresi"],
  "Enver Bey": ["enver-art.jpg", "Enver Bey arşiv fotoğrafından uyarlanan oyun portresi"],
  "Enver Paşa": ["enver-art.jpg", "Enver Paşa arşiv fotoğrafından uyarlanan oyun portresi"],
  "Mustafa Kemal Bey": ["mustafa-kemal-art.jpg", "Mustafa Kemal arşiv fotoğrafından uyarlanan oyun portresi"],
  "Mustafa Kemal Paşa": ["mustafa-kemal-art.jpg", "Mustafa Kemal arşiv fotoğrafından uyarlanan oyun portresi"],
  "Talat Bey": ["talat-art.jpg", "Talat Bey arşiv fotoğrafından uyarlanan oyun portresi"],
  "Kazım Karabekir Paşa": ["karabekir-art.jpg", "Kâzım Karabekir arşiv fotoğrafından uyarlanan oyun portresi"],
  "Kâzım Karabekir Paşa": ["karabekir-art.jpg", "Kâzım Karabekir arşiv fotoğrafından uyarlanan oyun portresi"],
  "İsmet Bey": ["ismet-art.jpg", "İsmet Bey arşiv fotoğrafından uyarlanan oyun portresi"],
  "İsmet İnönü": ["ismet-art.jpg", "İsmet İnönü arşiv fotoğrafından uyarlanan oyun portresi"],
  "Talat Paşa": ["talat-art.jpg", "Talat Paşa arşiv fotoğrafından uyarlanan oyun portresi"],
  "İsmet Paşa": ["ismet-art.jpg", "İsmet Paşa arşiv fotoğrafından uyarlanan oyun portresi"],
  "Mehmed Cavid Bey": ["cavid-bey-art.jpg", "Mehmed Cavid Bey arşiv fotoğrafından uyarlanan oyun portresi"],
  "Cavid Bey": ["cavid-bey-art.jpg", "Mehmed Cavid Bey arşiv fotoğrafından uyarlanan oyun portresi"],
  "Nazım Paşa": ["nazim-pasa-art.jpg", "Nazım Paşa arşiv fotoğrafından uyarlanan oyun portresi"],
  "Cemal Bey": ["cemal-pasa-art.jpg", "Cemal Paşa arşiv fotoğrafından uyarlanan oyun portresi"],
  "Cemal Paşa": ["cemal-pasa-art.jpg", "Cemal Paşa arşiv fotoğrafından uyarlanan oyun portresi"],
  "Said Halim Paşa": ["said-halim-pasa-art.jpg", "Said Halim Paşa arşiv fotoğrafından uyarlanan oyun portresi"]
};
const EVENT_ART = {
  "march_31": ["event-march31-art.jpg", "31 Mart Vakası ve Hareket Ordusu’nun İstanbul’a girişi, temsilî çizim"],
  "babiali": ["event-babiali-art.jpg", "Bâbıâli Baskını günü, temsilî çizim"]
};
const ENDING_PIVOT_IDS = new Set([
  "hurriyet", "march_31", "abdulhamid_offer", "babiali", "shevket_assassination", "shevket_party",
  "alliance_1914", "black_sea", "entente_balkan_front", "sarıkamis", "sarıkamis_execution", "dardanelles",
  "tehcir", "three_pashas_council", "german_collapse", "mudros", "shevket_armistice", "entente_victory",
  "samsun", "ali_galip_plot", "sivas_aftershock", "sivas_mandate", "harbord_mandate", "tbmm",
  "long_war_1920", "long_war_settlement", "enver_ankara_showdown", "sakarya", "great_offensive",
  "alternative_offensive", "enver_offensive", "mudanya", "enver_armistice", "lausanne", "alternative_peace",
  "enver_peace", "mandate_end", "sultanate", "republic_1923", "alternative_regime", "enver_regime",
  "war_reversal_council", "limited_victory_peace", "caucasus_victory_design", "mesopotamia_victory_design",
  "levant_victory_design", "victory_order_congress",
  "kemal_role_choice", "kemal_shevket_government", "kemal_edirne_policy", "kemal_thrace_settlement",
  "kemal_edirne_conference_result", "kemal_party_identity", "kemal_liman_policy", "kemal_budget_1914",
  "kemal_intelligence_charter", "kemal_alignment_1914", "kemal_neutral_congress", "kemal_entente_constitution",
  "kemal_neutral_settlement", "kemal_republic_question", "greece_central_war_choice", "greece_neutral_choice",
  "british_greek_plan", "paris_izmir_decision", "izmir_international_zone", "no_greek_war_settlement",
  "greek_ankara_plan", "allied_final_strategy", "athens_collapse"
]);
const FOUNDATIONAL_PIVOT_IDS = new Set([
  "kemal_cup_challenge", "kemal_role_choice", "abdulhamid_offer", "black_sea",
  "samsun", "mustafa_assassination", "enver_ankara_showdown", "shevket_party"
]);
const PATH_FLAGS = new Set([
  "abdulhamid_restored", "no_coup", "cup_coup", "shevket_party", "world_war", "war_avoided",
  "entente_osmanli", "neutrality", "armed_armistice", "shevket_long_war", "american_mandate_accepted",
  "mustafa_kemal_dead", "amasya", "inspector_loyal", "enver_seizes_command", "great_offensive",
  "mudanya_signed", "lausanne_signed", "republic_declared", "long_war_compromise", "long_war_total",
  "long_war_republic", "long_war_monarchy", "shevket_parliamentary_state", "shevket_presidential_state",
  "victory_limited_doctrine", "victory_expansion_doctrine", "caucasus_annexation", "caucasus_commonwealth",
  "mesopotamia_annexation", "iraq_associated_kingdom", "levant_annexation", "levant_commonwealth",
  "kemal_civil_party_leader", "fethi_civil_cup", "kemal_new_party", "kemal_reformed_cup",
  "kemal_armed_neutrality", "kemal_entente_alignment", "kemal_republic_program", "kemal_monarchy_transition",
  "greece_stays_neutral", "greece_entente_path", "greek_landing_limited", "greek_landing_full",
  "early_republic_no_greek_war", "osmanli_federation_no_greek_war"
]);
const TERMINAL_FLAGS = new Set(["long_war_total", "long_war_republic", "long_war_monarchy", "limited_victory_end", "limited_military_victory_end", "victory_commonwealth_end", "victory_empire_end", "kemal_entente_republic_end", "kemal_entente_federation_end", "kemal_neutral_republic_end", "kemal_neutral_federation_end", "early_republic_no_greek_war", "osmanli_federation_no_greek_war"]);
const QUALITY_LABELS = {
  constitutionalism: ["anayasal denetim güçlendi", "anayasal denetim zayıfladı"],
  centralization: ["kararlar merkezde toplandı", "yerel ve çoğul merkezler güç kazandı"],
  warWeariness: ["savaş yorgunluğu toplumu ağır biçimde aşındırdı", "savaş yükü görece hafifledi"],
  civilianProtection: ["sivil koruma devlet siyasetinin parçası oldu", "siviller devlet kararlarının bedelini ağır ödedi"],
  germanAlignment: ["Berlin hattı dış siyasete yön verdi", "Berlin nüfuzu sınırlı kaldı"],
  ententeAlignment: ["İtilaf başkentleriyle yakınlık belirleyici oldu", "İtilaf nüfuzu sınırlandı"],
  sovereignty: ["egemenlik iddiası güçlendi", "dış denetim egemenliği daralttı"],
  pluralism: ["siyasî çoğulculuk alan kazandı", "muhalefet ve çoğul temsil daraldı"]
};

const el = Object.fromEntries([...document.querySelectorAll("[id]")].map(node => [node.id, node]));
let cards = [];
const library = { timeline: TIMELINE, cards: new Map() };
const profile = readProfile(localStorage);
let state = freshState();
let run = openRun(state.mode);
let endingShare = null;
let currentCard = null;
let currentEntryIndex = -1;
let dragging = false;
let dragMoved = false;
let activePointerId = null;
let dragStart = 0;
let dragX = 0;
let committing = false;
let toastTimer = null;

function freshState(mode = { kind: "main", id: null }) {
  return {
    mode,
    year: 1908, month: 7, turn: 0, cursor: 0, introIndex: 0, phase: "prologue", lastOutcome: null,
    metrics: Object.fromEntries(Object.keys(METRICS).map(key => [key, 52])),
    qualities: Object.fromEntries(QUALITY_KEYS.map(key => [key, 0])),
    flags: [], seen: [], history: []
  };
}

function openRun(mode) {
  const next = buildRun(mode, library, state);
  if (["main", "fog", "challenge"].includes(mode.kind)) next.intro = mode.kind === "main" ? INTRO : [];
  return next;
}
function labelOf(key) { return run.labels?.[key] || METRICS[key].label; }

const SCREENS = ["intro", "prologue", "game", "ending", "modes", "brief", "archive", "creator"];
function showScreen(name) {
  SCREENS.forEach(id => { el[id].hidden = id !== name; });
  el[name].scrollTop = 0;
  clearTimeout(toastTimer);
  el.toast.hidden = true;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function save() { localStorage.setItem(run.key, JSON.stringify(state)); }
function saveProfile() { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); }
function readSave(mode) {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey(mode)));
    if (!saved || (mode.kind === "daily" && saved.day !== dayNumber()) || (mode.kind === "life" && !ORIGINS[saved.hero?.origin])) return null;
    return saved;
  } catch { return null; }
}
function hasSave(mode = { kind: "main", id: null }) { return Boolean(readSave(mode)); }

function updateIntro() {
  const saved = readSave({ kind: "main", id: null });
  const file = (thumb, tag, title, text, action) => `${thumb}<span class="home-file-copy"><small>${tag}</small><strong>${title}</strong><span>${text}</span></span><b>${action}</b>`;
  el["continue-btn"].hidden = !saved;
  el["start-btn"].classList.toggle("quiet", Boolean(saved));
  if (saved) {
    const card = savedCard(saved);
    el["continue-btn"].innerHTML = file(menus.thumb(card?.art || 0, PORTRAITS[card?.speaker]?.[0]),
      card ? `${MONTHS[card.month - 1]} ${card.year} · Karar ${saved.turn + 1}` : "Hikâyenin başı",
      escapeHTML(card?.title || "Hikâyeniz yeni başlıyor"), card ? `${escapeHTML(card.speaker)} cevabınızı bekliyor.` : "Kaldığınız yerden sürdürün.", "Kaldığınız yerden devam et");
    el["start-btn"].textContent = "Baştan başla";
  } else {
    el["start-btn"].innerHTML = file(menus.thumb(7), "1908’den 1925’e", "Ana Hikâye", "Osmanlı’nın son yıllarında ülkeyi siz yönetin. Her kararınız tarihi değiştirir.", "Oynamaya başla");
  }
  menus.paintHome();
}

// Kaydın kaldığı kart; menüdeki dosyada gösterilir, kaydı değiştirmez.
function savedCard(saved) {
  if (saved.phase === "prologue") return null;
  try {
    const main = buildRun({ kind: "main", id: null }, library, saved);
    const entry = main.timeline[nextIndex(main, saved)];
    const card = entry && main.cardOf(entry.id);
    return card ? { ...card, year: entry.year, month: entry.month, art: sceneOf(card, entry.year) } : null;
  } catch { return null; }
}

function openHome() {
  el["home-enter"].hidden = true;
  el["home-menu"].inert = false;
  el.intro.dataset.stage = "menu";
}
function showHome() { updateIntro(); openHome(); showScreen("intro"); el["home-scroll"].scrollTop = 0; el.intro.style.setProperty("--read", 0); }

// Yeni hikâye eski kaydın üstüne yazılır; önce sorulur.
function askNewStory() {
  if (!hasSave()) { startNew(); return; }
  showModal(`<p class="eyebrow">Ana Hikâye</p><h2>Baştan başlamak istiyor musunuz?</h2><p>Şu anki oyununuz silinir. Açtığınız finaller silinmez.</p><div class="modal-actions"><button class="button secondary" data-new="no">Vazgeç</button><button class="button primary" data-new="yes">Baştan başla</button></div>`);
}

function unlockControls() {
  committing = false;
  dragging = false;
  el["left-btn"].disabled = false;
  el["right-btn"].disabled = false;
}

function startNew() { startMode({ kind: "main", id: null }); }

// Yeni bir hayat her zaman karakter yaratma ekranından başlar.
function startMode(mode, hero = null) {
  if (!isOpen(mode)) { showHome(); return; }
  if (mode.kind === "life" && !hero) { creator.open(); return; }
  state = freshState(mode);
  if (hero) {
    // Yaşanan kişisel hikâye, ötekiler bitmeden yinelenmez. Eski sürümde herkes saatle başladığı için o en sona kalır.
    const seen = profile.izler || ["saat"];
    beginLife(state, { ...hero, iz: pickIz(hero, seen) });
    profile.izler = [state.hero.iz, ...seen.filter(id => id !== state.hero.iz)];
    saveProfile();
  }
  if (mode.kind === "daily") {
    state.day = dayNumber();
    Object.assign(state, dailyPuzzle(state.day, library));
  }
  if (mode.kind === "quiz") state.deck = quizDeck(profile.quiz.seen);
  if (mode.kind === "duo") {
    const { deck, goals } = duoSetup(library);
    state.deck = deck;
    state.duo = { goals, first: null, seal: 0, unity: 0, briefed: false };
  }
  if (["trace", "quiz"].includes(mode.kind)) state.answers = [];
  run = openRun(mode);
  if (run.campaign && !hero) state.metrics = { ...run.campaign.start };
  if (run.scenario) walkHistory(run.scenario, library, state, (entry, card, side) => logEntry(card, side, entry));
  trackExtremes(state);
  unlockControls();
  if (run.intro.length) { showScreen("prologue"); renderPrologue(); save(); }
  else enterGame();
}

function continueGame() { resumeMode({ kind: "main", id: null }); }

function resumeMode(mode) {
  if (!isOpen(mode)) { showHome(); return; }
  const saved = readSave(mode);
  if (!saved) { startMode(mode); return; }
  state = { ...saved, mode: modeOf(saved) };
  // Kişisel hikâyelerden önce başlamış hayatlar dedenin saatiyle sürer.
  if (state.hero && !state.flags.some(flag => IZ_FLAGS.includes(flag))) state.flags.push("iz_saat");
  run = openRun(state.mode);
  trackExtremes(state);
  unlockControls();
  if (state.phase === "prologue") { showScreen("prologue"); renderPrologue(); }
  else enterGame();
}

function enterGame() {
  state.phase = "game";
  showScreen("game");
  selectNextCard();
  if (!currentCard) return;
  render();
  save();
  showPassage();
  if (run.kind === "duo" && !state.duo.briefed) briefAdvisers();
}

function renderPrologue() {
  const item = run.intro[state.introIndex];
  el["prologue-count"].textContent = `${String(state.introIndex + 1).padStart(2,"0")} / ${String(run.intro.length).padStart(2,"0")}`;
  el["prologue-date"].textContent = item.date;
  el["prologue-title"].textContent = item.title;
  el["prologue-text"].textContent = item.text;
  el["prologue-metrics"].hidden = !item.metrics;
  if (item.metrics) el["prologue-metrics"].innerHTML = METRIC_KEYS.map(key => `<div><dt>${labelOf(key)}</dt><dd>${(run.guide || METRIC_GUIDE)[key]}</dd></div>`).join("");
  el["prologue-card"].classList.toggle("has-metric-guide", Boolean(item.metrics));
  el["prologue-art"].style.backgroundImage = sceneImage(item.art);
  el["prologue-prev"].disabled = state.introIndex === 0;
  el["prologue-next"].textContent = state.introIndex === run.intro.length - 1 ? "Oyuna başla →" : "Devam →";
  el["prologue-progress"].style.width = `${(state.introIndex + 1) / run.intro.length * 100}%`;
}

function stepPrologue(direction) {
  if (direction > 0 && state.introIndex === run.intro.length - 1) {
    enterGame();
    return;
  }
  state.introIndex = clamp(state.introIndex + direction, 0, run.intro.length - 1);
  renderPrologue();
  save();
}

function selectNextCard() {
  const fall = collapseOf(run, state);
  const closed = run.terminal && state.flags.some(flag => TERMINAL_FLAGS.has(flag));
  const index = fall || closed ? -1 : nextIndex(run, state);
  if (index < 0) {
    currentCard = null;
    finish(fall);
    return;
  }
  const entry = run.timeline[index];
  currentCard = run.cardOf(entry.id);
  currentEntryIndex = index;
  state.year = entry.year;
  state.month = entry.month;
}

// Mağaza paketinden çıkarılan (hakları doğrulanmamış) görseller yerine dönem sahnesi gösterilir.
const artAvailability = new Map();
function isArtAvailable(file) {
  if (!artAvailability.has(file)) {
    artAvailability.set(file, "pending");
    const probe = new Image();
    probe.onload = () => { artAvailability.set(file, true); if (currentCard) renderArt(); };
    probe.onerror = () => { artAvailability.set(file, false); if (currentCard) renderArt(); };
    probe.src = `assets/${file}`;
  }
  return artAvailability.get(file) === true;
}
[...Object.values(PORTRAITS), ...Object.values(EVENT_ART)].forEach(([file]) => isArtAvailable(file));

// Sayı dönem sahnesidir; metin ise assets altındaki resmin yoludur (ör. "final/ab_real_end-isik").
const artPath = art => typeof art === "string" ? `assets/${art}.jpg` : `assets/sahne/${art}.jpg`;
const sceneImage = art => `url("${artPath(art)}")`;
function sceneOf(card, year) { return card.art ?? (year < 1914 ? 1 : year < 1919 ? 4 : 5); }

function renderArt() {
  const eventArtEntry = EVENT_ART[currentCard.id];
  const eventArt = eventArtEntry && isArtAvailable(eventArtEntry[0]) ? eventArtEntry : null;
  const portraitEntry = eventArtEntry || run.campaign?.scenesFirst ? null : PORTRAITS[currentCard.speaker];
  const portrait = portraitEntry && isArtAvailable(portraitEntry[0]) ? portraitEntry : null;
  const art = sceneOf(currentCard, state.year);
  const image = eventArt || portrait;
  el.portrait.style.backgroundImage = image ? `linear-gradient(0deg, rgba(7,21,33,.08), rgba(7,21,33,.08)), url("assets/${image[0]}")` : sceneImage(art);
  el.portrait.style.backgroundPosition = eventArt ? "center center" : portrait ? "center 25%" : "center 60%";
  el.portrait.setAttribute("aria-label", eventArt ? `${currentCard.title} için tarihî referanslardan üretilen olay çizimi` : portrait ? `${currentCard.speaker} için arşiv fotoğrafından uyarlanan oyun portresi` : `${currentCard.place} için dönem sahnesi illüstrasyonu`);
  el["portrait-credit"].textContent = eventArt ? "OLAY ÇİZİMİ" : portrait ? "PORTRE" : "SAHNE ÇİZİMİ";
  el["portrait-credit"].title = image ? image[1] : "Bu oyun için üretilmiş dönem sahnesi";
}

// Yüzü değişen karakterler: köşedeki portre baskın tavra ve yaşa göre seçilir. Ana Hikâye'de devlet yönetilir, köşede yüz bulunmaz.
function renderFace() {
  const { style } = run;
  el["face-btn"].hidden = !style || style.faceless;
  if (!style || style.faceless) return;
  const mood = moodOf(style, state), name = mood ? style.moods[mood].name : "Siz", look = `${run.key}:${mood}:${style.avatar ? style.ageOf(state) : faceOf(style, state)}`;
  const changed = el["face-img"].dataset.look !== undefined && el["face-img"].dataset.look !== look;
  el["face-img"].dataset.look = look;
  putFace(el["face-img"], mood);
  el["face-name"].textContent = name;
  el["face-btn"].setAttribute("aria-label", mood ? `Tavrınız: ${name}. Ayrıntı için tıklayın.` : "Tavrınız henüz belli değil. Ayrıntı için tıklayın.");
  el["face-btn"].classList.remove("changed");
  if (changed) { void el["face-btn"].offsetWidth; el["face-btn"].classList.add("changed"); }
}

// Oyuncunun kendi yüzü çizilerek, tarihî kişilerin yüzü hazır resimden gelir.
function putFace(image, mood, size) {
  const { style } = run;
  if (!style.avatar) { image.src = artPath(faceOf(style, state, mood)); return; }
  const look = image.dataset.look;
  faceURL(state.hero?.face || defaultFace(state.hero?.sex), { mood: mood || "none", age: style.ageOf(state), zoom: 1.3 }, size)
    .then(url => { if (image.dataset.look === look) image.src = url; }).catch(() => { image.removeAttribute("src"); });
}

function showFace() {
  const { moods } = run.style, mood = moodOf(run.style, state), counts = moodCounts(run.style, state), top = Math.max(1, ...Object.values(counts));
  const who = state.hero;
  showModal(`<p class="eyebrow">${who ? `${escapeHTML(who.name)} · ` : ""}Tavrınız</p><h2>${mood ? moods[mood].name : "Henüz belli değil"}</h2><p>Her karar bir huyunuzu besler. En güçlü huyunuz yüzünüze yansır ve finalinizi değiştirir.</p><ul class="mood-list">${Object.entries(moods).map(([key, item]) => {
    const count = counts[key];
    return `<li class="${key === mood ? "on" : ""}"><img data-mood="${key}" alt=""><div><strong>${item.name} <b>${count}</b></strong><span>${item.about}</span><i style="--w:${Math.round(count / top * 100)}%"></i></div></li>`;
  }).join("")}</ul>`);
  for (const image of el["modal-content"].querySelectorAll("[data-mood]")) putFace(image, image.dataset.mood, 200);
}

function chapterLabel() {
  if (run.campaign) return run.campaign.chapters.find(([until]) => state.year <= until)[1];
  if (run.free) return run.name.toLocaleUpperCase("tr-TR");
  return state.year < 1911 ? "MEŞRUTİYET" : state.year < 1914 ? "BALKANLAR" : state.year < 1919 ? (state.flags.includes("world_war") ? "DÜNYA SAVAŞI" : "TARAFSIZLIK") : state.year < 1924 ? "MİLLÎ MÜCADELE" : "CUMHURİYET";
}

function turnLabel() {
  const count = `${state.turn + 1}`;
  if (run.guess) return `Soru ${count} / ${run.timeline.length}`;
  if (run.kind === "daily") return `No ${state.day} · Karar ${count} / ${run.timeline.length}`;
  if (run.kind === "duo") return `Karar ${count} / ${run.timeline.length} · Son söz ${state.duo.seal + 1}. oyuncuda`;
  if (run.challenge) return `Karar ${count} · ${state.broken ? "Kural bozuldu" : run.challenge.title}`;
  if (run.fog) return `Karar ${count} · Zor Mod`;
  if (run.kind === "life") return `${state.year - BIRTH_YEAR} yaşındasınız`;
  return `Karar ${count}`;
}

function continuityLabel() {
  if (run.guess || run.kind === "daily") return "";
  if (run.kind === "duo") return `Oy sırası: ${state.duo.first ? "ikinci" : "birinci"} oyuncu`;
  if (run.campaign) {
    const echo = echoOf(run.campaign, state, currentCard.id), memory = run.textOf ? run.textOf(echo) : echo;
    if (memory || run.campaign.moods) return memory;
    return state.lastOutcome ? `Son kararınızın sonucu: ${state.lastOutcome}` : "";
  }
  const echo = (ECHOES[currentCard.id] || []).find(([flag]) => state.flags.includes(flag));
  const effect = echoOf(run.style, state, currentCard.id) || (echo ? `Eski kararınızın etkisi: ${echo[1]}` : "");
  const branch = worldStateLabel();
  return [effect, branch && `Tarihiniz: ${branch}`].filter(Boolean).join("\n");
}

function render() {
  if (!currentCard) return;
  const solemn = run.kind === "trace" && isSolemn(currentCard.id);
  el.date.textContent = run.kind === "quiz" ? currentCard.year : `${MONTHS[state.month - 1]} ${state.year}`;
  el.turn.textContent = turnLabel();
  el.chapter.textContent = chapterLabel();
  renderMeters();
  renderArt();
  renderFace();
  el.speaker.textContent = currentCard.speaker;
  el.role.textContent = currentCard.role;
  el.place.textContent = currentCard.place;
  el["card-title"].textContent = currentCard.title;
  el["card-text"].textContent = currentCard.text;
  document.querySelector(".card-copy").scrollTop = 0;
  const continuity = continuityLabel();
  el.continuity.hidden = !continuity;
  el.continuity.textContent = continuity;
  // Tahmin kiplerinde sonuç ve tarihçe cevap verilmeden gösterilmez; tanıklık kartlarında tahmin istenmez.
  el["note-btn"].hidden = Boolean(run.guess);
  el["left-btn"].hidden = solemn;
  el.choices.classList.toggle("single", solemn);
  const left = solemn ? "Ne olduğunu oku" : choiceLabel(currentCard.left), right = solemn ? "Ne olduğunu oku" : choiceLabel(currentCard.right);
  el["left-label"].textContent = left;
  el["right-label"].textContent = right;
  el["left-effects"].innerHTML = effectSummary(currentCard.left);
  el["right-effects"].innerHTML = effectSummary(currentCard.right);
  el["left-btn"].setAttribute("aria-label", run.guess ? left : `${left}. ${currentCard.left.consequence}`);
  el["right-btn"].setAttribute("aria-label", run.guess ? right : `${right}. ${currentCard.right.consequence}`);
  el["choice-preview-left"].textContent = `← ${left}`;
  el["choice-preview-right"].textContent = `${right} →`;
  el["decision-card"].setAttribute("aria-label", `${currentCard.title}. ${currentCard.speaker}, ${currentCard.role}. ${currentCard.text}`);
  resetCardPosition();
}

// Seçeneğin altındaki kısa özet: hangi denge artar (▲), hangisi azalır (▼). Zor Mod'da ve tahmin modlarında gösterilmez.
function effectSummary(choice) {
  if (run.guess || run.fog) return "";
  const changes = effects(run, choice);
  return METRIC_KEYS.filter(key => changes[key]).map(key => `<span class="${changes[key] > 0 ? "up" : "down"}">${labelOf(key)} ${changes[key] > 0 ? "▲" : "▼"}</span>`).join(" ");
}

function renderMeters(preview = null) {
  if (run.guess) { renderGuessStrip(); return; }
  const changes = preview && !run.fog ? effects(run, preview) : {};
  el.meters.classList.remove("guess");
  el.meters.innerHTML = METRIC_KEYS.map(key => {
    const label = labelOf(key), value = state.metrics[key], symbol = label[0];
    const status = value < 20 || value > 80 ? "danger" : value < 35 || value > 68 ? "warn" : "";
    if (run.fog) {
      const step = FOG_WORDS.findIndex(([limit]) => value < limit), word = FOG_WORDS[step][1];
      return `<div class="meter fog ${status}" aria-label="${label}: ${word}">
      <span class="meter-symbol" aria-hidden="true">${symbol}</span>
      <div class="meter-copy"><div class="meter-label"><span>${label}</span><b class="meter-word">${word}</b></div><div class="meter-track"><div class="meter-fill" style="width:${(step + 1) / FOG_WORDS.length * 100}%"></div></div></div>
    </div>`;
    }
    const delta = changes[key] || 0;
    const deltaLabel = delta > 0 ? `▲ +${delta}` : `▼ ${delta}`;
    return `<div class="meter ${status} ${delta ? "previewed" : ""}" aria-label="${label}: yüzde ${value}${delta ? `, ${Math.abs(delta)} puan ${delta > 0 ? "artacak" : "azalacak"}` : ""}">
      <span class="meter-symbol" aria-hidden="true">${symbol}</span>
      <div class="meter-copy"><div class="meter-label"><span>${label}</span><span class="meter-numbers"><b class="meter-current">${value}</b><b class="meter-delta ${delta > 0 ? "positive" : "negative"} ${delta ? "" : "empty"}" aria-hidden="${delta ? "false" : "true"}">${delta ? deltaLabel : "—"}</b></span></div><div class="meter-track"><div class="meter-fill" style="width:${value}%"></div></div></div>
    </div>`;
  }).join("");
}

function renderGuessStrip() {
  const hit = state.answers.filter(item => item.ok === true).length, miss = state.answers.filter(item => item.ok === false).length;
  const ticks = run.timeline.map((_, index) => {
    const answer = state.answers[index];
    return `<i class="${!answer ? index === state.answers.length ? "now" : "" : answer.ok === null ? "seen" : answer.ok ? "hit" : "miss"}"></i>`;
  }).join("");
  el.meters.classList.add("guess");
  el.meters.innerHTML = `<p><span>Doğru <b>${hit}</b></span><span>Yanlış <b>${miss}</b></span></p><div class="guess-ticks" aria-hidden="true">${ticks}</div>`;
}

const PLAYERS = ["birinci oyuncu", "ikinci oyuncu"];

function logEntry(card, side, entry) {
  const choice = card[side];
  return { id: card.id, side, year: entry.year, month: entry.month, date: `${MONTHS[entry.month - 1]} ${entry.year}`, title: card.title, choice: choiceLabel(choice), consequence: choice.consequence, flags: [...choice.flags] };
}

function choose(choice, direction) {
  if (!currentCard || committing || el.curtain.open || el.modal.open) return;
  const side = choice === currentCard.left ? "left" : "right";
  dispatchEvent(new Event("miras-karar")); // Ses ve mühür bunu dinler.
  if (run.guess) answer(side, direction);
  else if (run.kind === "duo") vote(side, direction);
  else commit(side, direction);
}

function commit(side, direction) {
  const choice = currentCard[side];
  NativeBridge.post("haptic", { style: "decision" });
  lockControls();
  applyChoice(run, state, choice);
  state.seen.push(currentCard.id);
  state.history.push(logEntry(currentCard, side, state));
  state.turn += 1;
  state.cursor = currentEntryIndex + 1;
  state.lastOutcome = choice.consequence;
  let message = choice.consequence;
  if (run.challenge && !state.broken && run.challenge.broken(state)) {
    state.broken = true;
    message = `“${run.challenge.title}” kuralı bozuldu. Oynamaya devam edebilirsiniz, ama bu oyunda başarı kazanamazsınız.`;
  }
  animateCommit(direction, () => advance(message));
}

function lockControls() {
  committing = true;
  el["left-btn"].disabled = true;
  el["right-btn"].disabled = true;
}

function advance(message) {
  selectNextCard();
  if (!currentCard) return;
  state.phase = "game";
  render(); save(); unlockControls();
  if (!showPassage(message) && message) showToast(message);
}

/* Tahmin modları: Gerçekte Ne Oldu? ve Gerçek mi, Uydurma mı? */
function answer(side, direction) {
  const card = currentCard, quiz = run.kind === "quiz", solemn = !quiz && isSolemn(card.id);
  const truth = card.answer;
  const ok = solemn ? null : side === truth;
  NativeBridge.post("haptic", { style: ok === false ? "warning" : "decision" });
  lockControls();
  resetCardPosition();
  state.answers.push({ id: card.id, ok });
  state.turn += 1;
  state.cursor = currentEntryIndex + 1;
  save();
  renderMeters();
  const eyebrow = solemn ? "Bu kartta puan yok" : ok ? "Doğru" : "Yanlış";
  const heading = quiz ? truth === "right" ? "Bu gerçek" : "Bu uydurma" : card.title;
  const real = quiz ? "" : `<p class="curtain-real"><span>Gerçekte ne oldu?</span><strong>${escapeHTML(choiceLabel(card[truth]))}</strong></p>`;
  openCurtain({ tone: solemn ? "solemn" : ok ? "hit" : "miss", eyebrow, heading, html: `${real}<p>${escapeHTML(card.note)}</p>`,
    button: state.cursor < run.timeline.length ? "Sonraki soru" : "Sonucu gör",
    done: () => animateCommit(direction, () => advance()) });
}

/* İki Kişilik: gizli hedefler, gizli oylar */
function briefAdvisers() {
  const goalCard = index => {
    const goal = DUO_GOALS.find(item => item.key === state.duo.goals[index]);
    openCurtain({ eyebrow: `Yalnız ${PLAYERS[index]} okusun`, heading: goal.title, html: `<p>${goal.text}</p><p>Hedefinizi söylemeyin. Kartları birlikte okuyup tartışın. İsterseniz blöf yapın.</p>`,
      button: "Okudum, gizle", done: () => index === 0 ? handOver(1) : finishBrief() });
  };
  const handOver = index => openCurtain({ eyebrow: "Gizli hedef", heading: `Bilgisayara ${PLAYERS[index]} geçsin`, html: "<p>Diğer oyuncu ekrana bakmasın.</p>", button: "Hedefimi göster", done: () => goalCard(index) });
  const finishBrief = () => {
    state.duo.briefed = true;
    save();
    openCurtain({ eyebrow: "Hazırsınız", heading: "İlk kartı birlikte okuyun", html: "<p>Sonra sırayla gizlice oy verin. Farklı oy verirseniz son söz hakkı olan oyuncunun kararı uygulanır. Meşruiyet 4 puan düşer ve son söz hakkı diğer oyuncuya geçer.</p>", button: "Oyuna başla" });
  };
  handOver(0);
}

function vote(side, direction) {
  const duo = state.duo;
  NativeBridge.post("haptic", { style: "decision" });
  resetCardPosition();
  renderMeters();
  if (!duo.first) {
    duo.first = side;
    save();
    openCurtain({ eyebrow: "Oyunuz alındı", heading: "Yerinizi ikinci oyuncuya bırakın", html: "<p>Birinci oyuncu ne seçtiğini söylemesin.</p>", button: "Oy vermeye hazırım", done: render });
    return;
  }
  const votes = [duo.first, side], agreed = votes[0] === votes[1], holder = duo.seal, chosen = agreed ? side : votes[holder];
  const rows = votes.map((item, index) => `<li><span>${upperFirst(PLAYERS[index])}</span><strong>${escapeHTML(choiceLabel(currentCard[item]))}</strong></li>`).join("");
  duo.first = null;
  if (agreed) duo.unity += 1;
  else {
    duo.seal = 1 - holder;
    state.metrics.legitimacy = clamp(state.metrics.legitimacy - DUO_SEAL_COST, 0, 100);
  }
  const move = chosen === side ? direction : -direction;
  openCurtain({ tone: agreed ? "hit" : "miss", eyebrow: agreed ? "Aynı oyu verdiniz" : "Farklı oy verdiniz", heading: agreed ? "Karar ortak" : `Son söz ${PLAYERS[holder]}da`,
    html: `<ul class="curtain-votes">${rows}</ul>${agreed ? "" : `<p>Uygulanacak karar: <strong>${escapeHTML(choiceLabel(currentCard[chosen]))}</strong>. Meşruiyet ${DUO_SEAL_COST} puan düştü.</p>`}`,
    button: "Kararı uygula", done: () => commit(chosen, move) });
}

// Kendi Hayatınız: tarih, kararların arasında akar. Burada seçim yoktur; yalnız olup biten ve doğulan yere etkisi okunur.
function showPassage(message = "") {
  const item = passageOf(run, state);
  if (!item) return false;
  const { hero } = run, place = ORIGINS[hero.origin].name;
  openCurtain({ tone: "history", eyebrow: `${MONTHS[item.at[1] - 1]} ${item.at[0]} · ${item.at[0] - BIRTH_YEAR} yaşındasınız`, heading: item.title,
    html: `${message ? `<p class="passage-last">${escapeHTML(message)}</p>` : ""}<div class="passage-art" style="background-image:url('${artPath(item.art)}')" aria-hidden="true"></div><p>${escapeHTML(item.text)}</p><p class="passage-place"><strong>${escapeHTML(place)}</strong>${escapeHTML(run.textOf(lineOf(item, hero)))}</p>`,
    button: "Hayatınıza dönün", done: () => { state.passed = [...(state.passed || []), item.id]; save(); showPassage(); } });
  return true;
}

let curtainDone = null;
function openCurtain({ tone = "", eyebrow, heading, html, button, done = null }) {
  clearTimeout(toastTimer);
  el.toast.hidden = true;
  el.curtain.dataset.tone = tone;
  el["curtain-content"].innerHTML = `<p class="eyebrow">${escapeHTML(eyebrow)}</p><h2>${escapeHTML(heading)}</h2>${html}`;
  el["curtain-btn"].textContent = button;
  curtainDone = done;
  if (!el.curtain.open) el.curtain.showModal();
  el.curtain.querySelector(".curtain-inner").scrollTop = 0;
}
function closeCurtain() {
  const done = curtainDone;
  curtainDone = null;
  el.curtain.close();
  done?.();
}

function worldStateLabel() {
  if (state.flags.includes("early_republic_no_greek_war")) return "Yunan savaşı olmadan Türkiye Cumhuriyeti";
  if (state.flags.includes("osmanli_federation_no_greek_war")) return "Yunan savaşı olmadan Osmanlı Federasyonu";
  if (state.flags.includes("kemal_neutral_republic_end") || state.flags.includes("kemal_entente_republic_end")) return "Mustafa Kemal’in erken cumhuriyeti";
  if (state.flags.includes("kemal_neutral_federation_end") || state.flags.includes("kemal_entente_federation_end")) return "Osmanlı Federasyonu";
  if (state.flags.includes("greece_stays_neutral")) return "Yunanistan savaşın dışında";
  if (state.flags.includes("kemal_armed_neutrality")) return "Mustafa Kemal ülkeyi savaştan uzak tutuyor";
  if (state.flags.includes("kemal_entente_alignment")) return "Mustafa Kemal, Britanya ve Fransa’nın yanında";
  if (state.flags.includes("victory_expansion_doctrine")) return "Osmanlı kazanıyor ve büyüyor";
  if (state.flags.includes("victory_limited_doctrine")) return "Osmanlı güçlüyken barış arıyor";
  if (state.flags.includes("abdulhamid_restored")) return "II. Abdülhamid tahtta kaldı";
  if (state.flags.includes("entente_osmanli")) return "Osmanlı, Britanya ve Fransa’nın yanında savaşıyor";
  if (state.flags.includes("american_mandate_accepted")) return "Amerikan yönetimi altında";
  if (state.flags.includes("ismet_successor")) return "Ordunun başında İsmet ve Fevzi Paşalar var";
  if (state.flags.includes("enver_seizes_command")) return "Ankara’da Enver yönetimi";
  if (state.flags.includes("kemal_cup_leader")) return "Partinin başında Mustafa Kemal var";
  if (state.flags.includes("shevket_parliamentary_state") || state.flags.includes("shevket_presidential_state")) return "Mahmud Şevket Paşa’nın devleti";
  if (state.flags.includes("shevket_party")) return "Mahmud Şevket Paşa’nın partisi iktidarda";
  if (state.flags.includes("armed_armistice") || state.flags.includes("shevket_long_war")) return "Dünya Savaşı hiç bitmedi";
  if (state.flags.includes("egypt_nonbelligerence")) return "Britanya’yla Mısır anlaşması";
  if (state.flags.includes("mustafa_kemal_dead") && state.flags.includes("enver_returns_alt")) return "Enver ve Karabekir yarışıyor";
  if (state.flags.includes("mustafa_kemal_dead")) return "Mustafa Kemal’siz Anadolu";
  if (state.flags.includes("republic_declared")) return "Türkiye Cumhuriyeti";
  if (state.flags.includes("amasya") && state.flags.includes("italy_neutral")) return "Ankara Meclisi yönetiyor, İtalya savaşa girmedi";
  if (state.flags.includes("amasya")) return "Ankara Meclisi yönetiyor";
  if (state.flags.includes("inspector_loyal")) return "Lideri olmayan direniş";
  if (state.flags.includes("world_war")) return "Osmanlı Dünya Savaşı’nda";
  if (state.flags.includes("neutral_trade")) return "Osmanlı savaşa girmedi, ticaret yapıyor";
  if (state.flags.includes("neutral_defence")) return "Osmanlı savaşa girmedi, ordusu hazır";
  if (state.flags.includes("italy_neutral")) return "İtalya savaşa girmedi";
  if (state.flags.includes("no_coup")) return "Darbe olmadı, partiler birlikte yönetiyor";
  if (state.flags.includes("cup_coup")) return "İttihat ve Terakki iktidarda";
  return "";
}

function selectEndingPivots() {
  const history = state.history.filter(item => !item.auto).map((item, index) => ({
    ...item,
    index,
    year: Number(item.year || String(item.date || "").match(/\d{4}/)?.[0] || 0),
    flags: item.flags || []
  }));
  if (history.length <= 3) return history;
  const score = item => (FOUNDATIONAL_PIVOT_IDS.has(item.id) ? (item.id === "kemal_cup_challenge" ? 28 : 14) : 0)
    + (ENDING_PIVOT_IDS.has(item.id) ? 8 : 0)
    + (item.flags.some(flag => PATH_FLAGS.has(flag)) ? 7 : 0)
    + (item.index >= history.length - 2 ? 5 : 0);
  const eras = [[1908,1913], [1914,1918]];
  const chosen = eras.map(([start,end]) => history
    .filter(item => item.year >= start && item.year <= end)
    .sort((a,b) => score(b)-score(a) || b.index-a.index)[0]).filter(Boolean);
  chosen.push(history.at(-1));
  if (chosen.length < 3) chosen.push(...[...history].sort((a,b) => score(b)-score(a) || b.index-a.index));
  const ordered = [...new Map(chosen.map(item => [item.index,item])).values()].sort((a,b) => a.index-b.index);
  return ordered.slice(0,3);
}

function endingStateVerdict() {
  const strong = [], weak = [];
  for (const [key, meta] of Object.entries(METRICS)) {
    const value = state.metrics[key];
    if (value >= 70) strong.push(meta.label.toLocaleLowerCase("tr-TR"));
    if (value <= 30) weak.push(meta.label.toLocaleLowerCase("tr-TR"));
  }
  let balance = "Devlet dengeleri kırılgan kaldı; hiçbir güç alanı tek başına kesin üstünlük kuramadı.";
  if (strong.length || weak.length) {
    const parts = [];
    if (strong.length) parts.push(`${joinTurkish(strong)} güçlü kaldı`);
    if (weak.length) parts.push(`${joinTurkish(weak)} ağır baskı altında kaldı`);
    balance = `${parts.join("; ")}.`;
  }
  const qualities = Object.entries(state.qualities)
    .filter(([,value]) => Math.abs(value) >= 8)
    .sort((a,b) => Math.abs(b[1])-Math.abs(a[1]))
    .slice(0,2)
    .map(([key,value]) => QUALITY_LABELS[key]?.[value >= 0 ? 0 : 1])
    .filter(Boolean);
  return `${upperFirst(balance)}${qualities.length ? ` Bunun siyasî karşılığı şuydu: ${qualities.join("; ")}.` : ""}`;
}

const choiceLabel = choice => choice.title.trim();

// Finaldeki özet: oyuncunun yolunu belirleyen üç karar ve sonunda ne olduğu.
function endingStory(picks, result) {
  const row = item => `<li><time>${escapeHTML(item.date)}</time><strong>${escapeHTML(item.choice)}</strong><span>${escapeHTML(run.campaign?.moods ? item.consequence : upperFirst(toPastNarrative(item.consequence)))}</span></li>`;
  return `<section class="ending-path">${result.body ? `<p class="ending-verdict">${escapeHTML(upperFirst(result.body))}</p>` : ""}${picks.length ? `<h3>Sizi buraya getiren kararlar</h3><ol>${picks.map(row).join("")}</ol>` : ""}</section>`;
}

/* ---------- Final ekranı ---------- */

function finish(fall) {
  const view = (run.kind === "daily" ? finishDaily : run.guess ? finishGuess : run.kind === "duo" ? finishDuo : finishStory)(fall);
  state.phase = "ending";
  localStorage.removeItem(run.key);
  saveProfile();
  endingShare = view.share || null;
  el["ending-eyebrow"].textContent = view.eyebrow || "Son";
  el["ending-symbol"].textContent = `${view.symbol}\uFE0E`;
  el["ending-art"].hidden = view.art === undefined;
  el.ending.classList.toggle("grand", Boolean(view.grand));
  el.ending.scrollTop = 0;
  if (view.art !== undefined) el["ending-art"].style.backgroundImage = sceneImage(view.art);
  el["ending-symbol"].hidden = view.art !== undefined;
  el["ending-title"].textContent = view.title;
  el["ending-subtitle"].textContent = view.subtitle;
  el["ending-body"].innerHTML = view.body;
  el["ending-extra"].innerHTML = view.extra || "";
  const portrait = el["ending-body"].querySelector("[data-mood]");
  if (portrait) putFace(portrait, portrait.dataset.mood);
  el["ending-meters"].hidden = Boolean(run.guess) || run.kind === "daily";
  el["ending-symbol"].classList.toggle("figure", view.symbol.length > 1);
  el["ending-meters"].innerHTML = METRIC_KEYS.map(key => `<div class="ending-meter"><strong>${state.metrics[key]}</strong><span>${labelOf(key)}</span></div>`).join("");
  el["restart-btn"].textContent = view.again || "Yeniden oyna";
  el["ending-menu-btn"].textContent = run.kind === "main" || run.campaign ? "Ana menü" : "Oyun Modları";
  showScreen("ending");
  NativeBridge.post("haptic", { style: "success" });
}

const today = () => { const now = new Date(); return `${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`; };
const section = (title, html) => `<section class="ending-note"><h3>${title}</h3>${html}</section>`;
const paragraph = text => `<p>${escapeHTML(text)}</p>`;

function finishStory(fall) {
  const found = fall || endingOf(run, state);
  const result = { ...found, subtitle: found.subtitle || `${MONTHS[state.month - 1]} ${state.year}` };
  const extra = [];
  if (run.campaign) {
    const all = run.campaign.endings;
    if (!fall) record(profile.campaigns, `${run.id}.${result.id}`, today());
    const seen = all.filter(item => profile.campaigns[`${run.id}.${item.id}`]).length;
    if (run.style) return { ...grandFinale(result, fall, campaignPivots()), again: "Başka bir hayat yaşa", extra: legacyHTML(finaleOf(run.style, state, result.id)) + campaignWall(result, fall, seen) };
    return { ...result, eyebrow: run.name, grand: run.campaign.finals?.includes(result.id), art: campaignArt(run.campaign, result.id), body: endingStory(campaignPivots(), result), extra: legacyHTML({ legacy: legacyOf(run.campaign, state) }) + campaignWall(result, fall, seen), again: "Yeniden oyna" };
  }
  const isNew = !fall && !found.hidden && record(profile.endings, result.id, today());
  const match = compareHistory(state.history);
  if (run.challenge) {
    const won = !fall && !state.broken && run.challenge.won(state, match);
    if (won) record(profile.badges, run.challenge.id, today());
    extra.unshift(section(run.challenge.title, paragraph(won ? "Başardınız! Bu meydan okumayı tamamladınız." : `Bu kez olmadı. Kural: ${run.challenge.rule}`)));
  }
  if (match.total) {
    let text = `Gerçek tarihte de verilmiş ${match.total} karardan ${match.hit} tanesinde tarihte yapılanı seçtiniz (yüzde ${Math.round(match.hit / match.total * 100)}).`;
    if (match.first) {
      const card = library.cards.get(match.first.id);
      text += ` Tarihten ilk kez ${match.first.date} tarihinde ayrıldınız. Siz “${match.first.choice}” dediniz. Gerçekte ise şu yapıldı: “${choiceLabel(card[HISTORICAL[card.id]])}”.`;
    }
    extra.push(section("Gerçek tarihle karşılaştırma", paragraph(text)));
  }
  extra.push(mainWall(result, fall, isNew));
  return { ...grandFinale(result, fall, selectEndingPivots()), eyebrow: run.kind === "main" ? "Son" : run.name, extra: legacyHTML(finaleOf(run.style, state, result.id)) + extra.join(""),
    again: run.kind === "main" ? null : run.challenge ? "Yeniden dene" : "Yeniden başla" };
}

// Kararlara göre kurulan büyük final: resim, verilen ad, kapanış ve yolu belirleyen üç karar.
function grandFinale(result, fall, picks) {
  const { style } = run, finale = finaleOf(style, state, result.id), mood = finale.mood && style.moods[finale.mood], body = upperFirst(result.body), title = run.campaign?.title || run.name;
  const who = state.hero && [state.hero.name, surnameOf(state.hero, state.flags)].filter(Boolean).join(" ");
  const portrait = mood ? `<div class="ending-face${style.faceless ? " no-face" : ""}">${style.faceless ? "" : `<img data-mood="${finale.mood}" alt="">`}<p><small>${who ? `${escapeHTML(who)}, tarih` : "Tarih"} size bu adı verdi</small><strong>${escapeHTML(mood.title)}</strong></p></div>` : "";
  const story = `${portrait}<section class="ending-tale"><p class="ending-lead">${escapeHTML(body)}</p>${mood && !fall ? paragraph(mood.final) : ""}${finale.closing ? `<p class="ending-closing">${escapeHTML(finale.closing)}</p>` : ""}</section>`;
  return { ...result, grand: Boolean(finale.image), eyebrow: run.name, art: finale.image || run.campaign?.fallArt[result.id.slice(5)] || (fall ? 19 : endingArt(result.id)), body: story + endingStory(picks, { body: "" }),
    share: `${title} · ${result.title}\n${mood ? `Tarih bana “${mood.title}” adını verdi.\n` : ""}\n${[body, finale.closing].filter(Boolean).join("\n\n")}\n\nMiras: Son İmparatorluk` };
}

const legacyHTML = ({ legacy }) => legacy.length ? `<section class="ending-note legacy"><h3>Ardınızda kalanlar</h3><p>Bu resimleri verdiğiniz kararlar seçti.</p><ul>${legacy.map(item => `<li><img src="${artPath(item.image)}" alt="" loading="lazy"><span>${escapeHTML(item.text)}</span></li>`).join("")}</ul></section>` : "";

// Görülen sonlar resmiyle, görülmeyenler ipucuyla durur. picture: görülmüş bir sonun resmi.
const endingWall = (text, list, now, known, picture) => `<section class="ending-note"><h3>Bu hikâyenin sonları</h3>${paragraph(text)}<ul class="ending-wall">${list.map(item => {
  const seen = known(item);
  return `<li class="${seen ? "" : "locked"}${item.id === now ? " now" : ""}">${seen ? `<img src="${artPath(picture(item))}" alt="" loading="lazy">` : `<b aria-hidden="true">?</b>`}<span>${escapeHTML(seen ? item.title : item.hint)}</span></li>`;
}).join("")}</ul></section>`;
const fallNote = fall => fall ? "Dengelerden biri sıfıra indi. " : "";
const campaignArt = (campaign, id) => campaign.finals?.includes(id) ? `final/${id}` : campaign.art;

function campaignWall(result, fall, seen) {
  const { campaign, style } = run, bright = style && finaleOf(style, state, result.id).bright;
  return endingWall(`${fallNote(fall)}${seen} / ${campaign.endings.length} son gördünüz.${style ? " Her sonun aydınlık ve gölgeli bir resmi var; hangisinin çıkacağını huyunuz belirler." : ""}`,
    campaign.endings, result.id, item => profile.campaigns[`${run.id}.${item.id}`],
    item => style ? `final/${item.id}-${item.id === result.id && !bright ? "golge" : "isik"}` : campaignArt(campaign, item.id));
}

// Ana Hikâye'nin 46 finali bir ekrana sığmaz: varılan finalin bölümü, oyun yarıda biterse önce görülen finaller gösterilir.
function mainWall(result, fall, isNew) {
  const known = item => profile.endings[item.id], own = VISIBLE_ENDINGS.find(item => item.id === result.id);
  const list = own ? VISIBLE_ENDINGS.filter(item => item.group === own.group) : [...VISIBLE_ENDINGS.filter(known).slice(-4), ...VISIBLE_ENDINGS.filter(item => !known(item))].slice(0, 8);
  const { bright } = finaleOf(run.style, state, result.id);
  return endingWall(`${fallNote(fall)}${isNew ? "Yeni bir final açtınız. " : ""}${VISIBLE_ENDINGS.length} finalin ${menus.unlocked()} tanesini gördünüz. Tamamı ana menüdeki Finaller bölümünde.`,
    list, result.id, known, item => run.style.images[item.id] ? `final/${run.style.images[item.id]}-${item.id === result.id && !bright ? "golge" : "isik"}` : endingArt(item.id));
}

function campaignPivots() {
  // Tavırlı hikâyede özet: baskın huyu ilk besleyen karar ile yolu ayıran son iki karar.
  if (run.style) {
    const mood = moodOf(run.style, state), first = state.history.find(item => feeds(run.style, item, mood));
    const picks = new Set([first, ...state.history.filter(item => item.flags.length && item !== first).slice(-2), state.history.at(-1)].filter(Boolean).slice(0, 3));
    return state.history.filter(item => picks.has(item));
  }
  const marked = state.history.filter(item => item.flags.length), pool = marked.length >= 3 ? marked : state.history;
  return [...new Set([pool[0], pool[Math.floor(pool.length / 2)], pool.at(-1)])].filter(Boolean);
}

function finishDaily() {
  const result = dailyResult(state), first = !profile.daily[state.day];
  if (first) profile.daily[state.day] = { greens: result.greens, squares: result.squares };
  const streak = dailyStreak(profile.daily, dayNumber());
  const words = ["çok uzakta", "biraz uzakta", "dengede"];
  return { eyebrow: `Günlük Kriz · No ${state.day}`, symbol: `${result.greens}/4`, title: result.title, subtitle: `${result.greens} denge 35 ile 65 arasında`,
    body: `<section class="ending-path"><h3>Günün sonucu</h3><ol class="daily-grid">${METRIC_KEYS.map((key, index) => `<li data-grade="${result.grades[index]}"><time>${labelOf(key)}</time><strong>${state.metrics[key]}</strong><span>${words[result.grades[index]]}</span></li>`).join("")}</ol></section>`,
    extra: section("Kayıt", paragraph(`${first ? "Bugünkü sonucunuz kaydedildi." : "Bu bir alıştırmaydı. Bugün için ilk sonucunuz geçerli."} Üst üste ${streak} gün. Yeni kriz gece yarısı açılır.`)),
    share: `Miras · Günlük Kriz No ${state.day}\n${result.squares}  ${result.greens}/4\n${result.title}`, again: "Aynı krizi yeniden dene" };
}

function finishGuess() {
  const scored = state.answers.filter(item => item.ok !== null), hit = scored.filter(item => item.ok).length, percent = Math.round(hit / scored.length * 100);
  if (run.kind === "quiz") {
    const book = profile.quiz, record = hit > book.best;
    book.best = Math.max(book.best, hit);
    book.rounds += 1;
    // Bütün belgeler görülünce havuz yeniden karılır; son turun belgeleri hemen geri gelmez.
    const seen = [...new Set([...book.seen, ...state.deck])];
    book.seen = seen.length >= 40 ? [...state.deck] : seen;
    const title = hit === 10 ? "Kusursuz" : hit >= 8 ? "Keskin göz" : hit >= 5 ? "Meraklı okur" : "Bu kez kandınız";
    return { eyebrow: run.name, symbol: `${hit}`, title, subtitle: `${scored.length} haberin ${hit} tanesini doğru bildiniz`, body: missedList(), extra: section("Kayıt", paragraph(`${record ? "Yeni rekor." : `En iyi sonucunuz ${book.best} / 10.`} Oynadığınız tur: ${book.rounds}.`)), again: "Yeni on soru" };
  }
  const [, rank, text] = TRACE_RANKS.find(([limit]) => percent >= limit), best = profile.trace[run.id] || 0;
  profile.trace[run.id] = Math.max(best, percent);
  return { eyebrow: run.name, symbol: `${percent}`, title: rank, subtitle: `${scored.length} kararın ${hit} tanesini doğru bildiniz`, body: missedList(), extra: section("Kayıt", paragraph(`${text} Bu bölümdeki en iyi sonucunuz yüzde ${profile.trace[run.id]}.`)), again: "Yeniden dene" };
}

function missedList() {
  const missed = state.answers.filter(item => item.ok === false).map(item => run.cardOf(item.id));
  if (!missed.length) return section("Hepsini bildiniz", paragraph("Bu turda hiç yanlışınız yok."));
  return `<section class="ending-path"><h3>Yanlış bildikleriniz</h3><ol>${missed.map(card => `<li><time>${escapeHTML(run.kind === "quiz" ? card.year : String(run.timeline.find(entry => entry.id === card.id).year))}</time><strong>${escapeHTML(card.title)}</strong><span>${escapeHTML(run.kind === "quiz" ? card.answer === "right" ? "Bu gerçekti." : "Bu uydurmaydı." : `Gerçekte: ${choiceLabel(card[card.answer])}`)}</span></li>`).join("")}</ol></section>`;
}

function finishDuo(fall) {
  const goals = state.duo.goals.map(key => DUO_GOALS.find(goal => goal.key === key)), scores = state.duo.goals.map(key => duoScore(key, state.history, run));
  const rows = `<section class="ending-path"><h3>Gizli hedefler</h3><ol>${goals.map((goal, index) => `<li><time>${upperFirst(PLAYERS[index])}</time><strong>${goal.title}: hedefin yüzde ${scores[index]}’i</strong><span>${goal.text}</span></li>`).join("")}</ol>${fall ? `<p class="ending-verdict">${escapeHTML(fall.body)}</p>` : ""}</section>`;
  const extra = section("Uyumunuz", paragraph(`${state.turn} kararın ${state.duo.unity} tanesinde aynı oyu verdiniz.`));
  const base = { eyebrow: run.name, body: rows, extra, again: "Yeniden oyna" };
  if (fall) return { ...base, symbol: "∅", title: "İkiniz de kaybettiniz", subtitle: fall.subtitle };
  if (scores[0] === scores[1]) return { ...base, symbol: "⚖", title: "Berabere kaldınız", subtitle: "İki hedef de aynı ölçüde gerçekleşti" };
  const winner = scores[0] > scores[1] ? 0 : 1;
  return { ...base, symbol: `${winner + 1}`, title: `${upperFirst(PLAYERS[winner])} kazandı`, subtitle: `${goals[winner].title} hedefine daha çok yaklaştı` };
}

async function shareEnding() {
  const title = el["ending-title"].textContent.trim();
  const subtitle = el["ending-subtitle"].textContent.trim();
  const story = el["ending-body"].textContent.replace(/\s+/g, " ").trim();
  const text = endingShare || `${subtitle}\n\n${story}\n\nMiras: Son İmparatorluk`;

  if (NativeBridge.available) {
    NativeBridge.post("share", { title, text });
    return;
  }

  if (navigator.share) {
    try { await navigator.share({ title, text, url: location.origin + location.pathname }); }
    catch (error) { if (error?.name !== "AbortError") showToast("Sonuç paylaşılamadı."); }
    return;
  }

  try {
    await navigator.clipboard.writeText((endingShare || `${title}\n${text}`) + "\n" + location.origin + location.pathname);
    showToast("Sonuç panoya kopyalandı.");
  } catch {
    showToast("Bu tarayıcı paylaşımı desteklemiyor.");
  }
}

function pashaAfterword() {
  const names = [
    state.flags.includes("talat_survives") && "Talat",
    state.flags.includes("cemal_survives") && "Cemal",
    state.flags.includes("enver_survives") && "Enver"
  ].filter(Boolean);
  if (!names.length) return "";
  return ` Sürgün yolunda ${names.join(", ")} Paşa hayatta kaldı; eski İttihatçı merkezin savaş sonrası siyasetteki gölgesi sona ermedi.`;
}

function territorialAfterword() {
  const parts = [];
  if (state.flags.includes("caucasus_annexation")) parts.push("Kars ile Batum doğrudan idareye bağlandı; Bakü koridoru yeni sınırın askerî ve mali yükünü büyüttü.");
  else if (state.flags.includes("caucasus_commonwealth")) parts.push("Azerbaycan, Bakü ticareti ve ortak savunma üzerinden İstanbul’a bağlanan eşit bir Kafkas ortağı oldu.");
  if (state.flags.includes("mesopotamia_annexation")) parts.push("Bağdat geri alındı ve Irak vilayetleri ilhak edildi; Dicle hattının geliri uzun bir garnizon düzeniyle birlikte geldi.");
  else if (state.flags.includes("iraq_associated_kingdom")) parts.push("Bağdat’ta kurulan antlaşmalı Irak krallığı, iç işlerinde serbest kalırken savunma ve ticareti İstanbul’la ortaklaştırdı.");
  if (state.flags.includes("levant_annexation")) parts.push("Şam ile Filistin merkez idaresinde tutuldu; Akdeniz kazancı yerel muhalefet ve Fransız baskısıyla sınandı.");
  else if (state.flags.includes("levant_commonwealth")) parts.push("Şam meclisi ortak devlet sözleşmesine girdi; Suriye ve Filistin birlik içinde fakat kendi bütçeleriyle yönetildi.");
  if (state.flags.includes("damascus_union_survives")) parts.push("Şam, eşit kurucu Arap bölgesi olarak birlik içinde kaldı; Fransa bu statüyü tanımadı.");
  else if (state.flags.includes("syria_recognized")) parts.push("Şam Osmanlı sınırında kalmadı; Suriye işgal yerine anlaşmayla bağımsızlaştı.");
  else if (state.flags.includes("damascus_lost")) parts.push("Şam tahliye edildi ve savaş sonunda Osmanlı denetimine dönmedi.");
  if (state.flags.includes("italy_neutral")) parts.push("İtalya savaşa girmediği için Antalya’da İtalyan işgali ve Londra Antlaşması’na dayanan İtalyan Anadolu payı doğmadı.");
  if (state.flags.includes("libya_neutral_zone")) parts.push("Bingazi’de Senûsî ağırlıklı özerk bir tarafsız bölge oluştu.");
  if (!parts.length) return "";
  return ` ${parts.join(" ")}`;
}

function showToast(text) {
  clearTimeout(toastTimer); el.toast.textContent = text; el.toast.hidden = false;
  el.toast.scrollTop = 0;
  toastTimer = setTimeout(() => { el.toast.hidden = true; }, 4800);
}

function showNote() {
  const words = glossaryFor(currentCard);
  showModal(`<p class="eyebrow">Gerçekte ne oldu?</p><h2>${escapeHTML(currentCard.title)}</h2><p>${escapeHTML(currentCard.note)}</p>`
    + (words.length ? `<h3>Bu karttaki kelimeler</h3><dl class="glossary">${words.map(({ word, meaning }) => `<div><dt>${escapeHTML(word)}</dt><dd>${escapeHTML(meaning)}</dd></div>`).join("")}</dl>` : "")
    + `<p><small>Oyundaki seçeneklerden biri çoğu zaman tarihte yapılandır. Diğeri “Başka türlü yapılsaydı ne olurdu?” sorusuna oyunun verdiği cevaptır.</small></p>`);
}

function showHistory() {
  const list = state.history.length ? `<ol class="history-list">${[...state.history].reverse().map(item => `<li><time>${escapeHTML(item.date)}${item.auto ? " · Gerçek tarih" : ""}</time><strong>${escapeHTML(item.title)} — ${escapeHTML(item.choice)}</strong><span>${escapeHTML(item.consequence)}</span></li>`).join("")}</ol>` : "<p>Henüz karar vermediniz.</p>";
  showModal(`<h2>Verdiğiniz Kararlar</h2>${list}`);
}

function showSources() {
  showModal(`<p class="eyebrow">Tarihsel yaklaşım</p><h2>Ne gerçek, ne hayal?</h2>
    <p>Miras bir alternatif tarih oyunudur. Kişiler ve büyük olaylar gerçektir. Sizin kararlarınızla değişen kısım ise hayal ürünüdür.</p>
    <p>Gerçekte ne olduğunu merak ederseniz karttaki <strong>Tarihçe</strong> düğmesine tıklayın. Orada olayın gerçeğini ve eski kelimelerin anlamını bulursunuz.</p>
    <p>Millî Mücadele ve cumhuriyet yıllarını anlatırken Türk tarihçilerinin bakışına ağırlık verdik.</p>
    <h3>Ağır konular</h3>
    <p>Oyunda savaş, zorunlu göç, sivil kayıplar ve Ermeni Tehciri gibi ağır konular da var. Bunlar dönemin gerçeği olduğu için yer alır. Sivillere zarar veren kararlar başarı sayılmaz.</p>`);
}

function showModal(html) { el["modal-content"].innerHTML = html; el.modal.showModal(); }
function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
function joinTurkish(items) {
  if (items.length < 2) return items[0] || "";
  return `${items.slice(0, -1).join(", ")} ve ${items.at(-1)}`;
}
function toPastNarrative(value) {
  let text = String(value || "").trim();
  const verbs = {
    "artar":"arttı", "azalır":"azaldı", "büyür":"büyüdü", "güçlenir":"güçlendi", "zayıflar":"zayıfladı",
    "korunur":"korundu", "kurulur":"kuruldu", "sağlanır":"sağlandı", "başlar":"başladı", "biter":"bitti",
    "sürer":"sürdü", "kalır":"kaldı", "doğar":"doğdu", "oluşur":"oluştu", "dönüşür":"dönüştü",
    "bağlanır":"bağlandı", "açılır":"açıldı", "kapanır":"kapandı", "ilerler":"ilerledi", "geriler":"geriledi",
    "kazanılır":"kazanıldı", "kaybedilir":"kaybedildi", "kazanır":"kazandı", "kaybeder":"kaybetti",
    "yükselir":"yükseldi", "düşer":"düştü", "hızlanır":"hızlandı", "yavaşlar":"yavaşladı",
    "kolaylaşır":"kolaylaştı", "zorlaşır":"zorlaştı", "genişler":"genişledi", "daralır":"daraldı",
    "ertelenir":"ertelendi", "uygulanır":"uygulandı", "toplanır":"toplandı", "dağılır":"dağıldı",
    "susturulur":"susturuldu", "bastırılır":"bastırıldı", "tanınır":"tanındı", "reddedilir":"reddedildi",
    "çekilir":"çekildi", "taşınır":"taşındı", "yayılır":"yayıldı", "aşınır":"aşındı", "tükenir":"tükendi",
    "bozulur":"bozuldu", "paylaşılır":"paylaşıldı", "görünür":"görünür hâle geldi", "mümkün olur":"mümkün oldu",
    "sınırlanır":"sınırlandı", "alınır":"alındı", "edilir":"edildi", "önlenir":"önlendi", "tutulur":"tutuldu",
    "hazırlanır":"hazırlandı", "bırakılır":"bırakıldı", "sarsılır":"sarsıldı", "bölünür":"bölündü",
    "kaybolur":"kayboldu", "tartışılır":"tartışıldı", "çalışılır":"çalışıldı", "dinlenir":"dinlendi",
    "öldürülür":"öldürüldü", "olur":"oldu", "çıkar":"çıktı", "gelir":"geldi", "eder":"etti", "döner":"döndü",
    "rahatlar":"rahatladı", "yönelir":"yöneldi", "gecikir":"gecikti", "alır":"aldı", "girer":"girdi",
    "uzar":"uzadı", "kurar":"kurdu", "sayar":"saydı", "geçer":"geçti", "tüketir":"tüketti", "gösterir":"gösterdi",
    "durur":"durdu", "değişir":"değişti", "sembolleşir":"sembolleşti", "yaşar":"yaşadı", "verir":"verdi",
    "gönderir":"gönderdi", "getirir":"getirdi", "götürür":"götürdü", "bırakır":"bıraktı", "yönetir":"yönetti",
    "korur":"korudu", "zorlanır":"zorlandı", "çözülür":"çözüldü", "birleşir":"birleşti", "ayrılır":"ayrıldı",
    "yönetilir":"yönetildi",
    "toplar":"topladı", "silahsızlandırılır":"silahsızlandırıldı", "üstlenir":"üstlendi", "vazgeçer":"vazgeçti",
    "sürdürür":"sürdürdü", "durdurur":"durdurdu", "kaldırır":"kaldırdı", "koyar":"koydu", "yazar":"yazdı",
    "yaşanmaz":"yaşanmadı", "olmaz":"olmadı", "kalmaz":"kalmadı", "açılmaz":"açılmadı", "doğmaz":"doğmadı",
    "dönüşmez":"dönüşmedi", "bırakmaz":"bırakmadı", "kırılgandır":"kırılgan kaldı",
    "kapatır":"kapattı", "alınamaz":"alınamadı", "çözülmez":"çözülmedi", "korkar":"korktu", "savaşmaz":"savaşmadı", "dağıtılır":"dağıtıldı",
    "edilmez":"edilmedi", "parçalanır":"parçalandı", "zarar görür":"zarar gördü", "yorulur":"yoruldu", "alkışlar":"alkışladı", "Hopa’da yakalanır":"Hopa’da yakalandınız",
    "rütbeniz var":"rütbeniz kaldı", "meclis verecek":"meclis verecekti", "artık müttefikiniz":"artık müttefikinizdi",
    "devam eder":"devam etti", "sona erer":"sona erdi", "yol açar":"yol açtı", "hale gelir":"hâle geldi",
    "hâle gelir":"hâle geldi", "haline gelir":"hâline geldi", "hâline gelir":"hâline geldi"
  };
  for (const [present, past] of Object.entries(verbs).sort((a,b) => b[0].length - a[0].length)) {
    const escaped = present.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    text = text.replace(new RegExp(`(^|\\s)${escaped}(?=[\\s.,;:!?]|$)`, "giu"), (_, lead) => `${lead}${past}`);
  }
  // Listede olmayan cümle sonu yüklemleri ek kuralıyla çevrilir (değiştirir → değiştirdi, almaz → almadı).
  return text.replace(/([\p{L}’]+)(?=\s*(?:[.;!?]|$))/gu, word => pastVerb(word));
}
const PAST_STEMS = { uğrar:"uğra", gevşer:"gevşe", aksar:"aksa", sınar:"sına", taşır:"taşı", ister:"iste", arar:"ara", öder:"öde", yürür:"yürü", sorgular:"sorgula", hafifler:"hafifle", işler:"işle", parçalar:"parçala", suçlar:"suçla", yasaklar:"yasakla", belirler:"belirle", sınırlar:"sınırla", reddeder:"reddet", devreder:"devret", çatlar:"çatla", destekler:"destekle", hazırlar:"hazırla", söyler:"söyle", sürükler:"sürükle", yuhalar:"yuhala", zorlar:"zorla", soğur:"soğu", erir:"eri", bekler:"bekle", tanır:"tanı" };
function pastVerb(word) {
  const low = word.toLocaleLowerCase("tr-TR");
  if (/\p{Lu}/u.test(word[0]) || low.length < 4) return word;
  const last = [...low].filter(char => "aeıioöuü".includes(char));
  const vowelOf = stem => ({ a:"ı", ı:"ı", e:"i", i:"i", o:"u", u:"u", ö:"ü", ü:"ü" })[[...stem].filter(char => "aeıioöuü".includes(char)).at(-1)];
  const past = stem => `${stem}${"fstkçşhp".includes(stem.at(-1)) ? "t" : "d"}${vowelOf(stem)}`;
  if (low === "ederler") return "ettiler";
  if (/[ıiuü]?rs[ıiuü]n[ıiuü]z$/.test(low)) { const done = pastVerb(low.slice(0, -5)); return `${done}n${vowelOf(done)}z`; }
  if (/des[i]niz$/.test(low)) return `${low.slice(0, -5)}ydiniz`;
  if (PAST_STEMS[low]) return past(PAST_STEMS[low]);
  if (/m[ae]z$/.test(low)) return past(low.slice(0, -1));
  if (/d[ıiuü]r$/.test(low)) { const stem = low.slice(0, -3); return "aeıioöuü".includes(stem.at(-1)) ? `${stem}yd${vowelOf(stem)}` : `${stem}d${vowelOf(stem)}`; }
  if (/ktir$/.test(low)) return word;
  if (last.length > 1 && /[^aeıioöuü][ıiuüae]r$/.test(low)) return past(low.slice(0, -2));
  return word;
}
function upperFirst(value) {
  const text = String(value || "").trim();
  return text ? text[0].toLocaleUpperCase("tr-TR") + text.slice(1) : "";
}
function escapeHTML(value) { return String(value).replace(/[&<>"]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[char])); }

function resetCardPosition() {
  dragX = 0;
  el["decision-card"].style.transition = "none";
  el["decision-card"].style.transform = "translateX(0) rotate(0)";
  el["decision-card"].style.opacity = "1";
  el["choice-preview-left"].classList.remove("visible");
  el["choice-preview-right"].classList.remove("visible");
}

function setDrag(x) {
  dragX = clamp(x, -170, 170);
  el["decision-card"].style.transition = "none";
  el["decision-card"].style.transform = `translateX(${dragX}px) rotate(${dragX / 24}deg)`;
  el["choice-preview-left"].classList.toggle("visible", dragX < -18);
  el["choice-preview-right"].classList.toggle("visible", dragX > 18);
  renderMeters(dragX < -18 ? currentCard.left : dragX > 18 ? currentCard.right : null);
}

function animateCommit(direction, callback) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  el["decision-card"].style.transition = reduce ? "none" : "transform .16s ease-in, opacity .16s ease-in";
  el["decision-card"].style.transform = `translateX(${direction * Math.max(innerWidth, 520)}px) rotate(${direction * 12}deg)`;
  el["decision-card"].style.opacity = "0";
  setTimeout(callback, reduce ? 0 : window.masaustu ? 90 : 165);
}

el["decision-card"].addEventListener("pointerdown", event => {
  if (event.button !== 0) return;
  if (event.target.closest("button, a")) return;
  dragging = true;
  dragMoved = false;
  dragX = 0;
  activePointerId = event.pointerId;
  dragStart = event.clientX;
  el["decision-card"].setPointerCapture(event.pointerId);
});
el["decision-card"].addEventListener("pointermove", event => {
  if (!dragging || event.pointerId !== activePointerId) return;
  const distance = event.clientX - dragStart;
  if (Math.abs(distance) > 8) dragMoved = true;
  if (dragMoved) setDrag(distance);
});
el["decision-card"].addEventListener("pointerup", event => {
  if (!dragging || event.pointerId !== activePointerId) return;
  dragging = false;
  activePointerId = null;
  el["decision-card"].releasePointerCapture(event.pointerId);
  if (dragMoved && dragX < -92) choose(currentCard.left, -1);
  else if (dragMoved && dragX > 92) choose(currentCard.right, 1);
  else { el["decision-card"].style.transition = "transform .22s ease-out"; resetCardPosition(); renderMeters(); }
});
el["decision-card"].addEventListener("pointercancel", () => {
  dragging = false;
  dragMoved = false;
  activePointerId = null;
  resetCardPosition();
  renderMeters();
});
el["decision-card"].addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") choose(currentCard.left, -1);
  if (event.key === "ArrowRight") choose(currentCard.right, 1);
});

let prologueStartX = 0;
el["prologue-card"].addEventListener("pointerdown", event => { prologueStartX = event.clientX; });
el["prologue-card"].addEventListener("pointerup", event => {
  const delta = event.clientX - prologueStartX;
  if (delta < -55) stepPrologue(1);
  if (delta > 55) stepPrologue(-1);
});
el["prologue-card"].addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") stepPrologue(-1);
  if (event.key === "ArrowRight") stepPrologue(1);
});
el["prologue-prev"].addEventListener("click", () => stepPrologue(-1));
el["prologue-next"].addEventListener("click", () => stepPrologue(1));
el["prologue-skip"].addEventListener("click", () => {
  state.introIndex = run.intro.length - 1;
  stepPrologue(1);
});

el["start-btn"].addEventListener("click", askNewStory);
el["modal-content"].addEventListener("click", event => {
  const answer = event.target.closest("[data-new]")?.dataset.new;
  if (!answer) return;
  el.modal.close();
  if (answer === "yes") startNew();
});
el["home-enter"].addEventListener("click", () => { openHome(); (el["continue-btn"].hidden ? el["start-btn"] : el["continue-btn"]).focus({ preventScroll: true }); });
el["home-scroll"].addEventListener("scroll", () => el.intro.style.setProperty("--read", Math.min(1, el["home-scroll"].scrollTop / 260).toFixed(3)), { passive: true });
el["continue-btn"].addEventListener("click", continueGame);
el["left-btn"].addEventListener("click", () => choose(currentCard.left, -1));
el["right-btn"].addEventListener("click", () => choose(currentCard.right, 1));
for (const [button, side] of [[el["left-btn"], "left"], [el["right-btn"], "right"]]) {
  const preview = () => { if (!committing && currentCard) renderMeters(currentCard[side]); };
  const clear = () => { if (!committing && !dragging) renderMeters(); };
  button.addEventListener("pointerenter", preview);
  button.addEventListener("pointerleave", clear);
  button.addEventListener("focus", preview);
  button.addEventListener("blur", clear);
}
el["note-btn"].addEventListener("click", showNote);
el["face-btn"].addEventListener("click", showFace);
el["history-btn"].addEventListener("click", showHistory);
el["sources-btn"].addEventListener("click", showSources);
el["menu-btn"].addEventListener("click", () => { save(); leaveTable(); });
el["restart-btn"].addEventListener("click", () => startMode(state.mode));
el["share-btn"].addEventListener("click", shareEnding);
el["ending-menu-btn"].addEventListener("click", leaveTable);
function leaveTable() {
  if (run.kind === "main" || run.campaign) showHome();
  else menus.openModes();
}
el["curtain-btn"].addEventListener("click", closeCurtain);
el.curtain.addEventListener("cancel", event => event.preventDefault());

// Görünüm ana menüden değiştirilince süren hayat da aynı yüzle devam eder.
function dressSaved(hero) {
  const mode = { kind: "life", id: "hayat" }, saved = hero && readSave(mode);
  if (saved?.hero?.sex !== hero?.sex || !saved) return;
  Object.assign(saved.hero, { name: hero.name, face: hero.face });
  localStorage.setItem(saveKey(mode), JSON.stringify(saved));
}
const creator = createCreator({ el, profile, saveProfile, escapeHTML, showScreen, home: showHome, begin: hero => startMode({ kind: "life", id: "hayat" }, hero) });
const menus = createMenus({ el, profile, escapeHTML, showScreen, showModal, start: startMode, resume: resumeMode, hasSave, home: showHome, isOpen,
  dress: back => creator.open({ edit: true, onBack: hero => { dressSaved(hero); back(); } }) });
el["modal-close"].addEventListener("click", () => el.modal.close());
el.modal.addEventListener("click", event => { if (event.target === el.modal) el.modal.close(); });

try {
  cards = await fetch("cards.json").then(response => {
    if (!response.ok) throw new Error(`Kartlar yüklenemedi: ${response.status}`);
    return response.json();
  });
  cards = [...cards, ...EXTRA].map(plainCard);
  library.cards = new Map(cards.map(card => [card.id, card]));
  const firstScene = cards.find(card => card.id === "hurriyet");
  if (firstScene) firstScene.role = "Jön Türk düşünürü";
  const missing = TIMELINE.filter(entry => !cards.some(card => card.id === entry.id));
  if (missing.length) throw new Error(`Eksik sahneler: ${missing.map(entry => entry.id).join(", ")}`);
  el["scene-count"].textContent = `${TIMELINE.length + OPEN_LIST.reduce((sum, item) => sum + item.scenes.length, 0)} kart · ${VISIBLE_ENDINGS.length + OPEN_LIST.reduce((sum, item) => sum + item.endings.length, 0)} farklı son`;
  updateIntro();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !NativeBridge.available) ;
} catch (error) {
  el.intro.className = "screen intro-screen";
  el.intro.innerHTML = `<h1>Oyun açılamadı</h1><p>${escapeHTML(error.message)}</p><p>Sayfayı bir yerel web sunucusu üzerinden açın.</p>`;
}

