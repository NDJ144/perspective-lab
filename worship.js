/* =========================================================================
   The Heart of Worship — interactive teaching deck
   1) Slide engine: nav, fragments, progress, hash, swipe, overview, a11y
   2) Per-slide visualization modules
   No build step. Plain JS.
   ========================================================================= */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";

  var deck = document.getElementById("deck");
  var stage = document.getElementById("deckMain");
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var total = slides.length;
  if (!stage || !total) return;

  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var progressBar = document.getElementById("progressBar");
  var counter = document.getElementById("counter");
  var overview = document.getElementById("overview");
  var overviewGrid = document.getElementById("overviewGrid");
  var overviewBtn = document.getElementById("overviewBtn");
  var overviewClose = document.getElementById("overviewClose");
  var fullscreenBtn = document.getElementById("fullscreenBtn");

  var supportsInert = "inert" in HTMLElement.prototype;
  var current = 0;
  var curFrag = 0;
  var firstRender = true;
  var overviewOpen = false;

  /* ----------------------------- Fragments ------------------------------ */
  function fragmentsOf(i) {
    var s = slides[i];
    if (!s.__frags) {
      s.__frags = Array.prototype.slice.call(s.querySelectorAll("[data-fragment]"));
    }
    return s.__frags;
  }

  function applyFragments(i, count) {
    var fr = fragmentsOf(i);
    fr.forEach(function (el, j) {
      el.classList.toggle("is-revealed", j < count);
      el.classList.toggle("is-current", j === count - 1);
    });
  }

  /* ------------------------------ Fit-to-box ---------------------------- */
  // Scale the active slide's content down (never up) so it always fits inside
  // the stage — no clipped titles, no cut-off footers, no scrolling needed.
  var fitRaf = null;

  function fitSlide(i) {
    var s = slides[i];
    if (!s) return;
    var inner = s.querySelector(".slide__inner");
    if (!inner) return;

    inner.style.zoom = ""; // reset to natural size before measuring
    var cs = window.getComputedStyle(s);
    var availH = s.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    var availW = s.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var natH = inner.offsetHeight;
    var natW = inner.offsetWidth;
    if (natH <= 0 || availH <= 0) return;

    var scale = Math.min(availH / natH, availW / natW, 1);
    if (scale < 1) {
      // Keep the deck readable. Tall slides may scroll rather than becoming tiny.
      inner.style.zoom = String(Math.max(scale * 0.97, 0.82));
    }
  }

  function scheduleFit() {
    if (fitRaf) cancelAnimationFrame(fitRaf);
    fitRaf = requestAnimationFrame(function () {
      fitRaf = null;
      fitSlide(current);
    });
  }

  /* ------------------------------ Navigation ---------------------------- */
  function setSlide(i, count) {
    current = i;
    curFrag = count;

    slides.forEach(function (s, idx) {
      var active = idx === i;
      s.classList.toggle("is-active", active);
      s.classList.toggle("is-live", active);
      s.setAttribute("aria-hidden", active ? "false" : "true");
      if (supportsInert) s.inert = !active;
    });

    applyFragments(i, count);
    slides[i].scrollTop = 0;
    scheduleFit();
    updateChrome();
    syncHash();

    if (!firstRender) {
      slides[i].focus({ preventScroll: true });
    }
  }

  // dir: "fwd" reveals one fragment; "back"/"jump" reveals all
  function show(i, dir) {
    i = Math.max(0, Math.min(total - 1, i));
    var fr = fragmentsOf(i);
    var count;
    if (fr.length === 0) count = 0;
    else if (dir === "fwd") count = 1;
    else count = fr.length;
    setSlide(i, count);
  }

  function next() {
    var fr = fragmentsOf(current);
    if (fr.length && curFrag < fr.length) {
      curFrag++;
      applyFragments(current, curFrag);
      updateChrome();
      return;
    }
    if (current < total - 1) show(current + 1, "fwd");
  }

  function prev() {
    var fr = fragmentsOf(current);
    var minFrag = fr.length ? 1 : 0;
    if (fr.length && curFrag > minFrag) {
      curFrag--;
      applyFragments(current, curFrag);
      updateChrome();
      return;
    }
    if (current > 0) show(current - 1, "back");
  }

  /* -------------------------------- Chrome ------------------------------ */
  function updateChrome() {
    var fr = fragmentsOf(current);
    var sub = fr.length ? curFrag / fr.length : 1;
    var pct = ((current + sub) / total) * 100;
    if (progressBar) progressBar.style.width = pct.toFixed(2) + "%";
    if (counter) counter.textContent = current + 1 + " / " + total;

    var minFrag = fr.length ? 1 : 0;
    var atStart = current === 0 && curFrag <= minFrag;
    var atEnd = current === total - 1 && curFrag >= fr.length;
    if (prevBtn) prevBtn.disabled = atStart;
    if (nextBtn) nextBtn.disabled = atEnd;

    var cards = overviewGrid ? overviewGrid.querySelectorAll(".ov-card") : [];
    Array.prototype.forEach.call(cards, function (c, idx) {
      c.classList.toggle("is-current", idx === current);
    });
  }

  function syncHash() {
    var id = "#" + slides[current].id;
    if (location.hash !== id) {
      try {
        history.replaceState(null, "", id);
      } catch (e) {
        /* file:// may block replaceState; ignore */
      }
    }
  }

  /* ------------------------------- Overview ----------------------------- */
  function buildOverview() {
    if (!overviewGrid) return;
    var frag = document.createDocumentFragment();
    slides.forEach(function (s, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ov-card";
      var num = s.getAttribute("data-num") || String(idx + 1);
      var title = s.getAttribute("data-title") || s.id;
      btn.innerHTML = "<b>" + num + "</b><span>" + title + "</span>";
      btn.addEventListener("click", function () {
        closeOverview();
        show(idx, "jump");
      });
      frag.appendChild(btn);
    });
    overviewGrid.appendChild(frag);
  }

  function openOverview() {
    if (!overview || overviewOpen) return;
    overviewOpen = true;
    overview.hidden = false;
    if (overviewBtn) overviewBtn.setAttribute("aria-expanded", "true");
    updateChrome();
    if (overviewClose) overviewClose.focus();
  }

  function closeOverview() {
    if (!overview || !overviewOpen) return;
    overviewOpen = false;
    overview.hidden = true;
    if (overviewBtn) {
      overviewBtn.setAttribute("aria-expanded", "false");
      overviewBtn.focus();
    }
  }

  /* ------------------------------ Fullscreen ---------------------------- */
  function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        var req = deck.requestFullscreen || deck.webkitRequestFullscreen;
        if (req) req.call(deck);
      } else {
        var exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) exit.call(document);
      }
    } catch (e) {
      /* fullscreen unavailable; ignore */
    }
  }

  /* -------------------------------- Input ------------------------------- */
  function onKey(e) {
    if (overviewOpen) {
      if (e.key === "Escape") closeOverview();
      return;
    }
    var t = e.target;
    var tag = t && t.tagName;
    var isRange = tag === "INPUT" && t.type === "range";

    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        if (isRange) return;
        e.preventDefault();
        next();
        break;
      case "PageDown":
        e.preventDefault();
        next();
        break;
      case " ":
      case "Spacebar":
        if (tag === "BUTTON" || tag === "A" || tag === "INPUT") return;
        e.preventDefault();
        next();
        break;
      case "ArrowLeft":
      case "ArrowUp":
        if (isRange) return;
        e.preventDefault();
        prev();
        break;
      case "PageUp":
        e.preventDefault();
        prev();
        break;
      case "Home":
        e.preventDefault();
        show(0, "jump");
        break;
      case "End":
        e.preventDefault();
        show(total - 1, "jump");
        break;
      case "m":
      case "M":
        openOverview();
        break;
      case "f":
      case "F":
        toggleFullscreen();
        break;
    }
  }

  function wireInput() {
    window.addEventListener("keydown", onKey);
    if (prevBtn) prevBtn.addEventListener("click", prev);
    if (nextBtn) nextBtn.addEventListener("click", next);
    if (overviewBtn) overviewBtn.addEventListener("click", openOverview);
    if (overviewClose) overviewClose.addEventListener("click", closeOverview);
    if (fullscreenBtn) fullscreenBtn.addEventListener("click", toggleFullscreen);
    if (overview) {
      overview.addEventListener("click", function (e) {
        if (e.target === overview) closeOverview();
      });
    }

    // Click empty areas of a slide to advance (ignore interactive zones).
    stage.addEventListener("click", function (e) {
      if (e.target.closest("button, a, input, label, select, textarea, [data-interactive]")) return;
      if (window.getSelection && String(window.getSelection())) return;
      next();
    });

    // Touch swipe.
    var tx = null, ty = null;
    stage.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches.length !== 1) { tx = null; return; }
        if (e.target.closest("input[type=range], [data-interactive]")) { tx = null; return; }
        tx = e.touches[0].clientX;
        ty = e.touches[0].clientY;
      },
      { passive: true }
    );
    stage.addEventListener(
      "touchend",
      function (e) {
        if (tx == null) return;
        var dx = e.changedTouches[0].clientX - tx;
        var dy = e.changedTouches[0].clientY - ty;
        tx = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) next();
          else prev();
        }
      },
      { passive: true }
    );

    window.addEventListener("hashchange", function () {
      var id = location.hash.replace("#", "");
      var idx = slides.findIndex(function (s) { return s.id === id; });
      if (idx >= 0 && idx !== current) show(idx, "jump");
    });

    // Re-fit the active slide whenever the available space changes.
    window.addEventListener("resize", scheduleFit);
    document.addEventListener("fullscreenchange", scheduleFit);
    document.addEventListener("webkitfullscreenchange", scheduleFit);
  }

  /* ===================== VISUALIZATION MODULES ========================== */

  function initScale() {
    var range = document.getElementById("scaleRange");
    var fill = document.getElementById("scaleFill");
    var thumb = document.getElementById("scaleThumb");
    var here = document.getElementById("scaleHere");
    var note = document.getElementById("scaleNote");
    if (!range) return;

    var steps = [
      { here: "An atom", note: "\u2026 crying out to the Infinite." },
      { here: "A speck of dust", note: "\u2026 still nothing before Him." },
      { here: "A human being", note: "\u2026 small, yet deeply loved." },
      { here: "The whole Earth", note: "\u2026 a grain held in His hand." },
      { here: "A blazing star", note: "\u2026 a spark He set in place." },
      { here: "An entire galaxy", note: "\u2026 and God is greater still." }
    ];

    function render() {
      var v = +range.value;
      var pct = 8 + (v / 5) * 77; // never reaches "GOD" at the far right
      if (fill) fill.style.width = pct + "%";
      if (thumb) thumb.style.left = pct + "%";
      if (here) here.textContent = steps[v].here;
      if (note) note.textContent = steps[v].note;
    }
    range.addEventListener("input", render);
    render();

    var quotes = {
      pharisee: {
        text: "\u201cGod, I thank you that I am not like other men\u2026\u201d",
        verdict: "\u2014 that\u2019s not even a prayer."
      },
      tax: {
        text: "\u201cGod, have mercy on me, a sinner.\u201d",
        verdict: "\u2014 this man went home justified."
      }
    };
    var qText = document.getElementById("prayerQuote");
    var qVerdict = document.getElementById("prayerVerdict");
    Array.prototype.forEach.call(document.querySelectorAll(".prayer-btn"), function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".prayer-btn").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var q = quotes[btn.getAttribute("data-prayer")];
        if (qText) {
          qText.firstChild.textContent = q.text + " ";
        }
        if (qVerdict) qVerdict.textContent = q.verdict;
      });
    });
  }

  function initIdentity() {
    var desc = document.getElementById("facetDesc");
    var facets = document.querySelectorAll(".facet");
    if (!desc || !facets.length) return;
    var texts = {
      parent: "He loves us as a Father \u2014 so we come with warmth and trust.",
      king: "He reigns as King \u2014 so we come with honor, as royalty before the throne.",
      judge: "He judges with justice \u2014 so we come with reverence and a clean heart."
    };
    Array.prototype.forEach.call(facets, function (btn) {
      btn.addEventListener("click", function () {
        Array.prototype.forEach.call(facets, function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        desc.textContent = texts[btn.getAttribute("data-facet")] || "";
      });
    });
  }

  function initPrep() {
    var items = document.querySelectorAll(".consecrate__item");
    var banner = document.getElementById("consecrateBanner");
    if (!items.length) return;
    function refresh() {
      var done = 0;
      Array.prototype.forEach.call(items, function (it) {
        if (it.classList.contains("is-checked")) done++;
      });
      if (banner) banner.hidden = done < items.length;
    }
    Array.prototype.forEach.call(items, function (it) {
      it.addEventListener("click", function () {
        it.classList.toggle("is-checked");
        refresh();
      });
    });
  }

  function initFire() {
    var desc = document.getElementById("wheelDesc");
    var ps = document.querySelectorAll(".wheel__p");
    if (!desc || !ps.length) return;
    var texts = {
      prep: "<strong>Preparation</strong> \u2014 come ready in body and heart, like David tuning his harp before the battle.",
      praise: "<strong>Praise</strong> \u2014 lift your voice; a Zion\u2019s strength is heard in its song.",
      pray: "<strong>Prayer</strong> \u2014 stay awake and ask; the warm nest where the word takes root.",
      part: "<strong>Participation</strong> \u2014 lean into the sermon, say \u201cAmen,\u201d and receive."
    };
    Array.prototype.forEach.call(ps, function (btn) {
      btn.addEventListener("click", function () {
        Array.prototype.forEach.call(ps, function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        desc.innerHTML = texts[btn.getAttribute("data-p")] || "";
      });
    });
  }

  function initWidow() {
    var viz = document.getElementById("vizWidow");
    var verdict = document.getElementById("widowVerdict");
    if (!viz) return;
    var texts = {
      human: "By amount, the rich gave far more \u2014 the widow gave the least.",
      god: "She gave the most \u2014 two coins, but all she had to live on."
    };
    viz.dataset.view = "human";
    Array.prototype.forEach.call(viz.querySelectorAll(".view-btn"), function (btn) {
      btn.addEventListener("click", function () {
        viz.querySelectorAll(".view-btn").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var v = btn.getAttribute("data-view");
        viz.dataset.view = v;
        if (verdict) verdict.textContent = texts[v];
      });
    });
  }

  function initSeed() {
    var garden = document.getElementById("garden");
    var verdict = document.getElementById("seedVerdict");
    if (!garden) return;
    var texts = {
      winter: "In winter, even the greatest seed lies dormant. The word cannot grow.",
      warm: "In a warm nest, the same seed springs to life \u2014 the word takes root."
    };
    var btns = garden.parentNode.querySelectorAll(".view-btn");
    Array.prototype.forEach.call(btns, function (btn) {
      btn.addEventListener("click", function () {
        btns.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var c = btn.getAttribute("data-cond");
        garden.dataset.state = c;
        if (verdict) verdict.textContent = texts[c];
      });
    });
  }

  function initInversion() {
    var inv = document.getElementById("inversion");
    var gaze = document.getElementById("inversionGaze");
    var verdict = document.getElementById("inversionVerdict");
    if (!inv) return;
    var data = {
      humble: { gaze: "\u2193", verdict: "Humble yourself now, and you will look <strong>down from heaven</strong>." },
      proud: { gaze: "\u2191", verdict: "Exalt yourself now, and you will look <strong>up from hell</strong>." }
    };
    var btns = inv.parentNode.querySelectorAll(".view-btn");
    Array.prototype.forEach.call(btns, function (btn) {
      btn.addEventListener("click", function () {
        btns.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var p = btn.getAttribute("data-pose");
        inv.dataset.state = p;
        if (gaze) gaze.textContent = data[p].gaze;
        if (verdict) verdict.innerHTML = data[p].verdict;
      });
    });
  }

  function initPraise() {
    var range = document.getElementById("praiseRange");
    var strength = document.getElementById("meterStrength");
    var dark = document.getElementById("meterDark");
    var seatsWrap = document.getElementById("seats");
    var eq = document.getElementById("equalizer");
    var verdict = document.getElementById("praiseVerdict");
    if (!range) return;

    var SEATS = 20;
    if (seatsWrap && !seatsWrap.children.length) {
      for (var i = 0; i < SEATS; i++) seatsWrap.appendChild(document.createElement("span"));
    }
    var seatEls = seatsWrap ? seatsWrap.children : [];

    function render() {
      var v = +range.value;
      if (strength) strength.style.width = v + "%";
      if (dark) dark.style.width = v + "%";
      if (eq) eq.style.setProperty("--eq", 18 + v * 0.72 + "%");
      var filled = Math.round((v / 100) * SEATS);
      Array.prototype.forEach.call(seatEls, function (s, idx) {
        s.classList.toggle("is-filled", idx < filled);
      });
      if (verdict) {
        var msg;
        if (v < 15) msg = "Silence. The room feels empty.";
        else if (v < 40) msg = "A quiet room. Lift your voice \u2014 fill every seat.";
        else if (v < 70) msg = "The praise is rising; faith is growing.";
        else if (v < 95) msg = "Zion sings! The darkness is driven back.";
        else msg = "Every seat is filled \u2014 heaven and earth resound!";
        verdict.textContent = msg;
      }
    }
    range.addEventListener("input", render);
    render();
  }

  function initShepherd() {
    var steps = document.querySelectorAll(".sss__step");
    if (!steps.length) return;
    Array.prototype.forEach.call(steps, function (btn) {
      btn.addEventListener("click", function () {
        Array.prototype.forEach.call(steps, function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
      });
    });
  }

  function initLove() {
    var range = document.getElementById("loveRange");
    var scale = document.getElementById("klScale");
    var verdict = document.getElementById("loveVerdict");
    if (!range || !scale) return;
    var beam = scale.querySelector(".kl-beam");
    var kPan = scale.querySelector(".kl-pan--knowledge");
    var lPan = scale.querySelector(".kl-pan--love");

    function render() {
      var love = +range.value;
      var rot = 12 - (love / 100) * 24; // +12 (knowledge down) -> -12 (love down)
      if (beam) beam.style.transform = "translateX(-50%) rotate(" + rot + "deg)";
      if (kPan) kPan.style.transform = "translateY(" + Math.max(0, rot) * 1.4 + "px)";
      if (lPan) lPan.style.transform = "translateY(" + Math.max(0, -rot) * 1.4 + "px)";
      if (verdict) {
        if (love < 25) {
          verdict.innerHTML = "Knowledge without love only puffs up \u2014 <strong>arrogance</strong>.";
          scale.dataset.state = "arrogant";
        } else if (love < 70) {
          verdict.innerHTML = "Knowledge is steadying as love grows.";
          scale.dataset.state = "mid";
        } else {
          verdict.innerHTML = "Love completes knowledge \u2014 this is what <strong>keeps you in Zion</strong>.";
          scale.dataset.state = "loving";
        }
      }
    }
    range.addEventListener("input", render);
    render();
  }

  function initWinnow() {
    var btn = document.getElementById("winnowBtn");
    var field = document.getElementById("winnowField");
    if (!btn || !field) return;

    function blow() {
      field.innerHTML = "";
      var items = [];
      var frag = document.createDocumentFragment();
      for (var i = 0; i < 24; i++) {
        var chaff = i % 2 === 0;
        var el = document.createElement("span");
        el.className = "grain " + (chaff ? "grain--chaff" : "grain--wheat");
        var x = 50 + (Math.random() * 44 - 22);
        el.style.left = x + "%";
        el.style.top = 28 + Math.random() * 16 + "%";
        if (!reducedMotion) el.style.transition = "transform 1.1s " + EASE + ", opacity 1.1s ease";
        frag.appendChild(el);
        items.push({ el: el, chaff: chaff, x: x });
      }
      field.appendChild(frag);

      function settle() {
        items.forEach(function (it) {
          if (it.chaff) {
            var dir = it.x < 50 ? -1 : 1;
            it.el.style.transform = "translate(" + dir * (60 + Math.random() * 70) + "px, -" + (80 + Math.random() * 50) + "px)";
            it.el.style.opacity = "0";
          } else {
            it.el.style.transform = "translate(" + (50 - it.x) * (0.5 + Math.random()) + "px, " + (92 + Math.random() * 22) + "px)";
          }
        });
      }

      if (reducedMotion) {
        settle();
        items.forEach(function (it) { if (it.chaff) it.el.style.display = "none"; });
      } else {
        requestAnimationFrame(function () { requestAnimationFrame(settle); });
      }
    }
    btn.addEventListener("click", blow);
  }

  function initWorship() {
    var btn = document.getElementById("amenBtn");
    var count = document.getElementById("amenCount");
    var note = document.getElementById("amenNote");
    if (!btn) return;
    var n = 0;
    var notes = [
      "Every \u201cAmen\u201d gives glory to God.",
      "\u201cAmen\u201d means \u201cso be it\u201d \u2014 we agree with God.",
      "In Christ, every promise is \u201cYes\u201d \u2014 and so we say \u201cAmen.\u201d (2 Cor 1:20)",
      "Heaven hears every Amen."
    ];
    btn.addEventListener("click", function () {
      n++;
      if (count) count.textContent = n;
      if (note) note.textContent = notes[Math.min(n, notes.length) - 1];
      btn.classList.remove("is-pulsing");
      // force reflow so the animation can replay
      void btn.offsetWidth;
      btn.classList.add("is-pulsing");
    });
    btn.addEventListener("animationend", function () { btn.classList.remove("is-pulsing"); });
  }

  function initRecap() {
    var restart = document.getElementById("restartBtn");
    if (restart) restart.addEventListener("click", function () { show(0, "jump"); });
  }

  /* ------------------------------- Boot --------------------------------- */
  function boot() {
    buildOverview();
    wireInput();

    initScale();
    initIdentity();
    initPrep();
    initFire();
    initWidow();
    initSeed();
    initInversion();
    initPraise();
    initShepherd();
    initLove();
    initWinnow();
    initWorship();
    initRecap();

    var startId = location.hash.replace("#", "");
    var startIdx = slides.findIndex(function (s) { return s.id === startId; });
    show(startIdx >= 0 ? startIdx : 0, "jump");
    firstRender = false;

    // Fonts change text metrics after load — re-measure once they're ready.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleFit);
    }
    window.addEventListener("load", scheduleFit);
  }

  boot();
})();
