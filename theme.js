// Thème clair (par défaut) / sombre : le choix du visiteur est mémorisé
// (localStorage, avec window.name en secours quand les pages sont ouvertes en file://)
(function () {
  var root = document.documentElement, key = "theme";

  function nameGet() {
    try { if (window.name.indexOf("bh:") === 0) return JSON.parse(window.name.slice(3)); } catch (e) {}
    return {};
  }
  function nameSet(k, v) {
    var o = nameGet(); o[k] = v;
    try { window.name = "bh:" + JSON.stringify(o); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(key); } catch (e) {}
  if (!saved) saved = nameGet().theme;
  if (saved === "dark") root.setAttribute("data-theme", "dark");

  function isDark() { return root.getAttribute("data-theme") === "dark"; }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme");
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(isDark()));
    btn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      // La classe active la transition le temps du changement seulement
      root.classList.add("theme-switching");
      root.setAttribute("data-theme", next);
      btn.setAttribute("aria-pressed", String(next === "dark"));
      try { localStorage.setItem(key, next); } catch (e) {}
      nameSet("theme", next);
      setTimeout(function () { root.classList.remove("theme-switching"); }, 600);
    });
  });
})();
