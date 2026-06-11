// Чебурчат landing — прогрессивное улучшение. Без зависимостей.
// Страница полностью читается и без JS; здесь только reveal-анимации,
// поведение FAQ-аккордеона и тень хедера при прокрутке.
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1) Reveal-on-scroll
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  }

  // 2) FAQ — открыт только один пункт за раз
  var faqItems = document.querySelectorAll(".faq__item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  // 3) Тень хедера после прокрутки
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 4) Карусель скриншотов — стрелки прокручивают трек
  var track = document.querySelector(".carousel__track");
  if (track) {
    var scrollByStep = function (dir) {
      var img = track.querySelector("img");
      var step = img ? img.clientWidth + 20 : track.clientWidth * 0.7;
      track.scrollBy({ left: dir * step, behavior: reduceMotion ? "auto" : "smooth" });
    };
    var prev = document.querySelector(".carousel__btn--prev");
    var next = document.querySelector(".carousel__btn--next");
    if (prev) prev.addEventListener("click", function () { scrollByStep(-1); });
    if (next) next.addEventListener("click", function () { scrollByStep(1); });
  }

  // 5) Мобильное меню — бургер
  var navToggle = document.querySelector(".nav-toggle");
  if (header && navToggle) {
    var setNav = function (open) {
      header.classList.toggle("nav-open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    navToggle.addEventListener("click", function () {
      setNav(!header.classList.contains("nav-open"));
    });
    header.querySelectorAll(".site-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });
  }
})();
