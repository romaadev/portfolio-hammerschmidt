// Succès : tout reste dans le navigateur du visiteur (localStorage), rien n'est envoyé nulle part
(function () {
  "use strict";
  var KEY = "bh-succes";
  var PAGES = ["index.html", "apropos.html", "competences.html", "projets.html", "contact.html"];

  var T = [
    { id: "bienvenue", name: "Bienvenue", desc: "Ouvrir le site pour la première fois." },
    { id: "tour", name: "Tour du propriétaire", desc: "Visiter les cinq pages principales du site." },
    { id: "lecteur", name: "Lecteur attentif", desc: "Lire la page À propos jusqu’en bas." },
    { id: "convictions", name: "Esprit de conviction", desc: "Découvrir mes convictions : open source, accessibilité, éco-web." },
    { id: "galerie", name: "Galerie complète", desc: "Parcourir les projets jusqu’au dernier." },
    { id: "de", name: "Coup de dé", desc: "Faire tourner la roulette des projets une fois." },
    { id: "gambling", name: "Accro au gambling", desc: "Faire tourner la roulette des projets 10 fois." },
    { id: "cv", name: "Dans le CV", desc: "Télécharger mon CV." },
    { id: "contact", name: "Prise de contact", desc: "Cliquer sur mon e-mail ou copier l’adresse." },
    { id: "reseau", name: "Réseau", desc: "Ouvrir mon profil LinkedIn." },
    { id: "code", name: "Code source", desc: "Ouvrir le dépôt GitHub de Photoconcours." },
    { id: "figma", name: "Œil de designer", desc: "Ouvrir la maquette Figma de Canopée." },
    { id: "nuit", name: "Noctambule", desc: "Passer en mode sombre." },
    { id: "transparence", secret: true, name: "Transparence", desc: "Ouvrir le code source de la page (F12 ou Ctrl+U) : l’open source, ça se vérifie.", hint: "Les curieux regardent sous le capot." },
    { id: "clavier", secret: true, name: "Web pour tous", desc: "Atteindre le pied de page avec la touche Tab, sans souris.", hint: "Un site doit aussi se parcourir sans souris." },
    { id: "konami", secret: true, name: "Code secret", desc: "Saisir le code Konami : ↑ ↑ ↓ ↓ ← → ← → B A.", hint: "Un grand classique des jeux vidéo." },
    { id: "logo", secret: true, name: "Jamais sans mon logo", desc: "Cliquer cinq fois sur le logo.", hint: "Le petit cercle en haut à gauche cache quelque chose." },
    { id: "complet", secret: true, name: "Complétiste", desc: "Débloquer tous les autres succès.", hint: "Il faut tout trouver." }
  ];

  var ICON_TROPHY = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/></svg>';
  var ICON_LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  var REDUCED = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var page = location.pathname.split("/").pop() || "index.html";
  var state = load();

  // Persistance : localStorage, avec window.name en secours. Quand le site est ouvert en double-cliquant
  // sur les fichiers (file://), certains navigateurs isolent le stockage de chaque page ; window.name,
  // lui, suit l'onglet d'une page à l'autre.
  function nameGet() {
    try { if (window.name.indexOf("bh:") === 0) return JSON.parse(window.name.slice(3)); } catch (e) {}
    return {};
  }
  function nameSet(k, v) {
    var o = nameGet(); o[k] = v;
    try { window.name = "bh:" + JSON.stringify(o); } catch (e) {}
  }
  function merge(a, b) {
    if (!a) return b;
    if (!b) return a;
    var u = {}, k;
    for (k in a.u) u[k] = a.u[k];
    for (k in b.u) if (!u[k]) u[k] = b.u[k];
    var v = (a.v || []).slice(), p = (a.p || []).slice();
    (b.v || []).forEach(function (x) { if (v.indexOf(x) < 0) v.push(x); });
    (b.p || []).forEach(function (x) { if (p.indexOf(x) < 0) p.push(x); });
    return { u: u, v: v, l: Math.max(a.l || 0, b.l || 0), r: Math.max(a.r || 0, b.r || 0), p: p, off: !!a.off };
  }
  function load() {
    var ls = null;
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.u) ls = s;
    } catch (e) {}
    var nm = nameGet().s;
    if (!(nm && nm.u)) nm = null;
    return merge(ls, nm) || { u: {}, v: [], l: 0, r: 0, p: [], off: false };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    nameSet("s", state);
  }
  function count() { return Object.keys(state.u).length; }
  function find(id) { return T.filter(function (t) { return t.id === id; })[0]; }

  // ----- Pastille du bouton trophée -----
  function updateBadge() {
    var link = document.querySelector(".trophy");
    if (!link) return;
    var n = count();
    var badge = link.querySelector(".trophy__count");
    if (badge) badge.textContent = n ? String(n) : "";
    link.setAttribute("aria-label", "Succès, " + n + " sur " + T.length + " débloqués");
  }

  // ----- Notifications -----
  function toastBox() {
    var box = document.getElementById("toasts");
    if (!box) {
      box = document.createElement("div");
      box.id = "toasts";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      document.body.appendChild(box);
    }
    return box;
  }
  function showToast(id) {
    state.p = (state.p || []).filter(function (x) { return x !== id; });
    save();
    var t = find(id);
    if (!t || state.off) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = '<span class="toast__icon">' + ICON_TROPHY + '</span><span><strong>Succès débloqué</strong><br></span>';
    el.lastChild.appendChild(document.createTextNode(t.name));
    toastBox().appendChild(el);
    setTimeout(function () { leave(el); }, 5000);
  }

  // La notification sort de l'écran en glissant vers la droite (sans animation si le visiteur l'a réduite)
  function leave(el) {
    if (REDUCED) { el.remove(); return; }
    el.classList.add("is-leaving");
    el.addEventListener("animationend", function () { el.remove(); });
    setTimeout(function () { el.remove(); }, 700);
  }

  // ----- Déblocage -----
  function unlock(id) {
    if (state.off || state.u[id] || !find(id)) return;
    state.u[id] = new Date().toISOString();
    state.p = (state.p || []).concat(id); // réaffiché à la page suivante si le visiteur quitte la page tout de suite
    save();
    updateBadge();
    showToast(id);
    checkComplete();
    render();
  }
  function checkComplete() {
    var all = T.every(function (t) { return t.id === "complet" || state.u[t.id]; });
    if (all) unlock("complet");
  }

  // ----- Page visitée -----
  function trackPage() {
    unlock("bienvenue");
    if (PAGES.indexOf(page) > -1 && state.v.indexOf(page) < 0) {
      state.v.push(page);
      save();
    }
    if (PAGES.every(function (p) { return state.v.indexOf(p) > -1; })) unlock("tour");
  }

  function whenVisible(el, cb, threshold) {
    if (!el || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { cb(); io.disconnect(); } });
    }, { threshold: threshold });
    io.observe(el);
  }

  // ----- Clics -----
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a, button");
    if (!a) return;
    var h = a.getAttribute("href") || "";
    if (/CV-Hammerschmidt\.pdf$/.test(h)) unlock("cv");
    if (h.indexOf("mailto:") === 0 || a.id === "copy") unlock("contact");
    if (h.indexOf("linkedin.com") > -1) unlock("reseau");
    if (h.indexOf("github.com/romadevv") > -1) unlock("code");
    if (h.indexOf("figma.com") > -1) unlock("figma");
    if (a.classList.contains("nav__logo") && !state.off) {
      state.l = (state.l || 0) + 1;
      save();
      if (state.l >= 5) unlock("logo");
    }
  });

  // ----- Roulette des projets (événement envoyé par roulette.js quand elle s'arrête) -----
  document.addEventListener("bh:spin", function () {
    if (state.off) return;
    state.r = (state.r || 0) + 1;
    save();
    unlock("de");
    if (state.r >= 10) unlock("gambling");
  });

  // ----- Clavier -----
  var KONAMI = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
  var pos = 0, tabbing = false;
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    if (k === "tab") tabbing = true;
    if (k === KONAMI[pos]) { pos++; if (pos === KONAMI.length) { unlock("konami"); pos = 0; } }
    else pos = k === KONAMI[0] ? 1 : 0;
    var mod = e.ctrlKey || e.metaKey;
    if (k === "f12" || (mod && k === "u") || (mod && e.shiftKey && (k === "i" || k === "j" || k === "c"))) unlock("transparence");
  });
  document.addEventListener("pointerdown", function () { tabbing = false; });
  document.addEventListener("focusin", function (e) {
    if (tabbing && e.target.closest && e.target.closest(".footer")) unlock("clavier");
  });

  // ----- Thème sombre -----
  function checkTheme() {
    if (document.documentElement.getAttribute("data-theme") === "dark") unlock("nuit");
  }
  new MutationObserver(checkTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // ----- Page des succès -----
  function render() {
    var list = document.getElementById("trophy-list");
    if (!list) return;
    var n = count();
    var bar = document.getElementById("progress");
    var txt = document.getElementById("progress-text");
    if (bar) { bar.max = T.length; bar.value = n; }
    if (txt) txt.textContent = n + " sur " + T.length + " succès débloqués";
    list.innerHTML = "";
    T.forEach(function (t) {
      var got = state.u[t.id];
      var hidden = t.secret && !got;
      var li = document.createElement("li");
      li.className = "trophies__item" + (got ? " is-unlocked" : "");
      var icon = document.createElement("span");
      icon.className = "trophies__icon";
      icon.innerHTML = hidden ? ICON_LOCK : ICON_TROPHY;
      var body = document.createElement("div");
      var title = document.createElement("strong");
      title.textContent = hidden ? "Succès secret" : t.name;
      var desc = document.createElement("p");
      desc.textContent = hidden ? "Indice : " + t.hint : t.desc;
      var status = document.createElement("p");
      status.className = "meta";
      status.textContent = got ? "Débloqué le " + new Date(got).toLocaleDateString("fr-FR")
        : "Verrouillé" + (t.id === "gambling" ? " · " + Math.min(state.r || 0, 10) + "/10 tours" : "");
      body.appendChild(title); body.appendChild(desc); body.appendChild(status);
      li.appendChild(icon); li.appendChild(body);
      list.appendChild(li);
    });
    var on = document.getElementById("ach-on");
    if (on) on.checked = !state.off;
  }

  function initSettings() {
    var on = document.getElementById("ach-on");
    var reset = document.getElementById("ach-reset");
    if (on) on.addEventListener("change", function () { state.off = !on.checked; save(); });
    if (reset) reset.addEventListener("click", function () {
      if (!window.confirm("Effacer tous tes succès sur cet appareil ?")) return;
      state = { u: {}, v: [], l: 0, r: 0, p: [], off: state.off };
      save(); updateBadge(); render();
    });
  }

  // ----- Démarrage -----
  document.addEventListener("DOMContentLoaded", function () {
    updateBadge();
    initSettings();
    if (!state.off) {
      (state.p || []).slice().forEach(showToast);
      trackPage();
      checkTheme();
      checkComplete();
      if (page === "apropos.html") {
        whenVisible(document.getElementById("convictions"), function () { unlock("convictions"); }, 1);
        whenVisible(document.querySelector(".footer"), function () { unlock("lecteur"); }, 1);
      }
      if (page === "projets.html") {
        var projects = document.querySelectorAll(".project");
        whenVisible(projects[projects.length - 1], function () { unlock("galerie"); }, 0.2);
      }
    }
    render();
  });
})();
