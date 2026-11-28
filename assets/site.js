// Language toggle + screenshot strip helpers. Self-hosted, no network.
// Loaded synchronously in <head> so html[data-lang] is set before first paint.
// Without JS, html has no data-lang and both languages stay visible.
(function () {
  var root = document.documentElement;
  var KEY = "lang";
  var lang = "zh";
  try { if (localStorage.getItem(KEY) === "en") lang = "en"; } catch (e) {}

  function apply(next) {
    lang = next;
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "en" ? "en" : "zh-Hant");
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang));
    });
    document.querySelectorAll("[data-alt-en]").forEach(function (img) {
      if (!img.hasAttribute("data-alt-zh")) img.setAttribute("data-alt-zh", img.getAttribute("alt") || "");
      img.setAttribute("alt", img.getAttribute(lang === "en" ? "data-alt-en" : "data-alt-zh"));
    });
  }
  apply(lang);

  // Screenshot strip: only expose it as a focusable scroll region when it actually overflows.
  function syncShots() {
    document.querySelectorAll(".shots").forEach(function (el) {
      var scrolls = el.scrollWidth > el.clientWidth + 1;
      if (scrolls) { el.setAttribute("tabindex", "0"); el.setAttribute("role", "region"); }
      else { el.removeAttribute("tabindex"); el.removeAttribute("role"); }
      var hint = document.querySelector(".hint[data-for='" + el.id + "']");
      if (hint) hint.hidden = !scrolls;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        apply(b.getAttribute("data-set-lang"));
        try { localStorage.setItem(KEY, lang); } catch (e) {}
      });
    });
    apply(lang);
    syncShots();
    window.addEventListener("resize", syncShots);
  });
})();
