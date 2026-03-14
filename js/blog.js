/* Sugar Draft Blog System */
(function () {
  var posts = [
    {
      id: "future-cities-framework",
      title: "Designing civic anchors for next-generation districts",
      category: "future-cities",
      date: "March 2026",
      author: "Elara Montrose",
      readTime: "6 min read",
      excerpt: "How The Sugar Draft shapes future cities through cultural anchors, mobility frameworks, and resilient public realms.",
      image: "Future Cities",
      tags: ["Urban", "Mobility", "Civic"]
    },
    {
      id: "material-innovation-brass",
      title: "Metallic surfaces and the art of reflected light",
      category: "material-innovation",
      date: "February 2026",
      author: "Rohan Voss",
      readTime: "5 min read",
      excerpt: "New fabrication techniques that enable warmer, more durable metallic finishes across luxury interiors.",
      image: "Material Innovation",
      tags: ["Materials", "Lighting", "Interiors"]
    },
    {
      id: "sustainable-hospitality",
      title: "Net-positive hospitality in arid climates",
      category: "sustainable-design",
      date: "January 2026",
      author: "Safiya Rahman",
      readTime: "7 min read",
      excerpt: "A performance-first approach to cooling, shading, and material reuse in remote resort environments.",
      image: "Sustainable Design",
      tags: ["Sustainability", "Hospitality", "Climate"]
    },
    {
      id: "architecture-trends-2026",
      title: "Architecture trends shaping luxury hospitality in 2026",
      category: "architecture-trends",
      date: "December 2025",
      author: "Studio Research",
      readTime: "8 min read",
      excerpt: "From wellness-driven planning to cinematic arrival sequences, the trends defining global hospitality.",
      image: "Architecture Trends",
      tags: ["Trends", "Hospitality", "Experience"]
    },
    {
      id: "design-inspiration-atelier",
      title: "Design inspiration from global ateliers",
      category: "design-inspiration",
      date: "November 2025",
      author: "Naomi Vale",
      readTime: "4 min read",
      excerpt: "A look inside private studios that are redefining material storytelling and craft.",
      image: "Design Inspiration",
      tags: ["Studio", "Craft", "Materials"]
    },
    {
      id: "adaptive-reuse-strategies",
      title: "Adaptive reuse strategies for cultural continuity",
      category: "architecture-trends",
      date: "October 2025",
      author: "Kenji Maru",
      readTime: "6 min read",
      excerpt: "How heritage sites can be transformed into contemporary civic anchors without losing identity.",
      image: "Adaptive Reuse",
      tags: ["Heritage", "Cultural", "Reuse"]
    },
    {
      id: "carbon-smart-materials",
      title: "Carbon-smart materials for luxury environments",
      category: "sustainable-design",
      date: "September 2025",
      author: "Studio Lab",
      readTime: "5 min read",
      excerpt: "Selecting low-carbon finishes that elevate the experience while reducing embodied energy.",
      image: "Carbon Smart",
      tags: ["Materials", "Sustainability", "Interiors"]
    },
    {
      id: "urban-waterfront-rituals",
      title: "Waterfront rituals and the future of public life",
      category: "future-cities",
      date: "August 2025",
      author: "Urban Design Team",
      readTime: "7 min read",
      excerpt: "Designing promenades and public realms that invite gathering, culture, and resilience.",
      image: "Waterfront",
      tags: ["Urban", "Public Realm", "Culture"]
    },
    {
      id: "sensory-lighting",
      title: "Sensory lighting: orchestrating mood through layered illumination",
      category: "material-innovation",
      date: "July 2025",
      author: "Lighting Atelier",
      readTime: "5 min read",
      excerpt: "A look at how layered lighting strategies support wellbeing and spatial clarity.",
      image: "Lighting Atelier",
      tags: ["Lighting", "Interiors", "Wellbeing"]
    },
    {
      id: "residential-rituals",
      title: "Designing residential rituals for private estates",
      category: "design-inspiration",
      date: "June 2025",
      author: "Residential Studio",
      readTime: "6 min read",
      excerpt: "Sequencing daily rituals through courtyards, water, and refined material palettes.",
      image: "Residential Rituals",
      tags: ["Residential", "Experience", "Craft"]
    }
  ];

  var categoryLabels = {
    "architecture-trends": "Architecture Trends",
    "sustainable-design": "Sustainable Design",
    "material-innovation": "Material Innovation",
    "design-inspiration": "Design Inspiration",
    "future-cities": "Future Cities"
  };

  function getBase() {
    var base = document.body.dataset.base || "";
    if (base && base.charAt(base.length - 1) === "/") {
      base = base.slice(0, -1);
    }
    return base;
  }

  function getQueryParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  function renderBlogGrid() {
    var grid = document.querySelector("[data-blog-grid]");
    if (!grid) {
      return;
    }

    var filter = document.body.dataset.blogCategory || "all";
    var buttons = document.querySelectorAll("[data-blog-filter] [data-filter]");

    if (buttons.length) {
      var hasValue = Array.prototype.some.call(buttons, function (btn) {
        return btn.dataset.filter === filter;
      });
      if (!hasValue) {
        filter = "all";
      }

      setActive(buttons, filter);
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          filter = btn.dataset.filter;
          setActive(buttons, filter);
          renderCards(filter);
        });
      });
    }

    renderCards(filter);

    function setActive(nodes, value) {
      nodes.forEach(function (node) {
        var isActive = node.dataset.filter === value;
        node.classList.toggle("is-active", isActive);
        node.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
    }

    function renderCards(activeFilter) {
      var filtered = posts.filter(function (post) {
        return activeFilter === "all" || post.category === activeFilter;
      });

      grid.innerHTML = filtered.map(buildCard).join("");
      updateSummary(filtered.length, activeFilter);
      revealItems(grid);
    }
  }

  function buildCard(post) {
    var link = getBase() + "/article/index.html?id=" + post.id;
    return (
      '<article class="blog-card reveal">' +
        '<div class="image-placeholder">' + post.image + '</div>' +
        '<div class="blog-body">' +
          '<div class="blog-meta">' + formatCategory(post.category) + ' · ' + post.date + '</div>' +
          '<h3>' + post.title + '</h3>' +
          '<p class="text-soft">' + post.excerpt + '</p>' +
          '<div class="d-flex flex-wrap gap-2 mt-3">' +
            post.tags.map(function (tag) {
              return '<span class="tag-pill">' + tag + '</span>';
            }).join("") +
          '</div>' +
          '<a class="lux-btn ghost mt-3" href="' + link + '">Read Story</a>' +
        '</div>' +
      '</article>'
    );
  }

  function updateSummary(count, filter) {
    var countNode = document.querySelector("[data-blog-count]");
    var summaryNode = document.querySelector("[data-blog-summary]");
    if (countNode) {
      countNode.textContent = count;
    }
    if (summaryNode) {
      summaryNode.textContent = filter === "all" ? "All insights" : formatCategory(filter);
    }
  }

  function renderArticle() {
    var container = document.querySelector("[data-article]");
    if (!container) {
      return;
    }
    var id = getQueryParam("id");
    var post = posts.find(function (item) {
      return item.id === id;
    }) || posts[0];

    var titleNode = document.querySelector("[data-article-title]");
    var dateNode = document.querySelector("[data-article-date]");
    var categoryNode = document.querySelector("[data-article-category]");
    var authorNode = document.querySelector("[data-article-author]");
    var readNode = document.querySelector("[data-article-readtime]");
    var heroNode = document.querySelector("[data-article-hero]");

    if (titleNode) {
      titleNode.textContent = post.title;
    }
    if (dateNode) {
      dateNode.textContent = post.date;
    }
    if (categoryNode) {
      categoryNode.textContent = formatCategory(post.category);
    }
    if (authorNode) {
      authorNode.textContent = post.author;
    }
    if (readNode) {
      readNode.textContent = post.readTime;
    }
    if (heroNode) {
      heroNode.textContent = post.image;
    }

    var relatedGrid = document.querySelector("[data-related-grid]");
    if (relatedGrid) {
      var related = posts.filter(function (item) {
        return item.category === post.category && item.id !== post.id;
      }).slice(0, 3);
      if (!related.length) {
        related = posts.filter(function (item) {
          return item.id !== post.id;
        }).slice(0, 3);
      }
      relatedGrid.innerHTML = related.map(buildCard).join("");
      revealItems(relatedGrid);
    }
  }

  function revealItems(scope) {
    var items = scope.querySelectorAll(".reveal");
    items.forEach(function (item, index) {
      item.style.transitionDelay = (index * 50) + "ms";
      requestAnimationFrame(function () {
        item.classList.add("is-visible");
      });
    });
  }

  function formatCategory(value) {
    return categoryLabels[value] || value;
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderBlogGrid();
    renderArticle();
  });
})();
