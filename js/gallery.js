/* يبني المعرض تلقائياً من js/gallery-data.js — لا تحتاج لتعديل هذا الملف */
(function () {
  var items = window.GALLERY || [];
  var grids = document.querySelectorAll("[data-gallery]");
  if (!grids.length || !items.length) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- lightbox ---------- */
  var lb = document.createElement("div");
  lb.className = "gl-lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML =
    '<button class="gl-close" aria-label="Close">&times;</button>' +
    '<button class="gl-nav gl-prev" aria-label="Previous">&#10094;</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="gl-nav gl-next" aria-label="Next">&#10095;</button>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
  var current = [], idx = 0;

  function show(i) {
    idx = (i + current.length) % current.length;
    var it = current[idx];
    lbImg.src = it.src;
    lbImg.alt = it.title || "";
    lbCap.textContent = (it.title || "") + (it.date ? " — " + it.date : "");
  }
  function open(list, i) { current = list; show(i); lb.classList.add("open"); document.body.style.overflow = "hidden"; }
  function close() { lb.classList.remove("open"); document.body.style.overflow = ""; }
  lb.addEventListener("click", function (e) {
    if (e.target === lb || e.target.classList.contains("gl-close")) close();
    else if (e.target.classList.contains("gl-prev")) show(idx - 1);
    else if (e.target.classList.contains("gl-next")) show(idx + 1);
  });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });

  /* ---------- grids ---------- */
  Array.prototype.forEach.call(grids, function (grid) {
    var limit = parseInt(grid.getAttribute("data-limit"), 10) || 0;
    var withFilters = grid.hasAttribute("data-filters");
    var list = limit ? items.slice(0, limit) : items.slice();
    var active = "all";

    var filterBox = null;
    if (withFilters) {
      var cats = [];
      list.forEach(function (it) { if (it.category && cats.indexOf(it.category) < 0) cats.push(it.category); });
      filterBox = document.createElement("div");
      filterBox.className = "gl-filters";
      filterBox.innerHTML =
        '<button class="active" data-cat="all">Tout</button>' +
        cats.map(function (c) { return '<button data-cat="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");
      grid.parentNode.insertBefore(filterBox, grid);
      filterBox.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        active = b.getAttribute("data-cat");
        Array.prototype.forEach.call(filterBox.children, function (x) { x.classList.toggle("active", x === b); });
        render();
      });
    }

    function render() {
      var shown = list.filter(function (it) { return active === "all" || it.category === active; });
      grid.innerHTML = shown.map(function (it, i) {
        return '<a class="gl-item" href="' + esc(it.src) + '" data-i="' + i + '">' +
          '<img loading="lazy" src="' + esc(it.src) + '" alt="' + esc(it.title) + '">' +
          '<span class="gl-cap">' + esc(it.title) +
          (it.category ? "<small>" + esc(it.category) + "</small>" : "") + "</span></a>";
      }).join("");
      grid.onclick = function (e) {
        var a = e.target.closest(".gl-item"); if (!a) return;
        e.preventDefault(); open(shown, parseInt(a.getAttribute("data-i"), 10));
      };
    }
    render();
  });
})();
