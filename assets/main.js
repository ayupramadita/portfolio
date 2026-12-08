/* Renders assets/data.js into index.html. Each section renders on its own,
   so one bad entry can't blank the whole page. */
(function () {
  var D = window.PORTFOLIO;
  var $ = function (s) { return document.querySelector(s); };
  var showAppError = function () { var el = $("#appError"); if (el) el.hidden = false; };
  if (!D) { showAppError(); return; }

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  // Fills every [data-bind] with the matching meta value.
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var v = D.meta[el.getAttribute("data-bind")];
    if (v != null) el.textContent = v;
  });

  var email = D.meta.email;
  document.querySelectorAll("[data-cv]").forEach(function (a) { a.href = D.meta.cv; });
  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  var setSection = function (sel, html) {
    var el = $(sel);
    if (!el) return;
    try { el.innerHTML = html; } catch (err) {
      console.error("Render failed for " + sel, err);
    }
  };

  /* Inline icons (Bootstrap Icons, MIT): contact cards, certification cards
     and the certificate preview. WhatsApp shares the phone number. */
  var ICONS = {
    eye: "M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z",
    eyePupil: "M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z",
    x: "M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z",
    mail: "M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z",
    phone: "M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z",
    whatsapp: "M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z",
    linkedin: "M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z",
  };
  var waNumber = String(D.meta.phoneHref || "").replace(/\D/g, "");
  var liDisplay = String(D.meta.linkedin || "")
    .replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  var contactItems = [
    { icon: "mail", label: "Email", value: email, href: "mailto:" + email },
    { icon: "phone", label: "Phone", value: D.meta.phone, href: "tel:" + D.meta.phoneHref },
    { icon: "whatsapp", label: "WhatsApp", value: D.meta.phone, href: "https://wa.me/" + waNumber },
    { icon: "linkedin", label: "LinkedIn", value: liDisplay, href: D.meta.linkedin },
  ];
  setSection("#contactCards", contactItems.map(function (c) {
    return '<a class="contact-card" href="' + esc(c.href) + '" target="_blank" rel="noopener">' +
      '<span class="contact-card__icon" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="' + ICONS[c.icon] + '"/></svg></span>' +
      '<span class="contact-card__txt"><span class="contact-card__label">' + esc(c.label) + '</span>' +
      '<span class="contact-card__value">' + esc(c.value) + "</span></span></a>";
  }).join(""));

  /* Hero */
  var kicker = $("#heroKicker");
  if (kicker) kicker.textContent = D.meta.kicker;

  // Stats: numbers count up when scrolled into view (suffix like "+" is preserved).
  setSection("#stats", D.stats.map(function (s) {
    var m = String(s.v).match(/^(\d+)(.*)$/);
    var num = m ? m[1] : "";
    var suffix = m ? m[2] : "";
    return '<div><dt class="stat-v" data-count="' + esc(num) + '" data-suffix="' + esc(suffix) + '">' +
      esc(num ? "0" + suffix : s.v) + '</dt><dd class="stat-l">' + esc(s.l) + "</dd></div>";
  }).join(""));
  (function () {
    var statsEl = $("#stats");
    if (!statsEl) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var run = function () {
      statsEl.querySelectorAll(".stat-v").forEach(function (el) {
        var target = parseInt(el.getAttribute("data-count"), 10);
        var suffix = el.getAttribute("data-suffix") || "";
        if (isNaN(target)) { el.textContent = suffix; return; }
        if (reduce) { el.textContent = target + suffix; return; }
        var dur = 1300, t0 = null;
        var step = function (ts) {
          if (t0 === null) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };
    if (reduce || !("IntersectionObserver" in window)) { run(); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        run();
        io.disconnect();
      });
    }, { threshold: 0.4 });
    io.observe(statsEl);
  })();

  /* About + pillars */
  setSection("#aboutText", D.about.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""));
  setSection("#pillars", D.pillars.map(function (p, i) {
    return '<li class="pillar' + (i > 0 ? " pillar--alt" : "") + '">' +
      '<div class="pillar__head"><span class="pillar__code">' + esc(p.code) + '</span>' +
      '<h3 class="pillar__title">' + esc(p.title) + "</h3></div>" +
      '<p class="pillar__desc">' + esc(p.desc) + "</p></li>";
  }).join(""));
  var workMore = $("#workMore");
  if (workMore) { workMore.textContent = D.workMore || ""; workMore.hidden = !D.workMore; }

  /* Services: one row per service - its number, what I do, and the output (mint
     chips; they are not interactive, unlike the tool chips). The number follows
     the row order in data.js. Both lists here tell readers the position
     themselves, so the printed numbers are hidden from them. */
  var twoDigit = function (n) { return ("0" + n).slice(-2); };
  var serviceItems = D.services && D.services.items ? D.services.items : [];
  setSection("#svcList", serviceItems.map(function (s, i) {
    return '<li class="svc__row">' +
      '<span class="svc__n" aria-hidden="true">' + twoDigit(i + 1) + "</span>" +
      '<div class="svc__body">' +
      '<h3 class="svc__title">' + esc(s.title) + "</h3>" +
      '<p class="svc__text">' + esc(s.text) + "</p>" +
      '<div class="svc__out"><span class="svc__label">Output</span>' +
      '<ul class="svc__chips">' +
      (s.output || []).map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") +
      "</ul></div></div></li>";
  }).join(""));

  /* Process (second block of Services): four joined cards, numbered by their
     order in data.js. The list itself tells readers the step position, so the
     large number is hidden from them. */
  setSection("#processSteps", (D.process || []).map(function (st, i) {
    return '<li class="step">' +
      '<span class="step__n" aria-hidden="true">' + twoDigit(i + 1) + "</span>" +
      '<h4 class="step__title">' + esc(st.title) + "</h4>" +
      '<ul class="step__items">' +
      st.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
      "</ul></li>";
  }).join(""));

  /* Skills accordion - one group open at a time */
  setSection("#skillGroups", D.skills.map(function (g, i) {
    return '<li class="acc' + (i === 0 ? " is-open" : "") + '">' +
      '<h3 class="acc__h"><button class="acc__head" type="button" id="accHead' + i + '" aria-expanded="' + (i === 0 ? "true" : "false") + '" aria-controls="accBody' + i + '">' +
        '<span class="acc__title">' + esc(g.group) + '</span>' +
        '<span class="acc__meta">' + g.items.length + " items</span>" +
        '<svg class="acc__chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" /></svg>' +
      "</button></h3>" +
      '<div class="acc__body" id="accBody' + i + '" role="region" aria-labelledby="accHead' + i + '">' +
        '<div class="acc__inner"><ul class="acc__list">' +
          g.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
        "</ul></div></div></li>";
  }).join(""));

  var accItems = Array.prototype.slice.call(document.querySelectorAll("#skillGroups .acc"));
  function accSet(acc, open) {
    var head = acc.querySelector(".acc__head");
    var body = acc.querySelector(".acc__body");
    acc.classList.toggle("is-open", open);
    head.setAttribute("aria-expanded", open ? "true" : "false");
    body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
  }
  accItems.forEach(function (acc) {
    acc.querySelector(".acc__head").addEventListener("click", function () {
      var wasOpen = acc.classList.contains("is-open");
      // Auto-collapse whichever group is already open.
      accItems.forEach(function (a) { accSet(a, false); });
      if (!wasOpen) accSet(acc, true);
    });
  });
  accItems.forEach(function (acc) { accSet(acc, acc.classList.contains("is-open")); });
  setSection("#tools", D.tools.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join(""));
  /* Certifications: newest first (a stable sort, so same-year entries keep their
     data.js order). Each card is one button: the certificate as a thumbnail,
     then the year and the title. Hover and keyboard focus show an eye over the
     thumbnail (touch screens keep it in the corner); selecting the card opens
     the certificate in the preview dialog below. */
  var newestFirst = function (a, b) { return (parseInt(b.y, 10) || 0) - (parseInt(a.y, 10) || 0); };
  var certs = (D.certs || []).slice().sort(newestFirst);
  setSection("#certs", certs.map(function (c, i) {
    var text = '<span class="cert__year">' + esc(c.y) + "</span> " +
      '<span class="cert__title">' + esc(c.t) + "</span>" +
      (c.id ? ' <span class="sr-only">(Credential ID ' + esc(c.id) + ")</span>" : "") +
      ' <span class="sr-only">View certificate.</span>';
    if (!c.img) return '<li class="cert"><div class="cert__body">' + text + "</div></li>";
    return '<li class="cert"><button type="button" class="cert__btn" data-cert="' + i + '">' +
      '<span class="cert__media"><img src="' + esc(c.img) + '" alt="" loading="lazy" />' +
      '<span class="cert__eye" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="' + ICONS.eye + '"/><path d="' + ICONS.eyePupil + '"/></svg></span></span>' +
      '<span class="cert__body">' + text + "</span></button></li>";
  }).join(""));

  /* Certificate preview. A native <dialog> supplies the Esc key, the dimmed
     page and the focus return to the card; CSS stops the page behind it from
     scrolling while it is open. The preview shows the same file as the
     thumbnail, which the browser has already loaded. */
  var lightbox = document.getElementById("certLightbox");
  var certsList = document.getElementById("certs");
  if (lightbox && certsList) {
    var lbImg = document.getElementById("certLightboxImg");
    var lbYear = document.getElementById("certLightboxYear");
    var lbTitle = document.getElementById("certLightboxTitle");
    certsList.addEventListener("click", function (e) {
      var btn = e.target.closest(".cert__btn");
      if (!btn) return;
      var c = certs[Number(btn.getAttribute("data-cert"))];
      if (!c) return;
      // No dialog support: the certificate still opens, in its own tab.
      if (typeof lightbox.showModal !== "function") { window.open(c.img, "_blank"); return; }
      lbImg.src = c.img;
      lbImg.alt = "Certificate: " + c.t;
      lbYear.textContent = c.y;
      lbTitle.textContent = c.t;
      lightbox.showModal();
    });
    lightbox.querySelector(".lightbox__close").addEventListener("click", function () { lightbox.close(); });
    lightbox.addEventListener("click", function (e) {
      // A click on the backdrop reports the dialog itself as its target.
      if (e.target === lightbox) lightbox.close();
    });
  }

  /* Work cards */
  var roleChip = function (r) {
    var pm = /PM|Project Manager/i.test(r);
    return '<span class="rolechip' + (pm ? " rolechip--pm" : "") + '">' + esc(r) + "</span>";
  };
  var cardHtml = function (w) {
    var media;
    if (w.img) {
      media = '<img src="' + esc(w.img) + '" alt="' + esc(w.alt) + '" loading="lazy" />';
    } else if (w.logo) {
      media = '<img class="card__logo" src="' + esc(w.logo) + '" alt="' + esc(w.alt || (w.client + " logo")) + '" loading="lazy" />';
    } else {
      media = "<span>" + esc(w.title) + "</span>";
    }
    return '<li class="card" data-kind="' + esc(w.kind) + '">' +
      '<div class="card__media' + (w.img ? (w.fit === "contain" ? " card__media--contain" : "") : w.logo ? " card__media--logo" : " card__media--empty") + '">' +
      '<span class="card__kind">' + esc(w.kind) + "</span>" + media + "</div>" +
      '<div class="card__body">' +
      '<h3 class="card__title">' + esc(w.title) + "</h3>" +
      '<div class="card__meta"><span class="card__client">' + esc(w.client) + "</span>" +
      w.roles.map(roleChip).join("") + "</div>" +
      '<p class="card__blurb">' + esc(w.blurb) + "</p>" +
      '<a class="card__cta" href="' + esc(w.id) + '.html">Read case study <span aria-hidden="true">→</span></a>' +
      "</div></li>";
  };
  /* Newest first (owner request). The sort key is the latest year in "period"
     ("2024 - 2025" sorts as 2025, "Present" as this year); works without a period
     follow the dated ones. A stable sort, so equal keys keep their data.js order. */
  var workYear = function (w) {
    var p = String(w.period || "");
    if (/present|current/i.test(p)) return new Date().getFullYear();
    var years = p.match(/\d{4}/g);
    return years ? Math.max.apply(null, years) : 0;
  };
  setSection("#cards", D.works.slice().sort(function (a, b) {
    return workYear(b) - workYear(a);
  }).map(cardHtml).join(""));

  /* Work filter */
  var filters = document.querySelectorAll(".filter");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      document.querySelectorAll("#cards .card").forEach(function (card) {
        card.classList.toggle("is-hidden", f !== "all" && card.getAttribute("data-kind") !== f);
      });
    });
  });

  /* Experience: the three lead points per job are visible; a "Show All" button
     expands the rest (data.js puts the lead points first), and collapses back. */
  var TL_LEAD = 3;
  setSection("#timeline", D.experience.map(function (e) {
    var lis = e.points.map(function (p, i) {
      return "<li" + (i >= TL_LEAD ? ' class="tl__more" hidden' : "") + ">" + esc(p) + "</li>";
    }).join("");
    var toggle = e.points.length > TL_LEAD
      ? '<button type="button" class="tl__toggle" aria-expanded="false">Show All</button>'
      : "";
    return '<li class="tl"><div class="tl__head"><span class="tl__org">' + esc(e.org) + '</span>' +
      '<span class="tl__period">' + esc(e.period) + "</span></div>" +
      '<p class="tl__role">' + esc(e.role) + (e.place ? " · " + esc(e.place) : "") + "</p>" +
      '<ul class="tl__points">' + lis + "</ul>" + toggle + "</li>";
  }).join(""));
  document.querySelectorAll(".tl__toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var collapse = btn.getAttribute("aria-expanded") === "true";
      btn.closest(".tl").querySelectorAll(".tl__more").forEach(function (el) { el.hidden = collapse; });
      btn.setAttribute("aria-expanded", collapse ? "false" : "true");
      btn.textContent = collapse ? "Show All" : "Show Less";
    });
  });
  setSection("#edu", D.education.map(function (d) {
    return '<li><p class="edu__school">' + esc(d.school) + '</p><p class="edu__deg">' + esc(d.deg) +
      '</p><p class="edu__meta">' + esc(d.period) + " · GPA " + esc(d.gpa) + "</p></li>";
  }).join(""));

  /* Learning */
  setSection("#learn", D.learning.map(function (l) {
    return "<li><span class='learn__area'>" + esc(l.area) + "</span><p>" + esc(l.text) + "</p></li>";
  }).join(""));

  /* Anchor links (…/#work, …/#contact) must survive JS rendering: the browser
     jumps to the hash before the sections are filled in, so re-scroll once the
     content is in place - and again when web fonts arrive (they reflow the page
     after `load`). The skills accordion's first group also expands with a CSS
     transition right after init, shifting everything below it - so re-land once
     that transition settles (with a timeout fallback for reduced motion, where
     transitions never fire). Jumps are instant so they never animate over
     each other. */
  (function () {
    if (!location.hash) return;
    var jump = function () {
      var t = document.querySelector(location.hash);
      if (t) t.scrollIntoView({ behavior: "instant", block: "start" });
    };
    jump();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(jump);
    window.addEventListener("load", function () {
      jump();
      var done = false;
      var settle = function () { if (!done) { done = true; jump(); } };
      var body = document.querySelector("#skillGroups .acc__body");
      if (body) body.addEventListener("transitionend", function h(e) {
        if (e.propertyName === "max-height") {
          body.removeEventListener("transitionend", h);
          settle();
        }
      });
      setTimeout(settle, 800);
    });
  })();

  /* Specimen portrait: the photo frame leans gently toward the cursor. Decorative;
     skipped for reduced motion. */
  (function () {
    var stage = document.getElementById("specimen");
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var frame = stage.querySelector(".specimen__arch");
    if (!frame) return;
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      frame.style.transform = "rotate(" + (dx * 4).toFixed(2) + "deg) translate(" +
        (dx * 5).toFixed(1) + "px, " + (dy * 4).toFixed(1) + "px)";
    });
    stage.addEventListener("pointerleave", function () { frame.style.transform = ""; });
  })();

  /* Nav: the capsule turns more solid once the page scrolls, and the link of the
     section in view is marked (aria-current) so readers always know where they are. */
  (function () {
    var nav = document.querySelector(".nav");
    if (nav) {
      var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 24); };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    var links = Array.prototype.slice.call(document.querySelectorAll("#navLinks a[href^='#']"));
    var targets = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    if (!links.length) return;
    var current = null;
    var spy = function () {
      var line = window.scrollY + 150;
      var idx = -1;
      targets.forEach(function (t, i) {
        if (t && t.getBoundingClientRect().top + window.scrollY <= line) idx = i;
      });
      var link = idx >= 0 ? links[idx] : null;
      if (link === current) return;
      current = link;
      links.forEach(function (a) { a.removeAttribute("aria-current"); });
      if (link) link.setAttribute("aria-current", "true");
    };
    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", spy);
    spy();
  })();

  /* Mobile nav: the button is icon-only (the burger closes into an X through CSS
     on aria-expanded), so its accessible name follows the open state. */
  var burger = $("#burger"), links = $("#navLinks");
  if (burger && links) {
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

  /* QA run cards: rows check off one by one. Decorative, replays on demand.
     Each .run[data-run] picks its suite and plays when scrolled into view. */
  var RUN_SUITES = {
    regression: [
      { name: "auth · login flow", ms: "184ms" },
      { name: "api · GET /me", ms: "96ms" },
      { name: "ui · dashboard renders", ms: "141ms" },
      { name: "attendance · clock-in/out", ms: "291ms" },
      { name: "expense · claim approval", ms: "312ms" },
      { name: "report · export to excel", ms: "228ms" },
    ],
  };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function initRunCard(card) {
    var suite = RUN_SUITES[card.getAttribute("data-run")] || RUN_SUITES.regression;
    var rows = card.querySelector("[data-rows]"), bar = card.querySelector("[data-bar]"), status = card.querySelector("[data-status]");
    if (!rows || !bar || !status) return;
    var timers = [];
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function rowHtml(r, done) {
      return '<li' + (done ? ' class="is-in"' : "") + '><span class="run__mark run__mark--' + (done ? "pass" : "wait") + '"' +
        (done ? "" : ' aria-hidden="true"') + ">" + (done ? "✓" : "…") + "</span>" +
        '<span class="run__name">' + esc(r.name) + '</span><span class="run__ms">' + esc(r.ms) + "</span></li>";
    }
    function finished() {
      clearTimers();
      rows.innerHTML = suite.map(function (r) { return rowHtml(r, true); }).join("");
      bar.style.width = "100%";
      status.textContent = "all checks passed";
      status.classList.add("is-pass");
    }
    function play() {
      clearTimers();
      rows.innerHTML = suite.map(function (r) { return rowHtml(r, false); }).join("");
      bar.style.width = "0%";
      status.textContent = "running…";
      status.classList.remove("is-pass");
      var items = rows.querySelectorAll("li");
      suite.forEach(function (r, i) {
        timers.push(setTimeout(function () {
          items[i].classList.add("is-in");
          var mark = items[i].querySelector(".run__mark");
          mark.textContent = "✓";
          mark.classList.remove("run__mark--wait");
          mark.classList.add("run__mark--pass");
          bar.style.width = Math.round(((i + 1) / suite.length) * 100) + "%";
          if (i === suite.length - 1) {
            status.textContent = "all checks passed";
            status.classList.add("is-pass");
          }
        }, 420 * (i + 1)));
      });
    }
    var rerunBtn = card.querySelector("[data-rerun]");
    if (rerunBtn) rerunBtn.addEventListener("click", play);
    if (reduceMotion) { finished(); return; }
    if (!("IntersectionObserver" in window)) { play(); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        play();
        io.disconnect();
      });
    }, { threshold: 0.35 });
    io.observe(card);
  }
  document.querySelectorAll(".run[data-run]").forEach(initRunCard);
})();
