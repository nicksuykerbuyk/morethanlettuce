// Mobiel menu
(function () {
  var btn = document.querySelector(".menu-toggle");
  var nav = document.getElementById("main-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
  }

  // Jaartal in de footer
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Recepten filteren op categorie
  var form = document.querySelector(".recipe-search");
  var mosaic = document.querySelector(".mosaic--recepten");
  if (form && mosaic) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var cat = form.querySelector("select").value;
      var tiles = mosaic.querySelectorAll(".tile");
      tiles.forEach(function (t) {
        var cats = (t.getAttribute("data-categories") || "").split(" ");
        t.hidden = cat !== "" && cats.indexOf(cat) === -1;
      });
      mosaic.classList.toggle("is-filtered", cat !== "");
    });
  }
})();
