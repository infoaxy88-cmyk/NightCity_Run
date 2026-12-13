(function () {
  var box = document.getElementById("inst"), btn = document.getElementById("instBtn"), help = document.getElementById("instHelp");
  if (!box || !btn) return;
  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isMobile = isIOS || /Android/i.test(ua) || (matchMedia("(pointer:coarse)").matches && innerWidth < 900);
  var installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  var deferred = null;
  function show() { if (isMobile && !installed) box.hidden = false; }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; show(); });
  window.addEventListener("appinstalled", function () { box.hidden = true; deferred = null; });
  show();
  btn.addEventListener("click", function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; box.hidden = true; }, function () {});
      return;
    }
    help.hidden = false;
    help.textContent = isIOS
      ? "Su iPhone e iPad apri questa pagina in Safari, tocca il pulsante Condividi e scegli «Aggiungi alla schermata Home»."
      : "Apri il menu del browser (i tre puntini) e scegli «Installa app» oppure «Aggiungi a schermata Home».";
  });
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
