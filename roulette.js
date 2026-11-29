// Roulette : choisit un projet au hasard, fait défiler les titres puis amène le visiteur sur le projet tiré
(function () {
  "use strict";
  var section = document.querySelector(".roulette");
  var projects = [].slice.call(document.querySelectorAll(".project"));
  if (!section || projects.length < 2) return;

  var btn = document.getElementById("roulette-btn");
  var screen = document.getElementById("roulette-display");
  var result = document.getElementById("roulette-result");
  var reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var n = projects.length, last = -1, spinning = false;

  section.hidden = false; // la roulette n'apparaît que si JavaScript fonctionne

  function title(p) { return p.querySelector("h2").textContent.trim(); }

  // Tire un projet différent du précédent
  function pick() {
    var i;
    do { i = Math.floor(Math.random() * n); } while (i === last);
    return i;
  }

  function land(i) {
    var target = projects[i];
    last = i;
    spinning = false;
    btn.disabled = false;
    btn.textContent = "Relancer la roulette";
    screen.textContent = title(target);
    screen.classList.remove("is-spinning");
    screen.classList.add("is-done");
    result.textContent = "La roulette a choisi : " + title(target);
    projects.forEach(function (p) { p.classList.remove("is-picked"); });
    target.classList.add("is-picked");
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    var h = target.querySelector("h2");
    h.setAttribute("tabindex", "-1");
    h.focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent("bh:spin")); // pour les succès
  }

  btn.addEventListener("click", function () {
    if (spinning) return;
    var target = pick();
    if (reduced) { land(target); return; }

    spinning = true;
    btn.disabled = true;
    result.textContent = "";
    screen.classList.remove("is-done");
    screen.classList.add("is-spinning");

    // On part d'un titre choisi pour que le dernier pas tombe exactement sur le projet tiré
    var steps = 18 + Math.floor(Math.random() * n);
    var idx = (((target - steps) % n) + n) % n, k = 0;
    (function tick() {
      idx = (idx + 1) % n;
      screen.textContent = title(projects[idx]);
      k++;
      if (k < steps) setTimeout(tick, 60 + k * k * 0.45); // de plus en plus lent
      else setTimeout(function () { land(target); }, 450);
    })();
  });
})();
