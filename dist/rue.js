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
