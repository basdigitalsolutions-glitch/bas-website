// Site navigation: dropdown (mouse, touch and keyboard), current section, and page lock behind the phone menu.
(function () {
  var dd = document.querySelector(".hn .mm"), menu = document.querySelector(".bx-menu"), timer;
  if (dd) {
    var canHover = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    if (canHover) {
      dd.addEventListener("pointerenter", function () { clearTimeout(timer); dd.open = true; });
      dd.addEventListener("pointerleave", function () { timer = setTimeout(function () { dd.open = false; }, 180); });
      // The pointer has already opened it, so a mouse click should not close it again. Keyboard clicks have detail 0.
      dd.querySelector("summary").addEventListener("click", function (e) { if (e.detail > 0 && dd.open) e.preventDefault(); });
    }
    document.addEventListener("click", function (e) { if (!dd.contains(e.target)) dd.open = false; });
    dd.addEventListener("focusout", function (e) { if (e.relatedTarget && !dd.contains(e.relatedTarget)) dd.open = false; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dd.open) { dd.open = false; dd.querySelector("summary").focus(); } });
  }
  if (menu) {
    menu.addEventListener("toggle", function () { document.documentElement.style.overflow = menu.open ? "hidden" : ""; });
    window.matchMedia("(min-width:1120px)").addEventListener("change", function (m) { if (m.matches) menu.open = false; });
  }
  var links = [].slice.call(document.querySelectorAll('.hn nav.main a.item[href^="#"]'));
  function current() {
    var y = window.innerHeight * 0.35;
    links.forEach(function (a) {
      var s = document.getElementById(a.getAttribute("href").slice(1)), r = s && s.getBoundingClientRect();
      if (r && r.top <= y && r.bottom > y) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", current, { passive: true }); current();
})();
