/* ==========================================================================
   SportFON – galerija (uvećan prikaz slike)
   ========================================================================== */
(function () {
  "use strict";

  var items = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  var dialog = document.querySelector(".lightbox");
  if (!items.length || !dialog || typeof dialog.showModal !== "function") return;

  var img = dialog.querySelector(".lightbox__img");
  var caption = dialog.querySelector(".lightbox__caption");
  var current = 0;

  function show(index) {
    current = (index + items.length) % items.length;
    var thumb = items[current].querySelector("img");
    // data-full može da sadrži putanju do veće verzije slike
    img.src = items[current].getAttribute("data-full") || thumb.src;
    img.alt = thumb.alt;
    caption.textContent = thumb.alt;
  }

  items.forEach(function (item, i) {
    item.addEventListener("click", function () {
      show(i);
      dialog.showModal();
      document.body.classList.add("no-scroll");
    });
  });

  dialog.querySelector(".lightbox__close").addEventListener("click", function () { dialog.close(); });
  dialog.querySelector(".lightbox__prev").addEventListener("click", function () { show(current - 1); });
  dialog.querySelector(".lightbox__next").addEventListener("click", function () { show(current + 1); });

  // Klik na tamnu pozadinu zatvara prikaz
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog || e.target.classList.contains("lightbox__stage")) dialog.close();
  });

  dialog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  dialog.addEventListener("close", function () {
    document.body.classList.remove("no-scroll");
    items[current].focus();
  });
})();
