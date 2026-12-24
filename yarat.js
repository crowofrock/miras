// Karakter yaratma ekranı: ad, görünüm, doğulan yer, huy ve hayal. Bilgi yalnız cihazda saklanır.
import { PARTS, PART_NAMES, SKINS, HAIRS, IRISES, defaultFace, randomFace, cleanFace, faceURL } from "./yuz.js";
import { ORIGINS, HOMES, HABITS, DREAMS, FAITHS, originText } from "./campaign-hayat.js";
import { NAME_LIMIT, cleanName, cleanHero } from "./modes.js";

const SKIN_NAMES = ["Açık", "Buğday", "Esmer", "Koyu esmer", "Çok koyu"], IRIS_NAMES = ["Siyah", "Kahverengi", "Yeşil", "Mavi", "Gri"];
const NAMES = { em: ["Kemal", "Ali", "Yusuf", "İsmail", "Nuri", "Cemil"], km: ["Zeynep", "Elif", "Nigâr", "Feride", "Melek", "Saadet"],
  eh: ["Yorgo", "Mihail", "Aleko", "Kirkor", "Dikran", "İskender"], kh: ["Maria", "Sofia", "Despina", "Hripsime", "Araksi", "Nadya"] };
const MUSLIM_WEAR = ["carsaf", "sarik"];
// Bazı bölümlerin yanında renk de seçilir.
const COLORS = { ten: ["ten", SKINS, SKIN_NAMES], sac: ["sacRenk", HAIRS.map(item => item[0]), HAIRS.map(item => item[1])], goz: ["gozRenk", IRISES, IRIS_NAMES] };
const AGES = [["1901", -1], ["1915", 0], ["1953", 2]];
const STEPS = {
  who: ["Kimsiniz?", "O yıllarda kadın ile erkeğin, Müslüman ile Hristiyan’ın hayatı aynı değildi. Hikâyeniz buna göre değişir."],
  look: ["Yüzünüzü çizin", "Bu yüz sizinle birlikte yaşlanacak. Huyunuz ifadenizi değiştirecek."],
  origin: ["Nerede doğdunuz?", "Coğrafya kaderdir. Arkadaşınız, savaşınız, göçünüz ve dönüşünüz buna göre değişir."],
  home: ["Nasıl bir eve doğdunuz?", "Çocukluğunuz ve başlangıç dengeleriniz buna göre değişir."],
  habit: ["Nasıl birisiniz?", "Hikâyeye bu huyla başlarsınız. Kararlarınız sizi zamanla değiştirebilir."],
  dream: ["Büyüyünce ne olacaksınız?", "Bu hayalin kapısı 1911’de açılır. Girip girmemek size kalır."]
};

