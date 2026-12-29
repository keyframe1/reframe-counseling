// Quick exit. Loaded in <head>, before anything paints. The "Leave this site"
// link and the Escape key go to a neutral page, replacing this one in the tab's
// history. Earlier pages of this site are still behind it, so a flag in
// sessionStorage (this tab only, gone when it closes) sends the Back button
// straight out again. Opening the site on purpose clears the flag.
// Without JavaScript the link still works as a plain link.
// It can't erase the browser's history list; the Privacy page says so.
(function () {
  "use strict";
  var AWAY = "https://www.weather.gov/";
  var KEY = "left";

  function flag(value) {
    try {
      if (value === undefined) return sessionStorage.getItem(KEY) === "1";
      if (value) sessionStorage.setItem(KEY, "1");
      else sessionStorage.removeItem(KEY);
    } catch (e) {
      // Storage can be blocked. Leaving still works.
    }
    return false;
  }

  function leave() {
    flag(true);
    // Blank at once, in case the next page is slow to load.
    document.documentElement.classList.add("leaving");
    document.title = "";
    // Don't tell the next site where the visitor came from.
    var meta = document.createElement("meta");
    meta.name = "referrer";
    meta.content = "no-referrer";
    document.head.appendChild(meta);
    location.replace(AWAY);
  }

  var nav = performance.getEntriesByType("navigation")[0];
  if (flag() && nav && nav.type === "back_forward") {
    leave();
    return;
  }
  flag(false);

  // Pages the browser kept in memory don't reload when Back is pressed.
  window.addEventListener("pageshow", function (event) {
    if (event.persisted && flag()) leave();
  });

  document.addEventListener("click", function (event) {
    if (!(event.target instanceof Element) || !event.target.closest("[data-exit]")) return;
    event.preventDefault();
    leave();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || event.isComposing) return;
    // With the menu open, Escape closes the menu first (Header.astro).
    if (document.querySelector("[data-header][data-open]")) return;
    leave();
  });
})();
