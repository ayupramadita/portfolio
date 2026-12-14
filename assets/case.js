/* Renders one case study from window.PORTFOLIO.pages into the thin <id>.html shell.
   The shell sets window.CASE_PAGE before this file loads. */
(function () {
  var D = window.PORTFOLIO;
  var root = document.getElementById("caseRoot");
  var showAppError = function () { var el = document.getElementById("appError"); if (el) el.hidden = false; };
  if (!D || !D.pages || !window.CASE_PAGE || !D.pages[window.CASE_PAGE] || !root) { showAppError(); return; }

  var p = D.pages[window.CASE_PAGE];
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  document.title = p.title + " · Ayu Pramadita Dewi";

  /* Nav + footer behaviour that main.js handles on the home page: CV link
     target, mobile menu, copyright year. */
  document.querySelectorAll("[data-cv]").forEach(function (a) { a.href = D.meta.cv; });
  /* The floating nav capsule turns more solid once the page scrolls (main.js
     does the same on the home page). */
  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  var burger = document.getElementById("burger"), links = document.getElementById("navLinks");
  if (burger && links) {
    // Icon-only button: its accessible name follows the open state (as in main.js).
    var setMenu = function (open) {
      links.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    burger.addEventListener("click", function () { setMenu(!links.classList.contains("is-open")); });
    links.addEventListener("click", function (ev) {
      if (ev.target.tagName === "A") setMenu(false);
    });
  }

  var roleChip = function (r) {
    var pm = /Project Manager|PM/i.test(r);
    return '<span class="rolechip' + (pm ? " rolechip--pm" : "") + '">' + esc(r) + "</span>";
  };
  var list = function (items) {
    return "<ul>" + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  };

  /* Screens slider: cross-fades between the images and advances every 5 seconds
     while in view. It pauses on hover, while a control has focus, in a hidden
     tab, and from its pause button; prefers-reduced-motion keeps it manual. */
  var SLIDE_MS = 5000;
  var sliderHtml = function (imgs) {
    var n = imgs.length;
    var chev = function (d) { return '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    return '<div class="slider is-paused" data-slider role="group" aria-roledescription="carousel" aria-label="Screens">' +
      '<div class="slider__track">' + imgs.map(function (im, i) {
        return '<li class="slider__slide' + (i ? "" : " is-active") + '" role="group" aria-roledescription="slide" aria-label="' +
          (i + 1) + " of " + n + '"' + (i ? ' aria-hidden="true"' : "") + ">" +
          '<img src="' + esc(im.src) + '" alt="' + esc(im.alt) + '" loading="lazy" decoding="async" /></li>';
      }).join("") + "</div>" +
      '<div class="slider__bar">' +
      '<p class="slider__cap"><span class="slider__count" data-count>1 / ' + n + "</span><span data-caption>" + esc(imgs[0].caption) + "</span></p>" +
      '<div class="slider__ctrl">' +
      '<button type="button" class="slider__btn" data-prev aria-label="Previous screen">' + chev("M10 3 5 8l5 5") + "</button>" +
      '<div class="slider__dots">' + imgs.map(function (im, i) {
        return '<button type="button" class="slider__dot' + (i ? "" : " is-active") + '" data-go="' + i + '" aria-label="Go to screen ' +
          (i + 1) + '"' + (i ? "" : ' aria-current="true"') + '><span class="slider__fill" aria-hidden="true"></span></button>';
      }).join("") + "</div>" +
      '<button type="button" class="slider__btn" data-next aria-label="Next screen">' + chev("M6 3l5 5-5 5") + "</button>" +
      '<button type="button" class="slider__btn slider__btn--toggle" data-toggle aria-label="Pause slideshow" aria-pressed="false">' +
        '<svg class="slider__ico-pause" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10"/></svg>' +
        '<svg class="slider__ico-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3l8 5-8 5z"/></svg>' +
      "</button></div></div></div>";
  };
  function initSlider(imgs) {
    var slider = root.querySelector("[data-slider]");
    if (!slider) return;
    var slides = slider.querySelectorAll(".slider__slide"), dots = slider.querySelectorAll(".slider__dot");
    var countEl = slider.querySelector("[data-count]"), capEl = slider.querySelector("[data-caption]");
    var toggle = slider.querySelector("[data-toggle]");
    var n = imgs.length, index = 0;
    var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    var reduce = mq.matches, userPaused = false;
    var inView = !("IntersectionObserver" in window), hovered = false, focused = false;
    var timer = null, startedAt = 0, remain = SLIDE_MS;
    slider.style.setProperty("--slide-ms", SLIDE_MS + "ms");

    function start() {
      startedAt = Date.now();
      slider.classList.remove("is-paused");
      timer = setTimeout(tick, remain);
    }
    // Freezes the countdown where it is, so resuming never jumps ahead.
    function stop() {
      clearTimeout(timer); timer = null;
      remain = Math.max(400, remain - (Date.now() - startedAt));
      slider.classList.add("is-paused");
    }
    function sync() {
      var can = !reduce && !userPaused && inView && !hovered && !focused && !document.hidden;
      slider.classList.toggle("is-stopped", userPaused || reduce);
      if (toggle) {
        toggle.hidden = reduce;
        toggle.setAttribute("aria-pressed", userPaused ? "true" : "false");
        toggle.setAttribute("aria-label", userPaused ? "Play slideshow" : "Pause slideshow");
      }
      if (can && !timer) start(); else if (!can && timer) stop();
    }
    function go(i) {
      if (i === index) return;
      [slides, dots].forEach(function (list) {
        list[index].classList.remove("is-active");
        list[i].classList.add("is-active");
      });
      slides[index].setAttribute("aria-hidden", "true");
      slides[i].removeAttribute("aria-hidden");
      dots[index].removeAttribute("aria-current");
      dots[i].setAttribute("aria-current", "true");
      index = i;
      countEl.textContent = (i + 1) + " / " + n;
      capEl.textContent = imgs[i].caption || "";
      remain = SLIDE_MS;                 // every change starts a fresh interval
      clearTimeout(timer); timer = null;
      sync();
    }
    function tick() {
      timer = null;
      var next = (index + 1) % n, img = slides[next].querySelector("img");
      if (img && !img.complete) { remain = 300; start(); return; }   // wait for a slow image
      go(next);
    }

    slider.querySelector("[data-prev]").addEventListener("click", function () { go((index - 1 + n) % n); });
    slider.querySelector("[data-next]").addEventListener("click", function () { go((index + 1) % n); });
    dots.forEach(function (d) {
      d.addEventListener("click", function () { go(parseInt(d.getAttribute("data-go"), 10)); });
    });
    if (toggle) toggle.addEventListener("click", function () { userPaused = !userPaused; remain = SLIDE_MS; sync(); });
    slider.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") { hovered = true; sync(); } });
    slider.addEventListener("pointerleave", function (e) { if (e.pointerType !== "touch") { hovered = false; sync(); } });
    slider.addEventListener("focusin", function () { focused = true; sync(); });
    slider.addEventListener("focusout", function (ev) { focused = slider.contains(ev.relatedTarget); sync(); });
    document.addEventListener("visibilitychange", sync);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { inView = en.isIntersecting; sync(); });
      }, { threshold: 0.15 }).observe(slider);
    }
    var onMotionChange = function () { reduce = mq.matches; remain = SLIDE_MS; sync(); };
    if (mq.addEventListener) mq.addEventListener("change", onMotionChange);
    sync();
  }

  var html = "";

  // Header
  html += '<section class="case-hero"><div class="wrap">' +
    '<a class="case-hero__back" href="./">← Back to all work</a>' +
    '<span class="case-hero__kind">' + esc(p.kind) + "</span>" +
    "<h1>" + esc(p.title) + "</h1>" +
    '<p class="case-hero__sub">' + esc(p.subtitle) + "</p>" +
    '<div class="case-hero__roles">' + p.roles.map(roleChip).join("") + "</div>" +
    /* Optional per-case action link (e.g. a live demo), shown as a pill button
       next to an optional credential hint chip. */
    (p.link && p.link.url
      ? '<div class="case-hero__roles">' +
        '<a class="btn btn--solid" href="' + esc(p.link.url) + '" target="_blank" rel="noopener">' +
        esc(p.link.label || "Live demo") + "</a>" +
        (p.link.hint ? '<span class="rolechip">' + esc(p.link.hint) + "</span>" : "") +
        "</div>"
      : "") +
    '<dl class="case-meta">' + p.meta.map(function (m) {
      return "<div><dt>" + esc(m[0]) + "</dt><dd>" + esc(m[1]) + "</dd></div>";
    }).join("") + "</dl>";

  // Intro
  html += '<div class="case-section">' + p.intro.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>";

  // Sections
  p.sections.forEach(function (s) {
    html += '<div class="case-section"><h2>' + esc(s.h) + "</h2>" + list(s.list) + "</div>";
  });

  // Images: with `slider: true` and several images they become the slider above
  // (opt-in per page); otherwise they stay a grid of figures.
  if (p.slider && p.images && p.images.length > 1) {
    html += '<div class="case-section"><h2>Screens</h2>' + sliderHtml(p.images) + "</div>";
  } else if (p.images && p.images.length) {
    html += '<div class="case-section"><h2>Screens</h2><div class="case-gallery">' +
      p.images.map(function (im) {
        return "<figure><img src='" + esc(im.src) + "' alt='" + esc(im.alt) + "' loading='lazy' />" +
          "<figcaption>" + esc(im.caption) + "</figcaption></figure>";
      }).join("") + "</div></div>";
  }

  // Highlights
  if (p.highlights && p.highlights.length) {
    html += '<div class="case-section"><h2>Highlights</h2><div class="case-highlights">' + list(p.highlights) + "</div></div>";
  }

  // Tools
  if (p.tools && p.tools.length) {
    html += '<div class="case-section"><h2>Tools</h2><ul class="case-tools">' +
      p.tools.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
  }

  // Next navigation
  var next = p.next ? D.pages[p.next] : null;
  html += '</div></section><nav class="case-nav wrap" aria-label="More work">';
  if (next) {
    html += '<a href="' + esc(p.next) + '.html"><span>Next case study</span>' + esc(next.title) + " — " + esc(next.subtitle) + "</a>";
  } else {
    html += "<span></span>";
  }
  html += '<a class="case-nav__all" href="./#work">All work</a></nav>';

  root.innerHTML = html;
  if (p.slider && p.images && p.images.length > 1) initSlider(p.images);
})();
