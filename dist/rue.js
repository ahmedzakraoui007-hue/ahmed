(function () {
  var racine = document.documentElement;
  var bouton = document.getElementById("interrupteur");
  if (!bouton) return;
  function afficher() {
    var nuit = racine.classList.contains("nuit");
    bouton.setAttribute("aria-pressed", String(nuit));
    bouton.textContent = nuit ? bouton.dataset.jour : bouton.dataset.nuit;
  }
  bouton.addEventListener("click", function () {
    var nuit = racine.classList.toggle("nuit");
    try { localStorage.setItem("rue-nuit", nuit ? "1" : "0"); } catch (e) {}
    afficher();
  });
  afficher();
})();

/* Sur ordinateur, un coup de molette passe de la rue à la section suivante, et inversement. */
(function () {
  var suite = document.getElementById("services");
  if (!suite || !window.matchMedia) return;
  var permis = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  var occupe = false, debut = 0, dernier = 0, veille;

  function finir() {
    var t = Date.now();
    if (t - debut > 1900 || (t - debut > 650 && t - dernier > 110)) { occupe = false; return; }
    veille = setTimeout(finir, 60);
  }
  function aller(y) {
    occupe = true;
    debut = dernier = Date.now();
    window.scrollTo({ top: y, behavior: "smooth" });
    clearTimeout(veille);
    veille = setTimeout(finir, 60);
  }
  function cible(sens) {
    var y = window.scrollY, limite = Math.round(suite.getBoundingClientRect().top + y);
    if (sens > 0 && y < limite - 4) return limite;
    if (sens < 0 && y > 4 && y <= limite + 4) return 0;
    return null;
  }

  window.addEventListener("wheel", function (e) {
    if (!permis.matches || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (occupe) { dernier = Date.now(); e.preventDefault(); return; }
    var y = cible(e.deltaY);
    if (y === null) return;
    e.preventDefault();
    aller(y);
  }, { passive: false });

  window.addEventListener("keydown", function (e) {
    if (!permis.matches || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (document.activeElement && document.activeElement !== document.body) return;
    var sens = { ArrowDown: 1, PageDown: 1, " ": 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (!sens) return;
    if (occupe) { e.preventDefault(); return; }
    var y = cible(sens);
    if (y === null) return;
    e.preventDefault();
    aller(y);
  });
})();
