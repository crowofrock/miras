// Oyun Modları listesi, mod tanıtımı ve finaller ekranları.
import { ENDING_GROUPS, VISIBLE_ENDINGS, endingArt } from "./endings.js";
import { TRACE_BOOKS, SCENARIOS, CHALLENGES, QUIZ } from "./modes-data.js";
import { CHARACTERS } from "./campaigns-characters.js";
import { ERAS } from "./campaigns-eras.js";
import { HAYAT, ORIGINS, HABITS, DREAMS, FAITHS } from "./campaign-hayat.js";
import { faceURL, defaultFace } from "./yuz.js";
import { MODES, OPEN_LIST, QUIZ_LENGTH, DUO_LENGTH, dayNumber, dailyStreak } from "./modes.js";

const SECTIONS = [
  { title: "Bugün", kinds: ["daily"] },
  { title: "Hikâyeler", kinds: ["life", "character", "scenario", "era"] },
  { title: "Ana Hikâye’yi zorlaştırın", kinds: ["fog", "challenge"] },
  { title: "Tarih bilginizi sınayın", kinds: ["trace", "quiz"] },
  { title: "Arkadaşınızla oynayın", kinds: ["duo"] }
];

const BRIEFS = {
  daily: { art: 18, line: "Her gün yeni bir kriz. 8 kararda dört dengeyi koruyun.",
    text: "Her gün herkes aynı 8 kartı oynar. Amacınız, son karttan sonra dört dengeyi de 35 ile 65 arasında tutmak.",
    rules: ["Kararlar dengeleri iki kat fazla değiştirir.", "Bir denge düşse de oyun bitmez. Yalnız son durum önemlidir.", "Dört dengeyi de koruyan en az bir yol her gün vardır.", "Günün ilk denemesi sayılır. Sonraki denemeler alıştırmadır."] },
  life: { art: 84, line: "Kendi karakterinizi yaratın, o yılları yaşayın.",
    text: "Paşa ya da padişah değil, o dönemde yaşayan sıradan bir insansınız. Savaşlar ve kararlar arkada akıp gider. Siz yalnız kendi hayatınıza karar verirsiniz.",
    rules: ["Kadın ya da erkek, Müslüman ya da Hristiyan: Dönemin size bakışı ve önünüze çıkan kapılar buna göre değişir.", "Doğduğunuz yer kaderinizi değiştirir. Sekiz yerin her birinin kendi dostu, göçü ve dönüşü vardır.", "Yüzünüzü, adınızı, evinizi, huyunuzu ve hayalinizi de siz seçersiniz.", "Yüzünüz yıllarla yaşlanır, ifadesi kararlarınıza göre değişir.", "On beş son var. Her birinin aydınlık ve gölgeli bir resmi vardır."] },
  character: { art: 2, line: "Enver Paşa’nın ya da II. Abdülhamid’in yerine geçin.",
    text: "Bu kez devleti değil, bir insanın hayatını yönetirsiniz. Dört denge o kişiye göre değişir. Biri sıfıra inerse hikâye biter." },
  era: { art: 33, line: "Ana Hikâye’nin öncesi ve sonrası." },
  scenario: { art: 3, line: "Tarihin en önemli altı anından birinde başlayın.",
    text: "Seçtiğiniz ana kadar her şey gerçekte olduğu gibi yaşanmış sayılır. Sonrasına siz karar verirsiniz." },
  fog: { art: 19, line: "Sayılar gizli. Hata yapma şansınız az.",
    text: "Ana Hikâye’nin zor hâli. Dengelerin sayısını göremezsiniz. Yalnız “Zayıf”, “Dengeli” ya da “Güçlü” gibi kelimeler görürsünüz.",
    rules: ["Kararlar dengeleri daha çok değiştirir.", "Bir seçeneğin neyi değiştireceği önceden gösterilmez.", "Bir denge sıfıra inerse oyun biter.", "Sona ulaşırsanız finaliniz kaydedilir."] },
  challenge: { art: 20, line: "Ana Hikâye’yi özel bir kuralla oynayın.",
    text: "Bir kural seçin ve oyunu o kurala uyarak bitirin. Kuralı bozarsanız oyun sürer ama başarı kazanamazsınız." },
  trace: { art: 21, line: "Gerçekte hangi karar verildi? Tahmin edin.",
    text: "Her kartta iki seçenek görürsünüz. Biri tarihte gerçekten yapıldı. Hangisi olduğunu bulun, ardından gerçeğini okuyun.",
    rules: ["Sivillerin öldüğü olaylarda tahmin istenmez. Bu kartlar yalnız okunur ve puan vermez."] },
  quiz: { art: 22, line: `${QUIZ_LENGTH} ilginç haber. Hangisi gerçek, hangisi uydurma?`,
    text: `Her turda ${QUIZ_LENGTH} haber gelir. Uydurma diyorsanız sol, gerçek diyorsanız sağ kâğıdı seçin.`,
    rules: ["Her cevaptan sonra doğrusunu okursunuz.", `Toplam ${QUIZ.length} haber var. Görmedikleriniz önce gelir.`] },
  duo: { art: 23, line: "Aynı bilgisayarda iki kişi, iki gizli hedef.",
    text: `İki oyuncu aynı ${DUO_LENGTH} kartı okur ve gizlice oy verir. Herkesin yalnız kendisinin bildiği bir hedefi vardır.`,
    rules: ["Aynı oyu verirseniz karar uygulanır.", "Farklı oy verirseniz son söz hakkı olan oyuncunun kararı uygulanır. Meşruiyet 4 puan düşer ve son söz hakkı diğer oyuncuya geçer.", "Hedefine daha çok yaklaşan kazanır.", "Bir denge sıfıra inerse ikiniz de kaybedersiniz."] }
};

