// Scroll reveal for the few elements that fade up (see "Scroll reveal" in
// src/styles/global.css). Loaded in <head> so the .js and .io classes are set
// before the first paint. Plain JS in public/ so it stays a tiny external file the
// Content-Security-Policy allows. Does nothing under reduced motion.
(function () {
  "use strict";
  var root = document.documentElement;
  if (!("IntersectionObserver" in window)) return;
  // Lets the phone bottom bar start hidden until its script decides (MobileBar.astro).
  root.classList.add("io");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.classList.add("js");

  function init() {
    var targets = document.querySelectorAll("[data-reveal]");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
    targets.forEach(function (el) {
      var items = el.querySelectorAll(":scope > ol > li, :scope > ul > li, :scope > dl > div");
      items.forEach(function (item, i) {
        item.style.setProperty("--i", String(i));
      });
      observer.observe(el);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
