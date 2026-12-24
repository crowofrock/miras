// Web sürümü: geniş ekranda masaüstü tasarımı, telefonda telefon tasarımı açılır. Kayıt tarayıcıda durur.
(() => {
  const genis = matchMedia("(min-width: 960px) and (min-height: 540px) and (min-aspect-ratio: 5/4) and (hover: hover) and (pointer: fine)").matches;
  window.mirasGiris = genis ? "genis/app.js" : "app.js";
  if (!genis) return;
  window.masaustu = {
    oku: () => null,
    yaz: () => {},
    tamEkran: () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())?.catch(() => {}),
    tamEkranDegisti: islev => { document.addEventListener("fullscreenchange", () => islev(Boolean(document.fullscreenElement))); },
    magaza: "https://apps.apple.com/app/id6836984470"
  };
})();
