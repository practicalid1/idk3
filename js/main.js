/* Sugar Draft Global Scripts */
(function () {
  function loadPartials() {
    var includes = document.querySelectorAll("[data-include]");
    if (!includes.length) {
      initShell();
      return;
    }

    var requests = Array.prototype.map.call(includes, function (el) {
      var file = el.getAttribute("data-include");
      return fetch(file)
        .then(function (res) {
          if (!res.ok) {
            throw new Error("Failed to load " + file);
          }
          return res.text();
        })
        .then(function (html) {
          el.innerHTML = html;
        })
        .catch(function () {
          el.innerHTML = "";
        });
    });

    Promise.all(requests).then(initShell);
  }

  function initShell() {
    applyBaseLinks();
    setActiveNav();
    initNavScroll();
    initYear();
    initMobileCollapse();
    initReveal();
    initCounters();
    document.dispatchEvent(new Event("sd:shell-ready"));
  }

  function applyBaseLinks() {
    var base = document.body.dataset.base || "";
    if (base && base.charAt(base.length - 1) === "/") {
      base = base.slice(0, -1);
    }
    var linkNodes = document.querySelectorAll("[data-href]");
    linkNodes.forEach(function (node) {
      var path = node.getAttribute("data-href") || "";
      node.setAttribute("href", base + path);
    });
  }

  function setActiveNav() {
    var current = document.body.dataset.page;
    if (!current) {
      return;
    }
    var activeLink = document.querySelector('[data-page="' + current + '"]');
    if (activeLink) {
      activeLink.classList.add("active");
      activeLink.setAttribute("aria-current", "page");

      var dropdownMenu = activeLink.closest(".dropdown-menu");
      if (dropdownMenu) {
        var toggle = dropdownMenu.parentElement.querySelector(".dropdown-toggle");
        if (toggle) {
          toggle.classList.add("active");
        }
      }
    }
  }

  function initNavScroll() {
    var navbar = document.querySelector(".sd-navbar");
    if (!navbar) {
      return;
    }

    function onScroll() {
      if (window.scrollY > 24) {
        navbar.classList.add("is-scrolled");
      } else {
        navbar.classList.remove("is-scrolled");
      }
    }

    window.addEventListener("scroll", onScroll);
    onScroll();
  }

  function initYear() {
    var yearNode = document.querySelector("[data-year]");
    if (yearNode) {
      yearNode.textContent = new Date().getFullYear();
    }
  }

  function initMobileCollapse() {
    var navbarCollapse = document.querySelector(".navbar-collapse");
    if (!navbarCollapse || typeof bootstrap === "undefined") {
      return;
    }

    var bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse, {
      toggle: false
    });

    var navLinks = navbarCollapse.querySelectorAll(".nav-link, .dropdown-item");
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (navbarCollapse.classList.contains("show")) {
          bsCollapse.hide();
        }
      });
    });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      counters.forEach(runCount);
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  function runCount(element) {
    if (element.dataset.counted === "true") {
      return;
    }

    var target = parseInt(element.dataset.count || "0", 10);
    var prefix = element.dataset.prefix || "";
    var suffix = element.dataset.suffix || "";
    var duration = parseInt(element.dataset.duration || "1400", 10);
    var startTime = null;

    element.dataset.counted = "true";

    function tick(timestamp) {
      if (!startTime) {
        startTime = timestamp;
      }
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var value = Math.floor(progress * target);
      element.textContent = prefix + value.toLocaleString() + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  document.addEventListener("DOMContentLoaded", loadPartials);
})();

