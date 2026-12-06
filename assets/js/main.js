/* ==========================================================================
   SportFON – navigacija i zajednička logika za sve stranice
   ========================================================================== */
(function () {
  "use strict";

  var burger = document.querySelector(".navbar__burger");
  var menu = document.getElementById("nav-menu");
  var closeBtn = document.querySelector(".navbar__close");
  var overlay = document.querySelector(".nav-overlay");
  var dropdowns = document.querySelectorAll(".navbar__dropdown");
  var mobileQuery = window.matchMedia("(max-width: 900px)");

  /* ---------- Mobilni meni ---------- */
  function isMenuOpen() {
    return menu.classList.contains("is-open");
  }

  function openMenu() {
    menu.classList.add("is-open");
    overlay.classList.add("is-visible");
    burger.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
    closeBtn.focus();
  }

  function closeMenu(returnFocus) {
    if (!isMenuOpen()) return;
    menu.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
    if (returnFocus) burger.focus();
  }

  if (burger && menu && closeBtn && overlay) {
    burger.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", function () { closeMenu(true); });
    overlay.addEventListener("click", function () { closeMenu(true); });

    // Zadržava fokus tastature unutar otvorenog menija
    menu.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || !isMenuOpen()) return;
      var focusable = Array.prototype.filter.call(
        menu.querySelectorAll("a, button"),
        function (el) { return el.offsetParent !== null; }
      );
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- Padajući meni "Timovi" ---------- */
  function closeDropdowns() {
    dropdowns.forEach(function (dd) {
      dd.classList.remove("is-open");
      dd.querySelector(".navbar__dropdown-toggle").setAttribute("aria-expanded", "false");
    });
  }

  dropdowns.forEach(function (dd) {
    var toggle = dd.querySelector(".navbar__dropdown-toggle");
    toggle.addEventListener("click", function () {
      var open = dd.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  });

  // Klik van padajućeg menija ga zatvara (samo na desktopu)
  document.addEventListener("click", function (e) {
    if (mobileQuery.matches) return;
    if (!e.target.closest(".navbar__dropdown")) closeDropdowns();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (isMenuOpen()) {
      closeMenu(true);
    } else {
      closeDropdowns();
    }
  });

  // Pri prelasku na desktop veličinu zatvara mobilni meni
  function handleBreakpoint(e) {
    if (!e.matches) closeMenu(false);
    closeDropdowns();
  }

  if (mobileQuery.addEventListener) {
    mobileQuery.addEventListener("change", handleBreakpoint);
  } else {
    mobileQuery.addListener(handleBreakpoint); // stariji Safari
  }

  /* ---------- Tekuća godina u futeru ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
