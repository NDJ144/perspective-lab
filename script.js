/* =========================================================================
   Obstacles or Opportunities? — interactions
   1) Image-compare sliders   2) Mobile nav   3) Active-link highlight
   4) Scroll-reveal animation
   ========================================================================= */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ------------------------------------------------------------------ */
  /* 1) Compare slider                                                   */
  /*    --pos is the handle position (0 = far left, 100 = far right).    */
  /*    The God image is clipped on its left edge to --pos, so the       */
  /*    Human view (underneath) shows on the left and God's on the right.*/
  /* ------------------------------------------------------------------ */
  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function initCompare(el) {
    var handle = el.querySelector(".compare__handle");
    var start = parseFloat(el.getAttribute("data-start"));
    if (isNaN(start)) start = 55;

    var pos = clamp(start, 0, 100);
    var dragging = false;

    function render() {
      el.style.setProperty("--pos", pos + "%");
      if (handle) {
        var rounded = Math.round(pos);
        handle.setAttribute("aria-valuenow", String(rounded));
        handle.setAttribute(
          "aria-valuetext",
          Math.round(100 - pos) + "% of God's view revealed"
        );
      }
    }

    function setFromClientX(clientX) {
      var rect = el.getBoundingClientRect();
      if (rect.width === 0) return;
      pos = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
      render();
    }

    el.addEventListener("pointerdown", function (e) {
      // Ignore secondary buttons (e.g. right-click).
      if (e.button && e.button !== 0) return;
      dragging = true;
      el.classList.add("is-dragging");
      el.setPointerCapture(e.pointerId);
      setFromClientX(e.clientX);
      if (handle) handle.focus({ preventScroll: true });
    });

    el.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      setFromClientX(e.clientX);
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("is-dragging");
      if (e && e.pointerId != null && el.hasPointerCapture(e.pointerId)) {
        el.releasePointerCapture(e.pointerId);
      }
    }

    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);

    // Keyboard control on the handle.
    if (handle) {
      handle.addEventListener("keydown", function (e) {
        var step = e.shiftKey ? 10 : 4;
        var handled = true;
        switch (e.key) {
          case "ArrowLeft":
          case "ArrowDown":
            pos = clamp(pos - step, 0, 100);
            break;
          case "ArrowRight":
          case "ArrowUp":
            pos = clamp(pos + step, 0, 100);
            break;
          case "Home":
            pos = 0;
            break;
          case "End":
            pos = 100;
            break;
          case "PageDown":
            pos = clamp(pos - 10, 0, 100);
            break;
          case "PageUp":
            pos = clamp(pos + 10, 0, 100);
            break;
          default:
            handled = false;
        }
        if (handled) {
          e.preventDefault();
          render();
        }
      });
    }

    render();
  }

  document.querySelectorAll(".compare").forEach(initCompare);

  /* ------------------------------------------------------------------ */
  /* 2) Mobile navigation toggle                                         */
  /* ------------------------------------------------------------------ */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    function closeNav() {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }

    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeNav();
    });
  }

  /* ------------------------------------------------------------------ */
  /* 3) Active-link highlight (which scene is in view)                   */
  /* ------------------------------------------------------------------ */
  var navH = (document.getElementById("nav") || {}).offsetHeight || 68;
  var linkMap = {};
  var order = [];

  document.querySelectorAll(".nav__links a").forEach(function (a) {
    var id = a.getAttribute("href").slice(1);
    linkMap[id] = a;
    order.push(id);
  });

  var sections = order
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var visible = {};

    var activeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting;
        });

        var activeId = null;
        for (var i = 0; i < order.length; i++) {
          if (visible[order[i]]) {
            activeId = order[i];
            break;
          }
        }

        order.forEach(function (id) {
          if (linkMap[id]) {
            linkMap[id].classList.toggle("is-active", id === activeId);
          }
        });
      },
      { rootMargin: "-" + (navH + 8) + "px 0px -60% 0px", threshold: 0 }
    );

    sections.forEach(function (sec) {
      activeObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------ */
  /* 4) Scroll-reveal                                                    */
  /* ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }
})();
