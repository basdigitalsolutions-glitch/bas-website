// Phone menu: close after a link is tapped, on a tap outside, or with Escape.
(function () {
  var m = document.querySelector(".bx-menu");
  if (!m) return;
  m.addEventListener("click", function (e) { if (e.target.closest(".bx-mlinks a")) m.open = false; });
  document.addEventListener("click", function (e) { if (m.open && !m.contains(e.target)) m.open = false; });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && m.open) { m.open = false; m.querySelector("summary").focus(); }
  });
})();
