// Language + theme toggles and screenshot strip helpers. Self-hosted, no network.
// Loaded synchronously in <head> so html[data-lang] / html[data-theme] are set before first paint.
// Without JS, html has no data-lang (both languages stay visible) and the CSS base theme (dark) applies.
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

  // Theme: dark by default regardless of the OS setting (mirrors the app); light is opt-in.
  var THEME_KEY = "theme";
  var THEME_COLOR = { dark: "#0F131A", light: "#F8F9FC" };
  var theme = "dark";
  try { if (localStorage.getItem(THEME_KEY) === "light") theme = "light"; } catch (e) {}

  function applyTheme(next) {
    theme = next;
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLOR[theme]);
    document.querySelectorAll("[data-set-theme]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-theme") === theme));
    });
  }
  applyTheme(theme);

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
    document.querySelectorAll("[data-set-theme]").forEach(function (b) {
      b.addEventListener("click", function () {
        applyTheme(b.getAttribute("data-set-theme"));
        try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
      });
    });
    apply(lang);
    applyTheme(theme);
    syncShots();
    window.addEventListener("resize", syncShots);
  });
})();
