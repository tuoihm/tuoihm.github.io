(function () {
  "use strict";

  /* 1. Light / Dark Theme Toggle */
  function initThemeToggle() {
    var toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "light";
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("site-theme", next);
      } catch (e) {
        // Ignore storage errors in restricted browsing modes
      }
    });
  }

  /* 2. Accessible Courses Dropdown */
  function initDropdowns() {
    var dropdowns = document.querySelectorAll("[data-dropdown]");
    if (!dropdowns.length) return;

    dropdowns.forEach(function (dd) {
      var trigger = dd.querySelector(".nav-dropdown-trigger");
      if (!trigger) return;

      trigger.addEventListener("click", function (event) {
        event.stopPropagation();
        var isOpen = dd.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", String(isOpen));
      });
    });

    document.addEventListener("click", function () {
      dropdowns.forEach(function (dd) {
        dd.classList.remove("is-open");
        var trigger = dd.querySelector(".nav-dropdown-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      dropdowns.forEach(function (dd) {
        dd.classList.remove("is-open");
        var trigger = dd.querySelector(".nav-dropdown-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 3. Mobile Navigation Drawer */
  function initMobileMenu() {
    var btn = document.getElementById("mobile-menu-toggle");
    var drawer = document.getElementById("mobile-nav");
    if (!btn || !drawer) return;

    btn.addEventListener("click", function () {
      var isHidden = drawer.hasAttribute("hidden");
      if (isHidden) {
        drawer.removeAttribute("hidden");
        btn.setAttribute("aria-expanded", "true");
      } else {
        drawer.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* 4. Multi-Course Landing Page Filter Tabs */
  function initCourseFilter() {
    var buttons = document.querySelectorAll("[data-course-filter]");
    var sections = document.querySelectorAll("[data-course-section]");
    var cards = document.querySelectorAll("[data-course-card]");
    if (!buttons.length || !sections.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-course-filter");

        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });

        sections.forEach(function (sec) {
          var slug = sec.getAttribute("data-course-section");
          if (target === "all" || slug === target) {
            sec.removeAttribute("hidden");
          } else {
            sec.setAttribute("hidden", "");
          }
        });

        cards.forEach(function (card) {
          var slug = card.getAttribute("data-course-card");
          if (target === "all" || slug === target) {
            card.removeAttribute("hidden");
          } else {
            card.setAttribute("hidden", "");
          }
        });
      });
    });
  }

  /* 5. Auto-Generated Sticky TOC & Scroll-Spy for Report Pages */
  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  }

  function initReportTOC() {
    var article = document.getElementById("report-article");
    var desktopNav = document.getElementById("toc-desktop-list");
    var mobileWrapper = document.getElementById("toc-mobile");
    var mobileNav = document.getElementById("toc-mobile-list");
    if (!article || !desktopNav) return;

    var headings = article.querySelectorAll("h2, h3");
    if (!headings.length) return;

    var usedIds = {};
    var linkMap = [];

    headings.forEach(function (heading) {
      var id = heading.getAttribute("id");
      if (!id) {
        id = slugify(heading.textContent || "section");
        if (usedIds[id]) {
          usedIds[id] += 1;
          id = id + "-" + usedIds[id];
        } else {
          usedIds[id] = 1;
        }
        heading.setAttribute("id", id);
      }

      var level = heading.tagName === "H3" ? 3 : 2;
      var desktopLink = document.createElement("a");
      desktopLink.className = "toc-link toc-level-" + level;
      desktopLink.href = "#" + id;
      desktopLink.textContent = heading.textContent;
      desktopNav.appendChild(desktopLink);
      linkMap.push({ id: id, heading: heading, link: desktopLink });

      if (mobileNav) {
        var mobileLink = desktopLink.cloneNode(true);
        mobileNav.appendChild(mobileLink);
      }
    });

    if (mobileWrapper && headings.length > 0) {
      mobileWrapper.removeAttribute("hidden");
    }

    if ("IntersectionObserver" in window && linkMap.length) {
      var activeId = linkMap[0].id;
      var setActive = function (id) {
        activeId = id;
        linkMap.forEach(function (entry) {
          entry.link.classList.toggle("is-active", entry.id === activeId);
        });
      };

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActive(entry.target.id);
            }
          });
        },
        { rootMargin: "-15% 0px -70% 0px", threshold: 0.01 }
      );

      linkMap.forEach(function (entry) {
        observer.observe(entry.heading);
      });
      setActive(activeId);
    }
  }

  /* 6. KaTeX Auto-Render Fallback (works alongside mathtex-script-type.min.js) */
  function initKaTeXFallback() {
    if (typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
      throwOnError: false
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initDropdowns();
    initMobileMenu();
    initCourseFilter();
    initReportTOC();
    initKaTeXFallback();
  });
})();
