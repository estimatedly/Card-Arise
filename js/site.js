(function () {
  var gallery = document.querySelector("[data-card-gallery]");
  if (!gallery) return;
  var figures = Array.prototype.slice.call(gallery.querySelectorAll("figure"));
  var meta = document.querySelector("[data-gallery-count]");
  var search = document.querySelector("[data-card-search]");
  var rarity = "all";
  var race = "all";
  var query = "";

  function apply() {
    var shown = 0;
    figures.forEach(function (fig) {
      var okR = rarity === "all" || fig.getAttribute("data-rarity") === rarity;
      var okF = race === "all" || fig.getAttribute("data-race") === race;
      var name = (fig.getAttribute("data-name") || "").toLowerCase();
      var okQ = !query || name.indexOf(query) !== -1;
      var on = okR && okF && okQ;
      fig.classList.toggle("is-hidden", !on);
      if (on) shown += 1;
    });
    if (meta) meta.textContent = shown + " of " + figures.length + " cards";
  }

  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    group.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn || !group.contains(btn)) return;
      var key = group.getAttribute("data-filter-group");
      var value = btn.getAttribute("data-filter");
      if (key === "rarity") rarity = value;
      if (key === "race") race = value;
      group.querySelectorAll("[data-filter]").forEach(function (b) {
        b.classList.toggle("is-on", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      apply();
    });
  });

  if (search) {
    search.addEventListener("input", function () {
      query = (search.value || "").trim().toLowerCase();
      apply();
    });
  }

  apply();
})();
