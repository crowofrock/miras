// Sahnenin hareketli yanı: tanecikler, dönem geçişleri, mühür. Bilgisayarda bunlara değişen manzaralar da eklenir. Oyunun kuralına karışmaz.
window.canli = (() => {
  const genis = Boolean(window.masaustu); // Yoksa telefon.
  const kok = document.documentElement, sakin = matchMedia("(prefers-reduced-motion: reduce)");
  const bekle = ms => new Promise(bitti => setTimeout(bitti, ms));

  // ---------- Manzaralar ----------
  // tane: manzaranın üstünde uçan şey.
  const MANZARA = {
    liman: { tane: "kus" }, hayat: { tane: "kor" }, enver: { tane: "kar" }, abdulhamid: { tane: "toz" },
    mesrutiyet: { tane: "yaprak" }, balkanlar: { tane: "kar" }, tarafsizlik: { tane: "sis" }, savas: { tane: "kor" }, mucadele: { tane: "kar" }, cumhuriyet: { tane: "kus" }
  };
  const yol = ad => `url("${genis ? "cizim" : "manzara"}/${ad}.jpg")`; // Telefonunkiler dikey ekrana göre kesilmiş ve küçük.
  const donem = yil => yil < 1911 ? "mesrutiyet" : yil < 1914 ? "balkanlar" : yil < 1919 ? "savas" : yil < 1923 ? "mucadele" : "cumhuriyet";
  const cerceve = document.querySelector(".home-picture");
  if (genis) cerceve.innerHTML = "<i></i><i></i>";
  let simdiki = "";
  function manzara(ad) {
    if (simdiki === ad) return;
    const [eski, yeni] = simdiki ? [cerceve.querySelector(".acik"), cerceve.querySelector("i:not(.acik)")] : [null, cerceve.firstChild];
    simdiki = kok.dataset.manzara = ad;
    const resim = new Image();
    // Resim inmeden geçiş başlamaz; bu sırada başka satıra geçildiyse vazgeçilir.
    const goster = () => { if (simdiki !== ad) return; yeni.style.backgroundImage = yol(ad); yeni.classList.add("acik"); eski?.classList.remove("acik"); havaKur(); };
    resim.onload = goster; resim.onerror = () => {}; resim.src = `cizim/${ad}.jpg`;
  }

  // ---------- Fareyle derinlik ----------
  const zemin = document.querySelector(".ambient");
  let hedefX = 0, hedefY = 0, x = 0, y = 0;
  if (genis) addEventListener("pointermove", olay => { hedefX = olay.clientX / innerWidth - .5; hedefY = olay.clientY / innerHeight - .5; }, { passive: true });

  // ---------- Tanecikler ----------
  const tuval = Object.assign(document.createElement("canvas"), { className: "m-tane", hidden: true }), c = tuval.getContext("2d");
  tuval.setAttribute("aria-hidden", "true");
  document.body.append(tuval);
  const AZ = { kar: 150, kor: 46, toz: 60, yaprak: 54, kus: 7, sis: 7 };
  const rast = (a, b) => a + Math.random() * (b - a);
  let tur = null, taneler = [], G = 0, Y = 0, birim = 1;
  function boyutla() { const kat = genis ? .6 : 1.6; G = tuval.width = Math.round(innerWidth * kat); Y = tuval.height = Math.round(innerHeight * kat); birim = Y / 900; }
  addEventListener("resize", boyutla); boyutla();
  const gok = genis ? [.08, .24] : [.43, .11]; // Kuşların uçtuğu şerit; telefonda açılış resminin ufku.
  const dogur = (ilk = true) => ({ x: rast(0, G), y: ilk ? rast(0, Y) : -20, z: rast(.35, 1), f: rast(0, 6.28), h: rast(.6, 1.4), yon: Math.random() < .7 ? 1 : -1 });
  function tane(yeni) { if (tur === yeni) return; tur = yeni; tuval.hidden = !yeni; if (!genis && yeni) uyandir(); taneler = yeni ? Array.from({ length: AZ[yeni] }, () => dogur()) : []; if (!yeni) c.clearRect(0, 0, G, Y); }
  const CIZ = {
    kar(t, dt) {
      t.y += (38 + 70 * t.z) * t.h * dt * birim; t.x += (Math.sin(t.f += dt) * 16 + 34 * t.z) * dt * birim;
      c.globalAlpha = .25 + .55 * t.z; c.fillStyle = "#f4ead4"; c.beginPath(); c.arc(t.x, t.y, (.7 + 2 * t.z) * birim, 0, 6.3); c.fill();
    },
    kor(t, dt) {
      t.y -= (16 + 40 * t.z) * t.h * dt * birim; t.x += Math.sin(t.f += dt * 1.6) * 22 * dt * birim;
      const parla = .5 + .5 * Math.sin(t.f * 3), r = (.7 + 1.5 * t.z) * birim;
      c.globalAlpha = parla * .75 * t.z; c.fillStyle = "#ffb253"; c.beginPath(); c.arc(t.x, t.y, r, 0, 6.3); c.fill();
      c.globalAlpha *= .22; c.beginPath(); c.arc(t.x, t.y, r * 3.4, 0, 6.3); c.fill();
    },
    toz(t, dt) {
      t.y += Math.sin(t.f += dt * .5) * 7 * dt * birim - 3 * dt; t.x += Math.cos(t.f * .7) * 9 * dt * birim;
      // Toz yalnız lambanın ışığında görünür.
      const uzak = Math.hypot(t.x - G * .12, t.y - Y * .15) / (G * .5);
      c.globalAlpha = Math.max(0, 1 - uzak) * .55 * t.z; c.fillStyle = "#ffdfa0"; c.beginPath(); c.arc(t.x, t.y, (.6 + 1.1 * t.z) * birim, 0, 6.3); c.fill();
    },
    yaprak(t, dt) {
      t.y += (26 + 34 * t.z) * t.h * dt * birim; t.x += Math.sin(t.f += dt * 1.3) * 40 * dt * birim;
      c.save(); c.translate(t.x, t.y); c.rotate(t.f * 1.4); c.scale(1, Math.abs(Math.sin(t.f * 1.9)) * .8 + .2);
      c.globalAlpha = .35 + .5 * t.z; c.fillStyle = t.yon > 0 ? "#b23a31" : "#ecd2a0"; c.beginPath(); c.ellipse(0, 0, 5 * t.z * birim, 2.8 * t.z * birim, 0, 0, 6.3); c.fill(); c.restore();
    },
    kus(t, dt) {
      t.x += t.yon * (22 + 26 * t.z) * dt * birim; t.f += dt * (5 + 3 * t.h);
      const k = (5 + 8 * t.z) * birim, kanat = Math.sin(t.f) * .55 * k, yy = Y * gok[0] + (t.y / Y) * Y * gok[1] + Math.sin(t.f * .16) * 14 * birim;
      c.globalAlpha = .55 + .3 * t.z; c.strokeStyle = "#120d0c"; c.lineWidth = 1.5 * birim; c.lineJoin = "round";
      c.beginPath(); c.moveTo(t.x - k, yy - kanat); c.quadraticCurveTo(t.x - k * .4, yy - k * .28, t.x, yy); c.quadraticCurveTo(t.x + k * .4, yy - k * .28, t.x + k, yy - kanat); c.stroke();
    },
    sis(t, dt) {
      t.x += 14 * t.z * dt * birim * t.yon; const r = 340 * t.z * birim, yy = Y * (.45 + .4 * t.y / Y), g = c.createRadialGradient(t.x, yy, 0, t.x, yy, r);
      g.addColorStop(0, "rgba(206,196,176,.13)"); g.addColorStop(1, "rgba(206,196,176,0)");
      c.globalAlpha = 1; c.fillStyle = g; c.fillRect(t.x - r, yy - r, r * 2, r * 2);
    }
  };
  let once = 0;
  let donuyor = false;
  const uyandir = () => { if (!donuyor) { donuyor = true; requestAnimationFrame(kare); } };
  function kare(simdi) {
    if (!genis && !tur) { donuyor = false; return; } // Telefonda ekranda uçan bir şey yoksa döngü durur, pil harcamaz.
    requestAnimationFrame(kare);
    if (simdi - once < 30) return; // Saniyede 30 kare yeter; işlemci oyuna kalır.
    if (document.hidden || sakin.matches) { once = simdi; return; }
    const dt = Math.min(.05, (simdi - once) / 1000); once = simdi;
    // Derinlik yalnız arka plan katmanlarına yazılır ve fare durunca durur; bütün sayfanın biçimi yeniden hesaplanmaz.
    if (Math.abs(hedefX - x) + Math.abs(hedefY - y) > .002) {
      x += (hedefX - x) * .12; y += (hedefY - y) * .12;
      const katman = kok.dataset.ekran === "intro" ? cerceve : zemin;
      katman.style.setProperty("--fx", x.toFixed(4)); katman.style.setProperty("--fy", y.toFixed(4));
    }
    if (!tur) return;
    c.clearRect(0, 0, G, Y);
    const pay = 60 * birim + (tur === "sis" ? 340 * birim : 0);
    taneler.forEach((t, i) => {
      CIZ[tur](t, dt);
      if (t.x > G + pay) t.x = -pay; else if (t.x < -pay) t.x = G + pay;
      if (t.y > Y + pay) taneler[i] = dogur(false); else if (t.y < -pay) t.y = Y + pay;
    });
    c.globalAlpha = 1;
  }
  uyandir();

  // ---------- Hangi ekranda ne uçar ----------
  const bul = id => document.getElementById(id);
  let bolumAcik = null;
  function havaKur() {
    if (sakin.matches) { tane(null); return; }
    const ekran = kok.dataset.ekran;
    tuval.dataset.yer = bolumAcik ? "bolum" : ekran;
    if (!genis && !bolumAcik) { tane(ekran === "ending" ? "kor" : ekran === "intro" && bul("intro").dataset.stage === "title" ? "kus" : null); return; } // Oyun sırasında kartın önü boş kalır.
    tane(bolumAcik ? MANZARA[bolumAcik].tane : ekran === "intro" ? MANZARA[simdiki]?.tane : ekran === "ending" ? "kor" : "toz");
  }
  if (!genis) { // Bilgisayarda bunu masaustu.js yazar.
    const yaz = () => { const ad = document.querySelector(".screen:not([hidden])")?.id; if (ad && kok.dataset.ekran !== ad) kok.dataset.ekran = ad; };
    document.querySelectorAll(".screen").forEach(e => new MutationObserver(yaz).observe(e, { attributes: true, attributeFilter: ["hidden"] }));
    new MutationObserver(havaKur).observe(bul("intro"), { attributes: true, attributeFilter: ["data-stage"] });
    yaz();
  }
  new MutationObserver(havaKur).observe(kok, { attributes: true, attributeFilter: ["data-ekran"] });
  if (!genis) havaKur();

  // ---------- Dönem geçişi ----------
  const BOLUM = {
    "MEŞRUTİYET": ["mesrutiyet", "Meydanlar dolu, hazine boş."], "BALKANLAR": ["balkanlar", "Rumeli’de ateş büyüyor."],
    "TARAFSIZLIK": ["tarafsizlik", "Avrupa savaşta. Siz henüz değilsiniz."], "DÜNYA SAVAŞI": ["savas", "Çok cephe, tek ordu."],
    "MİLLÎ MÜCADELE": ["mucadele", "Yol artık Anadolu’dan geçiyor."], "CUMHURİYET": ["cumhuriyet", "Yeni bir sabah, yeni bir söz."],
    "HÜRRİYET": ["mesrutiyet", "Halk bir kahraman arıyor."], "YÜKSELİŞ": ["balkanlar", "Basamaklar hızlı, aşağısı derin."], "SAVAŞ YILLARI": ["enver", "Dağlarda kar, masada emirler."], "SÜRGÜN": ["liman", "Işıklar geride kalıyor."],
    "TAHTA ÇIKIŞ": ["abdulhamid", "Hiç beklemediğiniz bir taht."], "YILDIZ YILLARI": ["abdulhamid", "Tepede bir saray, masada bin rapor."], "FIRTINALI YILLAR": ["mesrutiyet", "Meydanlardan ses geliyor."], "SÜRGÜN VE DÖNÜŞ": ["liman", "Aynı deniz, başka bir pencere."],
    "ÇOCUKLUK": ["hayat", "Küçük bir çocuk, önünde koca bir yüzyıl."], "GENÇLİK": ["mesrutiyet", "Şehir değişiyor, siz de."], "SAVAŞ": ["savas", "Uzaktan top sesi geliyor."], "İŞGAL VE KURTULUŞ": ["mucadele", "Herkes bir yol seçiyor."], "SON SAYFA": ["hayat", "Küçük bir el sizin elinizi tutuyor."]
  };
  document.body.insertAdjacentHTML("beforeend", `<div class="m-bolum" hidden><i></i><div><small></small><h2></h2><p></p></div><span>${genis ? "Devam etmek için bir tuşa basın" : "Devam etmek için dokunun"}</span></div>`);
  const perde = document.querySelector(".m-bolum");
  let onceki = "", kapat = null;
  function bolum() {
    const ad = bul("chapter").textContent, oyunda = !bul("game").hidden, basi = / 1$|^1901/.test(bul("turn").textContent) || bul("turn").textContent.trim() === "Karar 1";
    if (!oyunda) { onceki = ""; return; }
    if (ad === onceki) return;
    const goster = BOLUM[ad] && (onceki || basi);
    onceki = ad;
    if (!goster || sakin.matches) return;
    const acik = document.querySelector("dialog[open]");
    if (acik) { acik.addEventListener("close", () => setTimeout(() => { if (onceki === ad && !document.querySelector("dialog[open]")) ac(ad); }, 60), { once: true }); return; }
    ac(ad);
  }
  function ac(ad) {
    const [resim, metin] = BOLUM[ad];
    perde.querySelector("i").style.backgroundImage = yol(resim);
    perde.querySelector("small").textContent = bul("date").textContent;
    perde.querySelector("h2").textContent = ad;
    perde.querySelector("p").textContent = metin;
    perde.hidden = false; perde.classList.remove("biter"); bolumAcik = resim; havaKur();
    const sure = setTimeout(() => kapat?.(), 5200);
    kapat = () => { clearTimeout(sure); kapat = null; perde.classList.add("biter"); setTimeout(() => { perde.hidden = true; bolumAcik = null; havaKur(); }, 520); };
  }
  perde.addEventListener("click", () => kapat?.());
  addEventListener("keydown", olay => {
    if (perde.hidden || ["F11", "Shift", "Control", "Alt", "Meta"].includes(olay.key)) return;
    olay.preventDefault(); olay.stopImmediatePropagation();
    if (!olay.repeat) kapat?.();
  }, true);
  new MutationObserver(bolum).observe(bul("chapter"), { childList: true });
  new MutationObserver(() => { if (bul("game").hidden) { onceki = ""; kapat?.(); } else bolum(); }).observe(bul("game"), { attributes: true, attributeFilter: ["hidden"] });

  // ---------- Mühür ----------
  // Telefonda karar verilince kartın üstüne mühür iner; oyun beklemez, mühür kartla birlikte gider.
  if (!genis) {
    const kart = bul("decision-card");
    addEventListener("miras-karar", () => { if (sakin.matches) return; kart.classList.remove("muhurlu"); void kart.offsetWidth; kart.classList.add("muhurlu"); setTimeout(() => kart.classList.remove("muhurlu"), 155); });
    return { manzara: () => {}, donem };
  }
  // Tıklama önce mührü bastırır, sonra oyuna iletilir.
  let basiliyor = false;
  const secim = document.querySelector(".choices");
  secim.addEventListener("click", async olay => {
    const dugme = olay.target.closest(".choice-button");
    if (!dugme || dugme.dataset.basildi || sakin.matches) return;
    olay.stopImmediatePropagation(); olay.preventDefault();
    if (basiliyor || dugme.disabled) return;
    basiliyor = true;
    dugme.classList.add("basiliyor"); secim.classList.add("karar-verildi");
    setTimeout(() => bul("game").classList.add("sarsildi"), 60);
    await bekle(110);
    dugme.dataset.basildi = "1"; dugme.click(); delete dugme.dataset.basildi;
    await bekle(110);
    dugme.classList.remove("basiliyor"); secim.classList.remove("karar-verildi"); bul("game").classList.remove("sarsildi");
    basiliyor = false;
  }, true);

  // Denge tehlikedeyse lamba titrer.
  new MutationObserver(() => { kok.toggleAttribute("data-tehlike", Boolean(document.querySelector("#meters .meter.danger"))); }).observe(bul("meters"), { childList: true });
  new MutationObserver(() => { kok.dataset.donem = BOLUM[bul("chapter").textContent]?.[0] || ""; }).observe(bul("chapter"), { childList: true });
  document.querySelector(".ambient").insertAdjacentHTML("beforeend", `<i class="m-pencere"></i>`);

  return { manzara, donem };
})();
