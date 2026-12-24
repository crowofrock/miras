// Oyunun sesi: müzik, ortam, efekt. Yalnız ekrana bakar; ortak oyun koduna dokunmaz. Bilgisayarda masaustu.js'ten sonra yüklenir (ayar, kayıtla birlikte gelir).
window.ses = (() => {
  const Baglam = window.AudioContext || window.webkitAudioContext;
  if (!Baglam) return null;
  const bul = id => document.getElementById(id), kok = document.documentElement, AD = "miras.ses";
  const ayar = { muzik: 70, ortam: 60, efekt: 75, kapali: false };
  try { Object.assign(ayar, JSON.parse(localStorage.getItem(AD))); } catch { /* Bozuk ayar yerine varsayılan kullanılır. */ }

  // ---------- Hangi sahnede ne çalar: [müzik, ortam] ----------
  const BOLUM = {
    "MEŞRUTİYET": ["mesrutiyet", "bahar"], "BALKANLAR": ["balkanlar", "ruzgar"], "TARAFSIZLIK": ["tarafsizlik", "deniz"], "DÜNYA SAVAŞI": ["savas", "cephe"], "MİLLÎ MÜCADELE": ["mucadele", "ruzgar"], "CUMHURİYET": ["cumhuriyet", "bahar"],
    "HÜRRİYET": ["mesrutiyet", "bahar"], "YÜKSELİŞ": ["enver", "gece"], "SAVAŞ YILLARI": ["savas", "ruzgar"], "SÜRGÜN": ["balkanlar", "deniz"],
    "TAHTA ÇIKIŞ": ["abdulhamid", "yagmur"], "YILDIZ YILLARI": ["abdulhamid", "gece"], "FIRTINALI YILLAR": ["tarafsizlik", "yagmur"], "SÜRGÜN VE DÖNÜŞ": ["hayat2", "deniz"],
    "ÇOCUKLUK": ["hayat", "bahar"], "GENÇLİK": ["mesrutiyet", "gece"], "SAVAŞ": ["savas", "cephe"], "İŞGAL VE KURTULUŞ": ["mucadele", "ruzgar"], "SON SAYFA": ["hayat2", "ates"]
  };
  const MENU_ORTAM = { liman: "deniz", hayat: "bahar", enver: "ruzgar", abdulhamid: "yagmur", balkanlar: "ruzgar", savas: "cephe", mucadele: "ruzgar", mesrutiyet: "bahar", cumhuriyet: "bahar" };

  // ---------- Çalar ----------
  let c = null, yol = {};
  const bellek = new Map(), seviye = yuzde => (yuzde / 100) ** 1.6;
  function kur() {
    if (c) return;
    if (navigator.audioSession) navigator.audioSession.type = "ambient"; // iPhone: sessiz düğmesine uyar, kullanıcının kendi müziğini kesmez.
    try { c = new Baglam(window.masaustu ? {} : { sampleRate: 32000 }); } catch { c = new Baglam(); } // Telefonda açılan parça üçte bir daha az bellek tutar.
    const son = c.createDynamicsCompressor();
    Object.assign(son.threshold, { value: -8 }); son.knee.value = 6; son.ratio.value = 12; son.attack.value = .003; son.release.value = .2;
    yol.ana = c.createGain(); yol.ana.connect(son); son.connect(c.destination);
    for (const ad of ["muzik", "ortam", "efekt"]) { yol[ad] = c.createGain(); yol[ad].connect(yol.ana); }
    uygula(0);
  }
  function uygula(sure = .15) {
    if (!c) return;
    yol.ana.gain.setTargetAtTime(ayar.kapali ? 0 : 1, c.currentTime, sure);
    for (const ad of ["muzik", "ortam", "efekt"]) yol[ad].gain.setTargetAtTime(seviye(ayar[ad]), c.currentTime, sure);
  }
  // Uzun sesler açılınca çok yer tutar: yalnız çalanlar ve efektler bellekte kalır.
  function getir(ad, kalsin) {
    if (bellek.has(ad)) return bellek.get(ad);
    const is = fetch(`ses/${ad}.mp3`).then(y => { if (!y.ok) throw new Error(ad); return y.arrayBuffer(); }).then(veri => new Promise((tamam, hata) => c.decodeAudioData(veri, tamam, hata)));
    is.catch(() => bellek.delete(ad));
    if (kalsin) bellek.set(ad, is);
    return is;
  }
  function cal(ad, guc = 1, hiz = 1) {
    if (!c || ayar.kapali || c.state !== "running") return;
    getir(ad, true).then(ses => { const k = c.createBufferSource(), g = c.createGain(); k.buffer = ses; k.playbackRate.value = hiz; g.gain.value = guc; k.connect(g).connect(yol.efekt); k.start(); }).catch(() => {});
  }
  // Bir kanal: yeni ses eskisinin yerine yavaşça geçer.
  function kanal(yer, baslat, gecis) {
    let simdiki = null, calan = null;
    const gec = ad => {
      if (!c || simdiki === ad) return;
      simdiki = gec.ad = ad;
      const eski = calan;
      calan = null;
      if (eski) { eski.bitti = true; clearTimeout(eski.saat); eski.g.gain.cancelScheduledValues(c.currentTime); eski.g.gain.setTargetAtTime(0, c.currentTime, gecis / 3); const k = eski.k; setTimeout(() => { try { k?.stop(); } catch { /* zaten durmuş */ } }, gecis * 1600); }
      if (!ad) return;
      const yeni = calan = { g: c.createGain(), k: null, bitti: false, saat: 0 };
      yeni.g.gain.value = 0; yeni.g.gain.setTargetAtTime(1, c.currentTime + .05, gecis / 3); yeni.g.connect(yol[yer]);
      baslat(ad, yeni);
    };
    return gec;
  }
  const ortam = kanal("ortam", (ad, x) => getir(ad).then(ses => {
    if (x.bitti) return;
    // Dosyanın iki ucunda birer saniye pay var; döngü aradaki 40 saniyedir, ek yeri duyulmaz.
    x.k = c.createBufferSource(); x.k.buffer = ses; x.k.loop = true; x.k.loopStart = 1; x.k.loopEnd = 41; x.k.connect(x.g); x.k.start(0, 1 + Math.random() * 39);
  }).catch(() => {}), 3);
  // Her parçanın iki yorumu var: 1 klarnet ve piyano, 2 yalnız piyano. Müzik bitince ortam sesi bir süre yalnız kalır, sonra öteki yorum başlar.
  const muzik = kanal("muzik", (ad, x) => {
    const calis = no => getir(`${ad}-${no}`).then(ses => {
      if (x.bitti) return;
      x.k = c.createBufferSource(); x.k.buffer = ses; x.k.connect(x.g); x.k.start();
      x.k.onended = () => { if (!x.bitti) x.saat = setTimeout(() => calis(3 - no), 9000); };
    }).catch(() => {});
    calis(1);
  }, 2.6);

  // ---------- Sahneyi izle ----------
  const ekran = () => document.querySelector(".screen:not([hidden])")?.id;
  function sahne() {
    if (!c) return;
    const e = ekran();
    if (e === "game") { const [m, o] = BOLUM[bul("chapter").textContent] || ["tarafsizlik", "gece"]; muzik(m); ortam(o); }
    else if (e === "ending") {
      const deger = bul("ending-meters").hidden ? [] : [...bul("ending-meters").querySelectorAll("strong")].map(d => +d.textContent);
      const kotu = deger.length && (Math.min(...deger) <= 8 || deger.reduce((a, b) => a + b, 0) / deger.length < 36);
      muzik(kotu ? "final_kotu" : "final_iyi"); ortam(kotu ? "ruzgar" : "ates");
    }
    else if (e === "prologue") ortam("gece");
    else { muzik("liman"); ortam(e === "intro" ? MENU_ORTAM[kok.dataset.manzara] || "deniz" : "deniz"); }
  }
  let sirada = 0;
  const sahneIste = (sure = 60) => { clearTimeout(sirada); sirada = setTimeout(sahne, sure); };
  const izle = (hedef, is, secenek) => { if (hedef) new MutationObserver(is).observe(hedef, secenek); };
  document.querySelectorAll(".screen").forEach(e => izle(e, () => sahneIste(), { attributes: true, attributeFilter: ["hidden"] }));
  izle(kok, () => sahneIste(700), { attributes: true, attributeFilter: ["data-manzara"] }); // Menüde hızla gezilirken ortam değişip durmasın.

  let donemAdi = "";
  izle(bul("chapter"), () => { const ad = bul("chapter").textContent; if (ekran() === "game" && donemAdi && ad !== donemAdi) cal("donem", .9); donemAdi = ad; sahneIste(); }, { childList: true });
  izle(bul("card-title"), () => { if (ekran() === "game") cal(`kagit${1 + Math.floor(Math.random() * 3)}`, .8, .95 + Math.random() * .1); }, { childList: true });
  izle(bul("prologue-title"), () => { if (ekran() === "prologue") cal("sayfa", .8); }, { childList: true });
  document.querySelectorAll("dialog").forEach(d => izle(d, () => { if (d.open) cal("cekmece", .7); }, { attributes: true, attributeFilter: ["open"] }));

  // Ölçüler: kararın toplamı iyiyse pirinç çın, kötüyse boğuk vuruş. Bir denge tehlikeye girince kalp sesi.
  let onceki = null, tehlikede = false;
  izle(bul("meters"), () => {
    if (ekran() !== "game") { onceki = null; tehlikede = false; return; }
    const kutu = [...bul("meters").querySelectorAll(".meter")], sis = kutu.some(k => k.classList.contains("fog"));
    const deger = kutu.map(k => parseInt(k.querySelector(".meter-current")?.textContent, 10) || 0), kim = bul("turn").textContent;
    if (!sis && onceki && onceki.length === deger.length && onceki.kim !== kim) { const fark = deger.reduce((a, d, i) => a + d - onceki[i], 0); if (Math.abs(fark) >= 4) setTimeout(() => cal(fark > 0 ? "artti" : "azaldi", .55), 170); }
    if (!onceki || onceki.kim !== kim) { onceki = deger; onceki.kim = kim; }
    const simdi = kutu.some(k => k.classList.contains("danger"));
    if (simdi && !tehlikede) [500, 1500, 2500].forEach((ms, i) => setTimeout(() => { if (ekran() === "game") cal("kalp", 1 - i * .25); }, ms));
    tehlikede = simdi;
  }, { childList: true });

  let sonMuhur = -1e3;
  const muhurle = () => { if (performance.now() - sonMuhur > 400) { sonMuhur = performance.now(); cal("muhur"); } };
  addEventListener("miras-karar", muhurle); // Kaydırarak ya da tuşla verilen karar.
  addEventListener("click", olay => {
    const karar = olay.target.closest?.(".choice-button");
    if (karar) { if (window.masaustu && !karar.dataset.basildi && !karar.disabled) muhurle(); return; } // Masaüstünde ses, mühür inerken çalar; oyun kararı sonra duyar.
    if (olay.target.closest?.("button, a[href], [role=button]")) cal("sec", .8);
  }, true);
  document.addEventListener("focusin", olay => { if (olay.target.closest(".m-menu")) cal("gez", .8); });

  // Tarayıcı, ilk dokunuştan önce ses açtırmaz.
  // Dinlemeyi bırakmaz: telefon görüşmesi ya da başka uygulama sesi durdurursa ilk dokunuşta geri gelir.
  const uyan = () => { if (c?.state === "running" && muzik.ad) return; kur(); if (c.state !== "running") c.resume().then(() => sahneIste(0)).catch(() => {}); else sahneIste(0); };
  const UYANDIRAN = ["pointerup", "keyup", "touchend"]; // Tuş basışını menü tutabiliyor; bırakışı herkes görür.
  for (const olay of UYANDIRAN) addEventListener(olay, uyan, true);
  document.addEventListener("visibilitychange", () => { if (c) (document.hidden ? c.suspend() : c.resume()).catch(() => {}); });

  // ---------- Ayar ----------
  const kaydet = () => localStorage.setItem(AD, JSON.stringify(ayar));
  document.body.insertAdjacentHTML("beforeend", `<dialog id="ses-kutu" class="modal"><div class="modal-inner"><h2>Ses</h2><div class="ses-ayar">
    ${[["muzik", "Müzik"], ["ortam", "Ortam"], ["efekt", "Efektler"]].map(([ad, yazi]) => `<label><span>${yazi}</span><input type="range" min="0" max="100" step="5" data-ses="${ad}"><b></b></label>`).join("")}
    <label class="ses-kapat"><input type="checkbox"><span>Bütün sesleri kapat</span></label></div><button class="button primary">Tamam</button></div></dialog>`);
  const kutu = bul("ses-kutu"), kapat = kutu.querySelector("[type=checkbox]");
  const goster = () => { kutu.querySelectorAll("[data-ses]").forEach(g => { g.value = ayar[g.dataset.ses]; g.nextElementSibling.textContent = `%${g.value}`; g.style.setProperty("--dolu", `${g.value}%`); }); kapat.checked = ayar.kapali; kok.toggleAttribute("data-sessiz", ayar.kapali); };
  kutu.addEventListener("input", olay => { const ad = olay.target.dataset.ses; if (ad) { ayar[ad] = +olay.target.value; ayar.kapali = false; } else ayar.kapali = kapat.checked; goster(); uygula(); });
  kutu.addEventListener("change", olay => { kaydet(); if (olay.target.dataset.ses === "efekt") cal("muhur"); });
  kutu.querySelector("button").onclick = () => kutu.close();
  const ac = () => { goster(); kutu.showModal(); };
  const sustur = () => { ayar.kapali = !ayar.kapali; kaydet(); goster(); uygula(.05); const t = bul("ses-durum"); t.textContent = ayar.kapali ? "Ses kapalı" : "Ses açık"; t.hidden = false; clearTimeout(t.saat); t.saat = setTimeout(() => { t.hidden = true; }, 1400); };
  document.body.insertAdjacentHTML("beforeend", `<p id="ses-durum" role="status" hidden></p>`);
  addEventListener("keydown", olay => { if (!olay.repeat && !olay.ctrlKey && !olay.metaKey && !olay.altKey && olay.key.toLowerCase() === "m" && !olay.target.matches?.("input:not([type=range]):not([type=checkbox]), textarea")) sustur(); });
  // Telefon görünümünde menünün köşesine küçük bir düğme gelir.
  if (!window.masaustu) { bul("intro").insertAdjacentHTML("beforeend", `<button id="ses-dugme" class="text-button">Ses</button>`); bul("ses-dugme").onclick = ac; }
  goster();
  return { ac, sustur, ayar, durum: () => ({ hal: c?.state, muzik: muzik.ad, ortam: ortam.ad }), dinle: dugum => yol.ana.connect(dugum), get baglam() { return c; } };
})();
