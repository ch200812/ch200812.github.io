(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------
     Theme
     ------------------------------------------------------------ */
  var themeBtn = doc.querySelector(".theme-toggle");
  var themeMeta = doc.getElementById("themeColor");

  function syncTheme() {
    var light = root.getAttribute("data-theme") === "light";
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", light ? "切换至烛光模式" : "切换至羊皮纸模式");
      themeBtn.setAttribute("title", light ? "切换至烛光模式" : "切换至羊皮纸模式");
    }
    if (themeMeta) themeMeta.setAttribute("content", light ? "#ede3cf" : "#0a090c");
  }

  if (themeBtn) {
    syncTheme();
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("vg-theme", next);
      } catch (e) {}
      syncTheme();
    });
  }

  /* ------------------------------------------------------------
     Header + reading progress + back to top
     ------------------------------------------------------------ */
  var header = doc.getElementById("siteHeader");
  var toTop = doc.querySelector(".to-top");
  var progress = doc.getElementById("progressBar");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 34);
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
    if (progress) {
      var max = doc.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      progress.style.width = pct + "%";
    }
    ticking = false;
  }

  function requestScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }

  window.addEventListener("scroll", requestScroll, { passive: true });
  window.addEventListener("resize", requestScroll);
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------ */
  var nav = doc.getElementById("primaryNav");
  var menuBtn = doc.querySelector(".menu-toggle");

  function setNav(open) {
    if (!nav || !menuBtn) return;
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    doc.body.classList.toggle("nav-open", open);
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      setNav(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) setNav(false);
    });
  }

  /* ------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------ */
  var revealItems = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 }
    );
    revealItems.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ------------------------------------------------------------
     Archive search + filter
     ------------------------------------------------------------ */
  var ledger = doc.getElementById("ledger");
  var search = doc.getElementById("archiveSearch");
  var chips = Array.prototype.slice.call(doc.querySelectorAll(".chip"));
  var countEl = doc.getElementById("archiveCount");
  var emptyEl = doc.getElementById("archiveEmpty");
  var resetBtn = doc.getElementById("resetArchive");

  if (ledger && search) {
    var rows = Array.prototype.slice.call(ledger.querySelectorAll(".ledger-row"));
    var activeFilter = "all";

    function applyArchive() {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (row) {
        var cat = row.getAttribute("data-category") || "";
        var hay = (row.getAttribute("data-search") || "").toLowerCase();
        var matchFilter = activeFilter === "all" || cat === activeFilter;
        var matchQuery = !q || hay.indexOf(q) !== -1;
        var visible = matchFilter && matchQuery;
        row.classList.toggle("is-hidden", !visible);
        if (visible) shown++;
      });
      if (countEl) countEl.textContent = "显示 " + shown + " 篇手记";
      if (emptyEl) emptyEl.hidden = shown !== 0;
      if (ledger) ledger.hidden = shown === 0;
    }

    search.addEventListener("input", applyArchive);
    search.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        search.value = "";
        applyArchive();
      }
    });

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) {
          c.classList.remove("is-active");
        });
        chip.classList.add("is-active");
        activeFilter = chip.getAttribute("data-filter") || "all";
        applyArchive();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        search.value = "";
        activeFilter = "all";
        chips.forEach(function (c) {
          c.classList.toggle("is-active", c.getAttribute("data-filter") === "all");
        });
        applyArchive();
        search.focus();
      });
    }
  }

  /* ------------------------------------------------------------
     Copy link
     ------------------------------------------------------------ */
  var copyBtn = doc.getElementById("copyLink");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var url = window.location.href;
      function done() {
        copyBtn.textContent = "已复制";
        copyBtn.classList.add("is-copied");
        window.setTimeout(function () {
          copyBtn.textContent = "复制链接";
          copyBtn.classList.remove("is-copied");
        }, 2200);
      }
      function fallback() {
        var ta = doc.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        doc.body.appendChild(ta);
        ta.select();
        try {
          doc.execCommand("copy");
          done();
        } catch (e) {
          copyBtn.textContent = "复制失败";
        }
        doc.body.removeChild(ta);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(done).catch(fallback);
      } else {
        fallback();
      }
    });
  }

  /* ------------------------------------------------------------
     Smooth internal anchors (with fixed header offset)
     ------------------------------------------------------------ */
  doc.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = doc.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
      if (history.pushState) history.pushState(null, "", id);
    });
  });
})();
