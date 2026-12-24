// Masaüstüne özel davranışlar. app.js'ten önce çalışır; ortak oyun koduna dokunmaz.
(() => {
  if (!window.masaustu) return; // Web sürümünde telefon ekranı: ortak tasarım kullanılır.
  const kabuk = window.masaustu, bul = id => document.getElementById(id);
  document.documentElement.classList.add("native-app", "masaustu");

  // Kayıt: oyun tarayıcı deposuna yazar, burası her değişikliği dosyaya geçirir.
  const kayit = kabuk.oku();
  if (kayit) { localStorage.clear(); Object.entries(kayit).forEach(([ad, deger]) => localStorage.setItem(ad, deger)); }
  let bekleyen = null, izle = null;
  const bosalt = () => { if (bekleyen === null) return; clearTimeout(bekleyen); bekleyen = null; kabuk.yaz({ ...localStorage }); };
  for (const ad of ["setItem", "removeItem", "clear"]) {
    const asil = Storage.prototype[ad];
    Storage.prototype[ad] = function (...deger) { asil.apply(this, deger); if (this === localStorage) { if (ad === "setItem") izle?.(...deger); clearTimeout(bekleyen); bekleyen = setTimeout(bosalt, 250); } };
  }
  addEventListener("pagehide", bosalt);
  addEventListener("blur", bosalt);

  // Metinler: dokunma yerine tuş.
  bul("home-enter").querySelector("span").textContent = "Başlamak için bir tuşa basın";
  document.body.insertAdjacentHTML("beforeend", `<dialog id="m-tus-kutu" class="modal"><div class="modal-inner"><h2>Tuşlar</h2><dl class="m-tuslar">
    <div><dt>← →</dt><dd>Kararı seçer. Aynı tuşa bir daha basınca karar verilir.</dd></div>
    <div><dt>↑ ↓</dt><dd>Menüde gezinir, uzun metni kaydırır.</dd></div>
    <div><dt>Enter</dt><dd>Seçili düğmeye basar.</dd></div>
    <div><dt>T</dt><dd>Tarihçeyi açar.</dd></div>
    <div><dt>K</dt><dd>Verdiğiniz kararları gösterir.</dd></div>
    <div><dt>M</dt><dd>Sesi kapatır ya da açar.</dd></div>
    <div><dt>Esc</dt><dd>Geri döner.</dd></div>
    <div><dt>F11</dt><dd>Tam ekranı açar ya da kapatır.</dd></div></dl><button class="button primary">Tamam</button></div></dialog>`);
  bul("m-tus-kutu").querySelector("button").onclick = () => bul("m-tus-kutu").close();

  // Hangi ekranın açık olduğu CSS'e bildirilir.
  const ekran = () => document.querySelector(".screen:not([hidden])");
  const kacis = metin => String(metin ?? "").replace(/[&<>"]/g, k => `&#${k.charCodeAt(0)};`);
  const oynat = (dugum, sinif) => { dugum.classList.remove(sinif); void dugum.offsetWidth; dugum.classList.add(sinif); };

  // ---------- Ana menü ----------
  // Düğmeler oyunun kendi (gizli) menü düğmelerine basar; metin ve ilerleme de oradan okunur.
  const intro = bul("intro");
  intro.insertAdjacentHTML("beforeend", `<nav class="m-menu" aria-label="Ana menü"></nav><article class="m-bilgi" aria-live="polite"></article><p class="m-ipucu">↑ ↓ seç · Enter aç · F11 tam ekran</p>`);
  const menu = intro.querySelector(".m-menu"), bilgi = intro.querySelector(".m-bilgi");
  let tamEkran = false, ogeler = [], sonSecim = 0;
  const yazi = (kok, secici) => kok?.querySelector(secici)?.textContent.trim() || "";
  const resim = kok => { const kare = kok?.querySelector(".ledger-thumb"), portre = kare?.querySelector("img"); return portre ? `url("${portre.getAttribute("src")}")` : kare?.style.backgroundImage || ""; };
  const sahne = no => `url("assets/sahne/${no}.jpg")`;

  function menuKur() {
    const devam = bul("continue-btn"), yeni = bul("start-btn"), gunluk = bul("home-daily"), hayat = document.querySelector("#home-life .home-lead"), yuz = document.querySelector("#home-life .home-hero");
    const kart = (kok, ek = {}) => ({ ust: yazi(kok, "small"), ad: yazi(kok, "strong"), metin: yazi(kok, ".home-lead-copy > span, .home-file-copy > span"), foto: resim(kok), bas: () => kok.click(), ...ek });
    const yakinda = [...document.querySelectorAll(".home-soon")];
    ogeler = [
      !devam.hidden && kart(devam, { etiket: "Devam et", sinif: "ilk", arka: canli.donem(+(yazi(devam, "small").match(/\b(18|19)\d\d\b/)?.[0] || 1908)) }),
      devam.hidden ? kart(yeni, { etiket: "Ana Hikâye", sinif: "ilk" }) : { etiket: "Ana Hikâye: yeni oyun", ust: "1908’den 1925’e", ad: "Ana Hikâye", metin: "Osmanlı’nın son yıllarında ülkeyi siz yönetin. Yeni oyun, süren oyununuzun yerine geçer; önce size sorulur.", foto: sahne(7), bas: () => yeni.click() },
      kart(hayat, { etiket: "Kendi Hayatınız", arka: "hayat" }),
      ...[...document.querySelectorAll("#home-people .home-lead")].map(kok => kart(kok, { etiket: yazi(kok, "strong"), arka: kok.dataset.choice })),
      { etiket: "Günlük Kriz", yan: yazi(gunluk, ".ledger-state"), ust: "Bugün", ad: "Günlük Kriz", metin: yazi(gunluk, ".ledger-copy > span"), foto: sahne(18), bas: () => gunluk.click() },
      { etiket: "Oyun Modları", ust: "On farklı oyun", ad: "Oyun Modları", metin: yazi(bul("modes-btn"), "span"), foto: sahne(23), bas: () => bul("modes-btn").click() },
      { etiket: "Finaller", yan: `${bul("ending-count").textContent.match(/(\d+) tanesini/)?.[1] || 0} / ${parseInt(bul("ending-count").textContent) || ""}`, ust: "Koleksiyonunuz", ad: "Finaller", metin: `${bul("ending-count").textContent}. Hikâyelerin sonları ve başarılar da burada.`, foto: sahne(6), bas: () => bul("archive-btn").click() },
      null,
      { etiket: "Karakterinizin yüzü", sinif: "alt", ust: "Kendi Hayatınız", ad: yazi(yuz, "strong"), metin: `${yazi(yuz, "small")}.`, foto: () => `url("${yuz.querySelector("img").src}")`, bas: () => yuz.click() },
      yakinda.length && { etiket: "Yakında", sinif: "alt", ust: "Üzerinde çalışıyoruz", ad: "Yakında", metin: `${yakinda.map(kok => yazi(kok, "strong")).join(", ")}.`, foto: resim(yakinda[0]), bas: () => yakinda[0].click() },
      { etiket: "Tarihsel yaklaşım", sinif: "alt", ust: "Oyun hakkında", ad: "Ne gerçek, ne hayal?", metin: "Kişiler ve büyük olaylar gerçek. Sizin kararlarınızla değişen kısım hayal ürünü.", foto: sahne(21), bas: () => bul("sources-btn").click() },
      { etiket: tamEkran ? "Pencereye geç" : "Tam ekrana geç", sinif: "alt", ust: "Ayar", ad: "Ekran", metin: `Oyun şu an ${tamEkran ? "tam ekranda" : "pencerede"}. F11 tuşu da aynı işi yapar.`, foto: sahne(22), bas: kabuk.tamEkran },
      { etiket: "Ses", sinif: "alt", ust: "Ayar", ad: "Ses", metin: "Müzik, ortam ve efektler ayrı ayrı ayarlanır. M tuşu bütün sesleri kapatır ve açar.", foto: sahne(9), bas: () => window.ses?.ac() },
      { etiket: "Tuşlar", sinif: "alt", ust: "Yardım", ad: "Tuşlar", metin: "Oyunun tamamı klavyeyle ya da fareyle oynanır.", foto: sahne(2), bas: () => bul("m-tus-kutu").showModal() },
      kabuk.magaza && { etiket: "iPhone’da oynayın", sinif: "alt", ust: "App Store", ad: "Miras cebinizde", metin: "Oyunun iPhone sürümü App Store’da. Sayfa yeni sekmede açılır.", foto: sahne(12), bas: () => open(kabuk.magaza, "_blank", "noopener") },
      kabuk.cik && { etiket: "Oyundan çık", sinif: "alt", ust: "", ad: "Oyundan çık", metin: "Oyununuz kendiliğinden kaydedilir. Kaldığınız yerden devam edersiniz.", foto: sahne(11), bas: () => { bosalt(); kabuk.cik(); } }
    ].filter(oge => oge !== false && oge !== 0 && oge !== undefined);
    const odakta = menu.contains(document.activeElement);
    menu.innerHTML = ogeler.map((oge, no) => oge ? `<button data-no="${no}" class="${oge.sinif || ""}"><span>${kacis(oge.etiket)}</span>${oge.yan ? `<small>${kacis(oge.yan)}</small>` : ""}</button>` : "<hr>").join("");
    sec(ogeler[sonSecim] ? sonSecim : 0, odakta);
  }
  function sec(no, odakla) {
    const oge = ogeler[no], dugme = menu.querySelector(`[data-no="${no}"]`);
    if (!oge || !dugme) return;
    const ayni = sonSecim === no && bilgi.dataset.ad === oge.etiket;
    sonSecim = no;
    menu.querySelectorAll(".secili").forEach(d => d.classList.remove("secili"));
    dugme.classList.add("secili");
    canli.manzara(oge.arka || "liman");
    if (odakla) dugme.focus({ preventScroll: true });
    const foto = typeof oge.foto === "function" ? oge.foto() : oge.foto;
    bilgi.dataset.ad = oge.etiket;
    bilgi.innerHTML = `<i class="m-foto"></i><div>${oge.ust ? `<small>${kacis(oge.ust)}</small>` : ""}<h2>${kacis(oge.ad)}</h2><p>${kacis(oge.metin)}</p></div>`;
    bilgi.querySelector(".m-foto").style.backgroundImage = foto;
    if (!ayni) oynat(bilgi, "degisti");
  }
  menu.addEventListener("mouseover", olay => { const d = olay.target.closest("button"); if (d && +d.dataset.no !== sonSecim) sec(+d.dataset.no, true); });
  menu.addEventListener("focusin", olay => { if (+olay.target.dataset.no !== sonSecim) sec(+olay.target.dataset.no); });
  menu.addEventListener("click", olay => { const d = olay.target.closest("button"); if (d) ogeler[+d.dataset.no].bas(); });
  canli.manzara("liman");
  let kurulacak = 0;
  const menuIste = () => { cancelAnimationFrame(kurulacak); kurulacak = requestAnimationFrame(menuKur); };
  new MutationObserver(menuIste).observe(bul("home-menu"), { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "src"] });
  kabuk.tamEkranDegisti(acik => { tamEkran = acik; menuIste(); });

  // ---------- Çalışma masası ----------
  const oyun = bul("game"), DENGE = 4;
  oyun.insertAdjacentHTML("beforeend", `<aside class="m-defter" aria-label="Son kararlarınız"><h3>Karar Defteri</h3><ol></ol></aside><div class="m-gostergeler" aria-hidden="true">${Array.from({ length: DENGE }, () => `<div class="m-gosterge"><div><svg viewBox="0 0 120 66">${kadran()}<g class="hayalet"><path d="M60 58V16" stroke="#1d5f86" stroke-width="2.6" stroke-dasharray="3 2.4"/></g><g class="ibre"><path d="M58.4 60 60 12l1.6 48z" fill="#1b130a"/><path d="M58.9 40h2.2L60 12z" fill="#a22f28"/></g><circle cx="60" cy="58" r="5" fill="#8a6528" stroke="#3a280b"/></svg><i class="fark"></i><footer><span></span><b></b></footer></div></div>`).join("")}</div>`);
  function kadran() {
    const nokta = (deger, r) => { const a = (deger * 1.6 - 80) * Math.PI / 180; return `${(60 + r * Math.sin(a)).toFixed(2)} ${(58 - r * Math.cos(a)).toFixed(2)}`; };
    const yay = (a, b, renk) => `<path d="M${nokta(a, 46)}A46 46 0 0 1 ${nokta(b, 46)}" fill="none" stroke="${renk}" stroke-width="5"/>`;
    return yay(0, 20, "#a5332b") + yay(20, 35, "#c9963c") + yay(35, 68, "#2f7560") + yay(68, 80, "#c9963c") + yay(80, 100, "#a5332b")
      + Array.from({ length: 21 }, (_, i) => `<path d="M${nokta(i * 5, 42)}L${nokta(i * 5, i % 5 ? 39 : 35)}" stroke="#3a2c14" stroke-width="${i % 5 ? .7 : 1.4}"/>`).join("");
  }
  const kadranlar = [...oyun.querySelectorAll(".m-gosterge")];
  function gostergeler() {
    [...bul("meters").querySelectorAll(".meter")].forEach((olcu, no) => {
      const k = kadranlar[no];
      if (!k) return;
      const sis = olcu.classList.contains("fog"), fark = parseInt((yazi(olcu, ".meter-delta:not(.empty)").match(/[+-]?\d+/) || [0])[0], 10) || 0;
      const deger = sis ? parseFloat(olcu.querySelector(".meter-fill").style.width) - 10 : parseInt(yazi(olcu, ".meter-current"), 10);
      k.className = `m-gosterge ${olcu.classList.contains("danger") ? "danger" : ""} ${fark ? "oynar" : ""} ${fark < 0 ? "iner" : ""}`;
      k.style.setProperty("--v", deger);
      k.style.setProperty("--y", Math.max(0, Math.min(100, deger + fark)));
      k.querySelector("footer span").textContent = yazi(olcu, ".meter-label > span");
      k.querySelector("footer b").textContent = sis ? yazi(olcu, ".meter-word") : deger;
      k.querySelector(".fark").textContent = fark > 0 ? `+${fark}` : fark || "";
    });
  }
  new MutationObserver(gostergeler).observe(bul("meters"), { childList: true });

  // Defter, oyunun kendi kaydından okunur.
  let gecmis = [], defterBoyu = 0;
  function defter() {
    const son = gecmis.slice(-6).reverse(), yeni = gecmis.length > defterBoyu;
    defterBoyu = gecmis.length;
    oyun.querySelector(".m-defter ol").innerHTML = son.length
      ? son.map((k, i) => `<li class="${yeni && !i ? "yeni" : ""}"><time>${kacis(k.date)}</time><strong>${kacis(k.choice)}</strong><span>${kacis(k.consequence)}</span></li>`).join("")
      : `<li class="bos">Verdiğiniz kararlar ve sonuçları buraya yazılacak.</li>`;
  }
  izle = (ad, deger) => {
    if (!ad.startsWith("miras.") || ad.includes("profile")) return;
    try { const kayitli = JSON.parse(deger); if (Array.isArray(kayitli?.history)) { gecmis = kayitli.history; defter(); } } catch { /* Başka biçimde kayıt; defter değişmez. */ }
  };
  // Sonuç zaten deftere yazıldıysa ayrıca bildirim çıkmaz.
  new MutationObserver(() => { const kutu = bul("toast"); if (!kutu.hidden && gecmis.at(-1)?.consequence === kutu.textContent) kutu.hidden = true; }).observe(bul("toast"), { childList: true, attributes: true, attributeFilter: ["hidden"] });
  new MutationObserver(() => oynat(bul("decision-card"), "geldi")).observe(bul("card-title"), { childList: true });
  new MutationObserver(() => oynat(bul("prologue-card"), "geldi")).observe(bul("prologue-title"), { childList: true });

  const ekranDegisti = () => {
    const id = ekran()?.id;
    if (document.documentElement.dataset.ekran === id) return;
    document.documentElement.dataset.ekran = id;
    if (id === "intro" && intro.dataset.stage === "menu") requestAnimationFrame(() => { menuKur(); sec(sonSecim, true); });
  };
  const gozcu = new MutationObserver(ekranDegisti);
  document.querySelectorAll(".screen").forEach(e => gozcu.observe(e, { attributes: true, attributeFilter: ["hidden"] }));
  new MutationObserver(() => { if (intro.dataset.stage === "menu") requestAnimationFrame(() => { menuKur(); sec(sonSecim, true); }); }).observe(intro, { attributes: true, attributeFilter: ["data-stage"] });
  ekranDegisti();

  // Klavye
  const GERI = { game: "menu-btn", modes: "modes-back", brief: "brief-back", creator: "creator-back", archive: "archive-back", ending: "ending-menu-btn", prologue: "prologue-prev" };
  let hazir = null; // İlk basış seçer, ikincisi karar verir. Kart değişince seçim düşer.
  const kartAdi = () => bul("card-title").textContent + bul("turn").textContent;
  const birak = () => { hazir = null; document.activeElement?.blur(); };
  for (const id of ["left-btn", "right-btn"]) bul(id).addEventListener("click", birak);
  function karar(id) {
    const dugme = bul(id);
    if (dugme.disabled) return;
    if (hazir === id + kartAdi() && document.activeElement === dugme) { dugme.click(); return; }
    dugme.blur();
    dugme.focus({ focusVisible: true });
    hazir = id + kartAdi();
  }
  function gez(yon, kok) {
    const liste = [...kok.querySelectorAll("button, a[href], input, [role=button]")].filter(e => !e.disabled && e.checkVisibility({ visibilityProperty: true }) && !e.closest("[inert]"));
    if (!liste.length) return;
    const yer = liste.indexOf(document.activeElement);
    const sonraki = liste[yer < 0 ? (yon > 0 ? 0 : liste.length - 1) : kok === menu ? (yer + yon + liste.length) % liste.length : Math.max(0, Math.min(liste.length - 1, yer + yon))];
    sonraki.focus({ focusVisible: true, preventScroll: true });
    sonraki.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  addEventListener("keydown", olay => {
    if (olay.ctrlKey || olay.metaKey || olay.altKey) return;
    const yaziyor = olay.target.matches?.("input, textarea"), tus = olay.key.length === 1 ? olay.key.toLocaleLowerCase("tr") : olay.key;
    const kutu = document.querySelector("dialog[open]"), acik = ekran()?.id;
    const tut = () => { olay.preventDefault(); olay.stopImmediatePropagation(); };
    if (yaziyor && tus !== "Escape") return;
    if (kutu) {
      if (olay.target.type === "range") return; // Ok tuşları ses düzeyini değiştirir.
      const govde = kutu.querySelector(".modal-inner, .curtain-inner");
      if (tus === "ArrowDown" || tus === "ArrowUp") { tut(); govde.scrollBy({ top: tus === "ArrowDown" ? 120 : -120, behavior: "smooth" }); }
      return;
    }
    if (acik === "intro" && !bul("home-enter").hidden) { if (!olay.repeat && !["Shift", "Tab", "CapsLock", "F11"].includes(tus)) { tut(); bul("home-enter").click(); } return; }
    const yon = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 }[tus];
    if (yon && acik === "game") { tut(); if (!olay.repeat) karar(yon < 0 ? "left-btn" : "right-btn"); return; }
    if (yon && acik === "prologue") { tut(); if (!olay.repeat) bul(yon < 0 ? "prologue-prev" : "prologue-next").click(); return; }
    if (tus === "Enter" && acik === "prologue" && !olay.target.matches("button")) { tut(); bul("prologue-next").click(); return; }
    if (tus === "ArrowDown" || tus === "ArrowUp") {
      tut();
      const adim = tus === "ArrowDown" ? 1 : -1;
      if (acik === "game") document.querySelector(".card-copy").scrollBy({ top: adim * 90, behavior: "smooth" });
      else if (acik === "ending") bul("ending").scrollBy({ top: adim * 160, behavior: "smooth" });
      else if (acik !== "prologue") gez(adim, acik === "intro" ? menu : ekran());
      return;
    }
    if (olay.repeat) return;
    if (acik === "game" && tus === "t") { tut(); bul("note-btn").click(); }
    else if (acik === "game" && tus === "k") { tut(); bul("history-btn").click(); }
    else if (tus === "Escape" && GERI[acik]) { tut(); bul(GERI[acik]).click(); }
  }, true);
  addEventListener("contextmenu", olay => olay.preventDefault());
  addEventListener("dragstart", olay => olay.preventDefault());
})();