export function createCreator({ el, profile, saveProfile, escapeHTML, showScreen, begin, home }) {
  let steps = [], step = 0, hero = null, part = "yuz", age = 0, ticket = 0, back = home, onlyLook = false;
  const allowed = key => !DREAMS[key].only || DREAMS[key].only(hero), names = () => NAMES[hero.sex + hero.faith];
  const wearable = name => hero.faith !== "h" || !MUSLIM_WEAR.includes(name);
  const undress = () => { if (!wearable(hero.face.baslik)) hero.face.baslik = "yok"; };
  const dreamNote = () => allowed("asker") ? "" : `<p class="creator-note">${hero.sex === "k" ? "Askerlik listede yok: O yıllarda kadınlar subay olamazdı." : "Askerlik listede yok: Hristiyan gençler 1909’a kadar askere alınmadı. Subay olanı çok azdı."}</p>`;

  function open({ edit = false, onBack = home } = {}) {
    hero = cleanHero(profile.hero);
    hero.face = cleanFace(hero.face || defaultFace(hero.sex));
    if (!profile.hero) hero.name = "";
    onlyLook = edit; back = onBack; step = 0; part = "yuz"; age = 0;
    steps = edit ? ["who", "look"] : Object.keys(STEPS);
    showScreen("creator");
    paint();
  }

  function paintFace() {
    const now = ++ticket, mood = steps[step] === "habit" ? hero.habit : "none";
    faceURL({ ...hero.face }, { mood, age: steps[step] === "look" ? age : 0 }, 480).then(url => { if (now === ticket) el["creator-face"].src = url; });
    el["creator-name"].textContent = hero.name || "Siz";
  }

  function paint() {
    const id = steps[step], [title, text] = STEPS[id];
    el.creator.dataset.step = id;
    el["creator-count"].textContent = `${step + 1} / ${steps.length}`;
    el["creator-ages"].innerHTML = AGES.map(([year, value]) => `<button data-age="${value}" aria-pressed="${value === age}">${year}</button>`).join("");
    el["creator-body"].innerHTML = `<h3>${title}</h3><p>${text}</p>${({ who: whoStep, look: lookStep, origin: () => list(Object.fromEntries(Object.entries(ORIGINS).map(([id, item]) => [id, { ...item, text: originText(hero, item, id) }])), "origin"), home: () => list(HOMES, "home"), habit: () => list(HABITS, "habit"), dream: () => list(DREAMS, "dream", allowed) + dreamNote() })[id]()}`;
    el["creator-body"].scrollTop = 0;
    el["creator-next"].textContent = step < steps.length - 1 ? "Devam" : onlyLook ? "Kaydet" : "Hayatınıza başlayın";
    paintFace();
    if (id === "look") paintParts();
  }

  function whoStep() {
    return `<div class="creator-pair" role="group" aria-label="Kadın ya da erkek"><button data-sex="k" aria-pressed="${hero.sex === "k"}">Kadın</button><button data-sex="e" aria-pressed="${hero.sex === "e"}">Erkek</button></div>
      <div class="creator-pair" role="group" aria-label="İnanç">${Object.entries(FAITHS).map(([id, item]) => `<button data-faith="${id}" aria-pressed="${hero.faith === id}">${item.name}</button>`).join("")}</div>
      <p class="creator-note">${FAITHS[hero.faith][hero.sex]}</p>
      <label class="creator-field"><span>Adınız</span><input id="creator-input" type="text" maxlength="${NAME_LIMIT}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="${names()[0]}" value="${escapeHTML(hero.name)}"></label>
      <div class="creator-chips">${names().map(name => `<button data-name="${name}">${name}</button>`).join("")}</div>`;
  }

  function lookStep() {
    const tabs = ["ten", ...Object.keys(PARTS[hero.sex])].filter(key => key === "ten" || PARTS[hero.sex][key].length > 1);
    return `<div class="creator-tabs" role="group" aria-label="Yüzün bölümleri">${tabs.map(key => `<button data-part="${key}">${key === "ten" ? "Ten" : PART_NAMES[key]}</button>`).join("")}</div><div id="creator-parts"></div>`;
  }

  function paintParts() {
    const box = document.getElementById("creator-parts"), color = COLORS[part], options = part === "ten" ? [] : PARTS[hero.sex][part].filter(wearable);
    for (const button of el["creator-body"].querySelectorAll("[data-part]")) button.setAttribute("aria-pressed", String(button.dataset.part === part));
    box.innerHTML = (color ? `<div class="creator-colors" data-kind="${part}">${color[1].map((tone, index) => `<button data-color="${index}" style="--tone:${tone}" aria-label="${color[2][index]}" aria-pressed="${hero.face[color[0]] === index}"><i></i><span>${color[2][index]}</span></button>`).join("")}</div>` : "")
      + `<div class="creator-options">${options.map((name, index) => `<button data-option="${name}" aria-pressed="${hero.face[part] === name}" aria-label="${PART_NAMES[part]} ${name === "yok" ? "yok" : index + 1}"><img alt=""></button>`).join("")}</div>`;
    // Her seçenek, oyuncunun kendi yüzünde küçük bir resim olarak görünür.
    for (const button of box.querySelectorAll("[data-option]")) faceURL({ ...hero.face, [part]: button.dataset.option }, { zoom: part === "kiyafet" || part === "baslik" || part === "sac" ? 1 : ["kas", "goz", "burun", "agiz"].includes(part) ? 1.9 : 1.35 }, 160).then(url => { button.firstChild.src = url; });
  }

  const list = (items, key, test = () => true) => `<div class="creator-list">${Object.entries(items).filter(([id]) => test(id)).map(([id, item]) => `<button data-pick="${id}" data-key="${key}" aria-pressed="${hero[key] === id}"${item.art ? ` class="with-art" style="--art:url('assets/sahne/${item.art}.jpg')"` : ""}><strong>${item.name}</strong><span>${item.text}</span></button>`).join("")}</div>`;

  function next() {
    if (step < steps.length - 1) { step++; document.activeElement?.blur(); paint(); return; }
    const done = cleanHero(hero);
    profile.hero = done;
    saveProfile();
    if (onlyLook) back(done); else begin(done);
  }

  el["creator-body"].addEventListener("input", event => {
    if (event.target.id !== "creator-input") return;
    hero.name = cleanName(event.target.value);
    el["creator-name"].textContent = hero.name || "Siz";
  });
  el["creator-body"].addEventListener("keydown", event => { if (event.key === "Enter" && event.target.id === "creator-input") event.target.blur(); });
  el["creator-body"].addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const { name, sex, faith, color, option, pick, key } = button.dataset;
    if (name) { hero.name = name; document.getElementById("creator-input").value = name; paintFace(); }
    if (sex && sex !== hero.sex) {
      const { ten, sacRenk, gozRenk } = hero.face;
      if (names().includes(hero.name)) hero.name = "";
      hero.sex = sex; hero.face = { ...defaultFace(sex), ten, sacRenk, gozRenk }; undress();
      if (!allowed(hero.dream)) hero.dream = "gazeteci";
      paint();
    }
    if (faith && faith !== hero.faith) {
      if (names().includes(hero.name)) hero.name = "";
      hero.faith = faith; undress();
      if (!allowed(hero.dream)) hero.dream = "gazeteci";
      paint();
    }
    if (button.dataset.part) { part = button.dataset.part; paintParts(); button.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); }
    if (color) { hero.face[COLORS[part][0]] = Number(color); paintFace(); paintParts(); }
    if (option) { hero.face[part] = option; paintFace(); for (const item of button.parentNode.children) item.setAttribute("aria-pressed", String(item === button)); }
    if (pick) { hero[key] = pick; paintFace(); for (const item of button.parentNode.children) item.setAttribute("aria-pressed", String(item === button)); }
  });
  el["creator-ages"].addEventListener("click", event => {
    const button = event.target.closest("[data-age]");
    if (!button) return;
    age = Number(button.dataset.age);
    for (const item of button.parentNode.children) item.setAttribute("aria-pressed", String(item === button));
    paintFace();
  });
  el["creator-random"].addEventListener("click", () => { hero.face = randomFace(hero.sex); undress(); paintFace(); if (steps[step] === "look") paintParts(); });
  el["creator-next"].addEventListener("click", next);
  el["creator-back"].addEventListener("click", () => { if (step) { step--; paint(); } else back(null); });

  return { open };
}