export function createMenus({ el, profile, escapeHTML, showScreen, showModal, start, resume, hasSave, home, isOpen, dress }) {
  let kind = null, choice = null, tab = "endings", fromHome = false;
  const picture = (index, portrait) => `background-image:url(assets/${portrait || (typeof index === "string" ? `${index}.jpg` : `sahne/${index}.jpg`)})`;
  // Portre dosyası pakette yoksa sahne resmi görünür kalır.
  const thumb = (index, portrait) => `<span class="ledger-thumb" style="${picture(index)}" aria-hidden="true">${portrait ? `<img src="assets/${portrait}" alt="" onerror="this.remove()">` : ""}</span>`;
  const people = CHARACTERS, eras = ERAS;
  const finalArt = (campaign, id) => campaign.moods ? `final/${id}-isik` : campaign.finals?.includes(id) ? `final/${id}` : campaign.art;
  const SOON = "Yakında";
  const unlocked = () => VISIBLE_ENDINGS.filter(item => profile.endings[item.id]).length;
  const seenOf = campaign => campaign.endings.filter(item => profile.campaigns[`${campaign.id}.${item.id}`]).length;

  // Seçenekli kiplerde listelenecek satırlar.
  function options(of) {
    const campaign = item => ({ id: item.id, title: item.title, tag: item.years, text: item.tagline, art: item.art, portrait: item.portrait,
      note: `${item.scenes.length} kart · ${item.endings.length} sondan ${seenOf(item)} tanesini gördünüz` });
    if (of === "character") return OPEN_LIST.filter(item => item.kind === of).map(campaign);
    if (of === "scenario") return SCENARIOS.map(item => ({ id: item.id, title: item.title, tag: item.when, text: item.text, art: item.intro.at(-1).art }));
    if (of === "challenge") return CHALLENGES.map(item => ({ id: item.id, title: item.title, text: item.rule, art: item.art, note: profile.badges[item.id] ? `Tamamlandı · ${profile.badges[item.id].first}` : "" }));
    if (of === "trace") return TRACE_BOOKS.map(item => ({ id: item.id, title: item.title, tag: item.years, text: item.text, art: item.art, note: profile.trace[item.id] !== undefined ? `En iyi yüzde ${profile.trace[item.id]}` : "" }));
    return [];
  }

  function status(of) {
    const day = dayNumber();
    if (of === "daily") return profile.daily[day] ? `Bugün ${profile.daily[day].greens}/4` : "Yeni";
    if (of === "era") return SOON;
    if (of === "quiz") return profile.quiz.rounds ? `En iyi ${profile.quiz.best}/10` : "";
    if (of === "challenge") return `${Object.keys(profile.badges).length}/${CHALLENGES.length}`;
    if (of === "character" || of === "life") {
      const list = OPEN_LIST.filter(item => item.kind === of);
      return `${list.reduce((sum, item) => sum + seenOf(item), 0)}/${list.reduce((sum, item) => sum + item.endings.length, 0)} son`;
    }
    return hasSave({ kind: of, id: null }) ? "Devam ediyor" : "";
  }

  function paintHome() {
    const day = dayNumber(), today = profile.daily[day], streak = dailyStreak(profile.daily, day), done = unlocked();
    el["home-daily"].innerHTML = `<span class="home-seal" aria-hidden="true">${day}</span><span class="ledger-copy"><strong>Günlük Kriz</strong><span>${today ? `Bugünkü sonucunuz ${today.greens}/4.${streak > 1 ? ` Üst üste ${streak} gün.` : ""}` : BRIEFS.daily.line}</span></span><span class="ledger-state">${today ? "Tamam" : "Yeni"}</span>`;
    // Açık hikâye büyük karttır; kilitliler altında "Yakında" etiketiyle durur.
    const openTile = item => `<button class="home-lead" data-kind="${item.kind}" data-choice="${item.id}">${thumb(item.art, item.portrait)}<span class="home-lead-copy"><small>${item.years}</small><strong>${item.title}</strong><span>${item.tagline}</span><b>Oyna</b></span></button>`;
    const soonTile = item => `<button class="home-soon" data-soon="${item.title}">${thumb(item.art, item.portrait)}<i>${SOON}</i><strong>${item.title}</strong><small>${item.years}</small></button>`;
    const tiles = list => list.filter(isOpen).map(openTile).join("") + list.filter(item => !isOpen(item)).map(soonTile).join("");
    const { hero } = profile;
    el["home-life"].innerHTML = openTile(HAYAT) + `<button class="home-hero" data-dress><img alt=""><span><strong>${hero ? escapeHTML(hero.name) : "Yüzünüzü çizin"}</strong><small>${hero ? "Adınızı ve görünümünüzü değiştirin" : "Kendi Hayatınız’ı bu yüzle oynarsınız"}</small></span></button>`;
    faceURL(hero?.face || defaultFace(hero?.sex), { mood: hero?.habit, zoom: 1.3 }, 200).then(url => { el["home-life"].querySelector("[data-dress] img").src = url; });
    el["home-people"].innerHTML = tiles(people);
    el["home-eras"].innerHTML = tiles(eras);
    el["home-modes-note"].textContent = "Zor Mod, Meydan Okumalar, İki Kişilik ve fazlası";
    el["ending-count"].textContent = `${VISIBLE_ENDINGS.length} finalin ${done} tanesini gördünüz`;
    el["home-progress"].style.setProperty("--done", done / VISIBLE_ENDINGS.length);
  }

  function openFromHome(event) {
    if (event.target.closest("[data-dress]")) { dress(home); return; }
    const soon = event.target.closest("[data-soon]"), tile = event.target.closest("[data-kind]");
    if (soon) showSoon(soon.dataset.soon);
    if (tile) openBrief(tile.dataset.kind, tile.dataset.choice, true);
  }

  function showSoon(title) {
    showModal(`<p class="eyebrow">${SOON}</p><h2>${escapeHTML(title)}</h2><p>Bu hikâye henüz açık değil. Üzerinde çalışıyoruz.</p><p>Şimdilik Ana Hikâye’yi, Kendi Hayatınız’ı, Enver’in ve II. Abdülhamid’in hikâyelerini, bir de Oyun Modları’nı oynayabilirsiniz.</p>`);
  }

  function openModes() {
    el["modes-list"].innerHTML = SECTIONS.map(section => `<h3>${section.title}</h3>${section.kinds.map(of => `<button class="ledger-row${of === "era" ? " soon" : ""}" data-kind="${of}">${thumb(BRIEFS[of].art)}<span class="ledger-copy"><strong>${MODES[of].title}</strong><span>${BRIEFS[of].line}</span></span><span class="ledger-state">${status(of)}</span></button>`).join("")}`).join("");
    showScreen("modes");
  }

  function openBrief(of, wanted = null, home = false) {
    if (of === "era") { showSoon(MODES.era.title); return; }
    kind = of;
    fromHome = home;
    const list = options(of), brief = BRIEFS[of];
    if (of === "life") wanted = HAYAT.id;
    choice = wanted || (list.length ? (list.find(item => hasSave({ kind, id: item.id })) || list[0]).id : null);
    const day = dayNumber(), streak = dailyStreak(profile.daily, day);
    const record = of === "daily" ? `<p class="brief-record">Kriz No ${day}${profile.daily[day] ? ` · Bugünkü sonuç ${profile.daily[day].greens}/4` : ""}${streak ? ` · Üst üste ${streak} gün` : ""}</p>` : "";
    el["brief-title"].textContent = MODES[of].title;
    el["brief-body"].innerHTML = `<div class="brief-art" style="${picture(brief.art)}" aria-hidden="true"></div><p class="brief-text">${brief.text}</p>${record}${of === "life" && profile.hero ? heroCard(profile.hero) : ""}`
      + (brief.rules ? `<ul class="brief-rules">${brief.rules.map(rule => `<li>${rule}</li>`).join("")}</ul>` : "")
      + (list.length ? `<div class="brief-options" role="group" aria-label="Seçenekler">${list.map(item => `<button class="ledger-row" data-choice="${item.id}">${item.art !== undefined ? thumb(item.art, item.portrait) : ""}<span class="ledger-copy">${item.tag ? `<small>${item.tag}</small>` : ""}<strong>${item.title}</strong><span>${item.text}</span>${item.note ? `<em>${item.note}</em>` : ""}</span></button>`).join("")}</div>` : "");
    el["brief-body"].scrollTop = 0;
    const face = el["brief-body"].querySelector(".hero-card img");
    if (face) faceURL(profile.hero.face || defaultFace(profile.hero.sex), { mood: profile.hero.habit }, 240).then(url => { face.src = url; });
    paintChoice();
    showScreen("brief");
  }

  const heroCard = hero => `<button class="hero-card" data-dress><img alt=""><span><strong>${escapeHTML(hero.name)}</strong><span>${ORIGINS[hero.origin].name} · ${FAITHS[hero.faith === "h" ? "h" : "m"].name} · ${HABITS[hero.habit].name}</span><span>Hayali: ${DREAMS[hero.dream].name.toLocaleLowerCase("tr-TR")}</span><small>Görünümü değiştirin</small></span></button>`;

  function paintChoice() {
    for (const button of el["brief-body"].querySelectorAll("[data-choice]")) button.setAttribute("aria-pressed", String(button.dataset.choice === choice));
    const saved = hasSave({ kind, id: choice });
    el["brief-resume"].hidden = !saved;
    el["brief-start"].textContent = kind === "life" ? saved || profile.hero ? "Yeni bir hayat" : "Karakterinizi yaratın" : saved ? "Baştan başla" : kind === "daily" && profile.daily[dayNumber()] ? "Alıştırma yap" : "Oyna";
  }

  const locked = item => `<div class="ledger-row locked"><span class="ledger-copy"><strong>Henüz görmediniz</strong><span>İpucu: ${item.hint}</span></span></div>`;
  const open = (item, data, key, art = endingArt(item.id)) => `<button class="ledger-row" data-ending="${key}">${thumb(art)}<span class="ledger-copy"><strong>${item.title}</strong><span>${item.subtitle}</span></span><span class="ledger-state">${data.count} kez</span></button>`;

  function openArchive(next = tab) {
    tab = next;
    const total = OPEN_LIST.reduce((sum, item) => sum + item.endings.length, 0), seen = OPEN_LIST.reduce((sum, item) => sum + seenOf(item), 0);
    const tabs = [["endings", `Finaller ${unlocked()}/${VISIBLE_ENDINGS.length}`], ["campaigns", `Hikâyeler ${seen}/${total}`], ["badges", `Başarılar ${Object.keys(profile.badges).length}/${CHALLENGES.length}`]];
    el["archive-tabs"].innerHTML = tabs.map(([id, label]) => `<button data-tab="${id}" aria-pressed="${id === tab}">${label}</button>`).join("");
    const heading = (title, done, count) => `<h3>${title} <span>${done} / ${count}</span></h3>`;
    let html = "";
    if (tab === "endings") html = ENDING_GROUPS.map(([id, title]) => {
      const list = VISIBLE_ENDINGS.filter(item => item.group === id);
      return heading(title, list.filter(item => profile.endings[item.id]).length, list.length) + list.map(item => profile.endings[item.id] ? open(item, profile.endings[item.id], item.id) : locked(item)).join("");
    }).join("");
    if (tab === "campaigns") html = OPEN_LIST.map(campaign => heading(campaign.title, seenOf(campaign), campaign.endings.length)
      + campaign.endings.map(item => { const key = `${campaign.id}.${item.id}`; return profile.campaigns[key] ? open(item, profile.campaigns[key], key, finalArt(campaign, item.id)) : locked(item); }).join("")).join("");
    if (tab === "badges") html = CHALLENGES.map(item => `<div class="ledger-row ${profile.badges[item.id] ? "" : "locked"}">${thumb(item.art)}<span class="ledger-copy"><strong>${item.title}</strong><span>${item.rule}</span></span><span class="ledger-state">${profile.badges[item.id] ? profile.badges[item.id].first : ""}</span></div>`).join("");
    el["archive-body"].innerHTML = html;
    el["archive-body"].scrollTop = 0;
    if (el.archive.hidden) showScreen("archive");
  }

  function showEnding(key) {
    const [campaignId, endingId] = key.split(".");
    const campaign = endingId && OPEN_LIST.find(item => item.id === campaignId);
    const item = campaign ? campaign.endings.find(end => end.id === endingId) : VISIBLE_ENDINGS.find(end => end.id === key);
    const data = campaign ? profile.campaigns[key] : profile.endings[key];
    const body = item.body[0].toLocaleUpperCase("tr-TR") + item.body.slice(1);
    showModal(`<div class="brief-art" style="${picture(campaign ? finalArt(campaign, item.id) : endingArt(item.id))}" aria-hidden="true"></div><p class="eyebrow">${escapeHTML(item.subtitle || "Ana Hikâye")}</p><h2>${escapeHTML(item.title)}</h2><p>${escapeHTML(body)}</p><p><small>İlk kez ${escapeHTML(data.first)} · Toplam ${data.count} kez</small></p>`);
  }

  el["modes-btn"].addEventListener("click", openModes);
  el["archive-btn"].addEventListener("click", () => openArchive());
  el["modes-back"].addEventListener("click", home);
  el["archive-back"].addEventListener("click", home);
  el["brief-back"].addEventListener("click", () => fromHome ? home() : openModes());
  el["home-life"].addEventListener("click", openFromHome);
  el["home-people"].addEventListener("click", openFromHome);
  el["home-eras"].addEventListener("click", openFromHome);
  el["home-daily"].addEventListener("click", () => openBrief("daily", null, true));
  el["modes-list"].addEventListener("click", event => { const row = event.target.closest("[data-kind]"); if (row) openBrief(row.dataset.kind); });
  el["brief-body"].addEventListener("click", event => { if (event.target.closest("[data-dress]")) { const from = fromHome; dress(() => openBrief("life", null, from)); return; } const row = event.target.closest("[data-choice]"); if (row) { choice = row.dataset.choice; paintChoice(); } });
  el["brief-start"].addEventListener("click", () => start({ kind, id: choice }));
  el["brief-resume"].addEventListener("click", () => resume({ kind, id: choice }));
  el["archive-tabs"].addEventListener("click", event => { const button = event.target.closest("[data-tab]"); if (button) openArchive(button.dataset.tab); });
  el["archive-body"].addEventListener("click", event => { const row = event.target.closest("[data-ending]"); if (row) showEnding(row.dataset.ending); });

  return { openModes, openBrief, openArchive, unlocked, paintHome, thumb };
}
