/* Sugar Draft Portfolio System */
(function () {
  var projects = [
    {
      id: "maroon-pavilion",
      title: "Maroon Pavilion",
      category: "cultural",
      type: "new-build",
      location: "Florence",
      year: "2025",
      description: "A civic pavilion defined by dramatic light wells and adaptive public space.",
      image: "Maroon Pavilion",
      tags: ["Civic", "Light", "Public Realm"]
    },
    {
      id: "aurelian-museum",
      title: "Aurelian Museum",
      category: "cultural",
      type: "new-build",
      location: "Florence",
      year: "2024",
      description: "Gallery sequences shaped around a luminous atrium inspired by Italian palazzos.",
      image: "Aurelian Museum",
      tags: ["Cultural", "Gallery", "Atrium"]
    },
    {
      id: "helix-forum",
      title: "Helix Forum",
      category: "cultural",
      type: "new-build",
      location: "Oslo",
      year: "2026",
      description: "A spiral exhibition hall wrapped around a central performance chamber.",
      image: "Helix Forum",
      tags: ["Performance", "Cultural", "Landmark"]
    },
    {
      id: "emerald-residence",
      title: "Emerald Residence",
      category: "residential",
      type: "new-build",
      location: "Dubai",
      year: "2025",
      description: "Private estate with layered courtyards, floating staircases, and brass detailing.",
      image: "Emerald Residence",
      tags: ["Estate", "Courtyard", "Luxury"]
    },
    {
      id: "noon-garden",
      title: "Noon Garden Residences",
      category: "residential",
      type: "renovation",
      location: "Los Angeles",
      year: "2023",
      description: "A modernized residential enclave built around shaded garden courts.",
      image: "Noon Garden",
      tags: ["Renovation", "Garden", "Residential"]
    },
    {
      id: "crescent-house",
      title: "Crescent House",
      category: "residential",
      type: "new-build",
      location: "Zurich",
      year: "2024",
      description: "A sculptural home with warm stone textures and panoramic terraces.",
      image: "Crescent House",
      tags: ["Private", "Stone", "Terrace"]
    },
    {
      id: "orion-tower",
      title: "Orion Tower",
      category: "commercial",
      type: "new-build",
      location: "Singapore",
      year: "2025",
      description: "A mixed-use tower with sky gardens and flexible workplace floors.",
      image: "Orion Tower",
      tags: ["Mixed Use", "Sky Garden", "Commercial"]
    },
    {
      id: "sable-tower",
      title: "Sable Tower",
      category: "commercial",
      type: "new-build",
      location: "New York",
      year: "2024",
      description: "A business landmark with layered terraces and curated hospitality suites.",
      image: "Sable Tower",
      tags: ["Workplace", "Landmark", "Vertical Campus"]
    },
    {
      id: "riviera-labs",
      title: "Riviera Labs",
      category: "commercial",
      type: "renovation",
      location: "Monaco",
      year: "2023",
      description: "A research campus retrofit with adaptive lab layouts and wellness lounges.",
      image: "Riviera Labs",
      tags: ["Innovation", "Retrofit", "Lab"]
    },
    {
      id: "atelier-no9",
      title: "Atelier No.9",
      category: "interior",
      type: "interior",
      location: "Paris",
      year: "2024",
      description: "Boutique hotel interiors with layered textiles and luminous corridors.",
      image: "Atelier No.9",
      tags: ["Hospitality", "Interiors", "Boutique"]
    },
    {
      id: "meridian-interiors",
      title: "Meridian Tower Interiors",
      category: "interior",
      type: "interior",
      location: "London",
      year: "2025",
      description: "Executive interiors crafted around a refined material palette and art program.",
      image: "Meridian Tower",
      tags: ["Corporate", "Interiors", "Art"]
    },
    {
      id: "silken-atrium",
      title: "Silken Atrium",
      category: "interior",
      type: "interior",
      location: "Doha",
      year: "2023",
      description: "Retail atrium with cascading light and sculptural stair elements.",
      image: "Silken Atrium",
      tags: ["Retail", "Atrium", "Lighting"]
    },
    {
      id: "aurora-hotel",
      title: "Aurora Hotel",
      category: "hospitality",
      type: "new-build",
      location: "Tokyo",
      year: "2026",
      description: "A light-centric hospitality campus with rooftop gardens and spa suites.",
      image: "Aurora Hotel",
      tags: ["Resort", "Wellness", "Hospitality"]
    },
    {
      id: "elysian-court",
      title: "Elysian Court",
      category: "hospitality",
      type: "renovation",
      location: "Milan",
      year: "2024",
      description: "Historic hotel renovation preserving original stonework and colonnades.",
      image: "Elysian Court",
      tags: ["Renovation", "Heritage", "Hospitality"]
    },
    {
      id: "vale-retreat",
      title: "Vale Retreat",
      category: "hospitality",
      type: "new-build",
      location: "Bali",
      year: "2025",
      description: "A wellness retreat composed of floating pavilions and water gardens.",
      image: "Vale Retreat",
      tags: ["Wellness", "Retreat", "Nature"]
    },
    {
      id: "ember-promenade",
      title: "Ember Promenade",
      category: "urban",
      type: "master-plan",
      location: "Copenhagen",
      year: "2025",
      description: "A waterfront public realm plan focused on mobility, markets, and culture.",
      image: "Ember Promenade",
      tags: ["Public Realm", "Waterfront", "Mobility"]
    },
    {
      id: "cobalt-waterfront",
      title: "Cobalt Waterfront",
      category: "urban",
      type: "master-plan",
      location: "Sydney",
      year: "2024",
      description: "Mixed-use waterfront district with art promenades and green belts.",
      image: "Cobalt Waterfront",
      tags: ["District", "Urban", "Landscape"]
    },
    {
      id: "radiant-plaza",
      title: "Radiant Plaza",
      category: "urban",
      type: "new-build",
      location: "Mexico City",
      year: "2023",
      description: "A civic plaza anchored by shaded arcades and performance stages.",
      image: "Radiant Plaza",
      tags: ["Public", "Civic", "Plaza"]
    },
    {
      id: "lumen-villa",
      title: "Lumen Villa",
      category: "villas",
      type: "new-build",
      location: "Ibiza",
      year: "2024",
      description: "Indoor-outdoor residence with sunken lounges and reflective pools.",
      image: "Lumen Villa",
      tags: ["Villa", "Coastal", "Luxury"]
    },
    {
      id: "crystal-dunes",
      title: "Crystal Dunes Villa",
      category: "villas",
      type: "new-build",
      location: "Abu Dhabi",
      year: "2025",
      description: "Desert villa with shaded courtyards and dune-inspired geometry.",
      image: "Crystal Dunes",
      tags: ["Desert", "Courtyard", "Private"]
    },
    {
      id: "aurora-ridge",
      title: "Aurora Ridge Estate",
      category: "villas",
      type: "renovation",
      location: "Aspen",
      year: "2023",
      description: "A mountain estate renovation featuring warm timber and panoramic glazing.",
      image: "Aurora Ridge",
      tags: ["Renovation", "Mountain", "Estate"]
    },
    {
      id: "verde-campus",
      title: "Verde Campus",
      category: "sustainable",
      type: "new-build",
      location: "Copenhagen",
      year: "2026",
      description: "Net-positive academic campus with green roofs and adaptive facades.",
      image: "Verde Campus",
      tags: ["Net Zero", "Academic", "Green Roof"]
    },
    {
      id: "alto-research",
      title: "Alto Research Center",
      category: "sustainable",
      type: "new-build",
      location: "Vancouver",
      year: "2025",
      description: "A low-carbon research facility designed for passive performance.",
      image: "Alto Research",
      tags: ["Low Carbon", "Research", "Passive"]
    },
    {
      id: "saffron-lodge",
      title: "Saffron Eco Lodge",
      category: "sustainable",
      type: "new-build",
      location: "Kenya",
      year: "2024",
      description: "Eco lodge built with local materials and off-grid energy systems.",
      image: "Saffron Lodge",
      tags: ["Eco", "Hospitality", "Off-grid"]
    },
    {
      id: "cinder-lofts",
      title: "Cinder Warehouse Lofts",
      category: "adaptive-reuse",
      type: "adaptive-reuse",
      location: "Chicago",
      year: "2024",
      description: "Historic warehouse conversion into loft residences and coworking.",
      image: "Cinder Lofts",
      tags: ["Heritage", "Lofts", "Adaptive"]
    },
    {
      id: "harbor-exchange",
      title: "Harbor Exchange",
      category: "adaptive-reuse",
      type: "adaptive-reuse",
      location: "Hamburg",
      year: "2025",
      description: "Portside depot transformed into a cultural and retail hub.",
      image: "Harbor Exchange",
      tags: ["Reuse", "Retail", "Cultural"]
    },
    {
      id: "meridian-library",
      title: "Meridian Library",
      category: "adaptive-reuse",
      type: "adaptive-reuse",
      location: "Lisbon",
      year: "2023",
      description: "A former industrial hall repurposed into a civic library and learning center.",
      image: "Meridian Library",
      tags: ["Library", "Civic", "Heritage"]
    },
    {
      id: "solstice-district",
      title: "Solstice District",
      category: "master-planning",
      type: "master-plan",
      location: "Riyadh",
      year: "2027",
      description: "A 40-hectare cultural district blending galleries, hospitality, and public promenades.",
      image: "Solstice District",
      tags: ["District", "Cultural", "Master Plan"]
    },
    {
      id: "celeste-marina",
      title: "Celeste Marina",
      category: "master-planning",
      type: "master-plan",
      location: "Sydney",
      year: "2026",
      description: "Waterfront master plan with art promenades, amphitheaters, and mixed-use zones.",
      image: "Celeste Marina",
      tags: ["Waterfront", "Master Plan", "Mixed Use"]
    },
    {
      id: "atlas-greenway",
      title: "Atlas Greenway",
      category: "master-planning",
      type: "master-plan",
      location: "Toronto",
      year: "2025",
      description: "Urban greenway concept linking cultural anchors and residential districts.",
      image: "Atlas Greenway",
      tags: ["Greenway", "Public Realm", "Mobility"]
    }
  ];

  var categoryLabels = {
    "residential": "Residential",
    "commercial": "Commercial",
    "interior": "Interior",
    "hospitality": "Hospitality",
    "urban": "Urban Design",
    "cultural": "Cultural",
    "villas": "Luxury Villas",
    "sustainable": "Sustainable",
    "adaptive-reuse": "Adaptive Reuse",
    "master-planning": "Master Planning"
  };

  var typeLabels = {
    "new-build": "New Build",
    "renovation": "Renovation",
    "interior": "Interior",
    "adaptive-reuse": "Adaptive Reuse",
    "master-plan": "Master Plan"
  };

  function initPortfolio() {
    var grid = document.querySelector("[data-portfolio-grid]");
    if (!grid) {
      return;
    }

    var filters = {
      category: document.body.dataset.category || "all",
      type: document.body.dataset.type || "all"
    };

    var categoryButtons = document.querySelectorAll('[data-filter-group="category"] [data-filter]');
    var typeButtons = document.querySelectorAll('[data-filter-group="type"] [data-filter]');

    setupButtons(categoryButtons, "category");
    setupButtons(typeButtons, "type");

    render();

    function setupButtons(buttons, group) {
      if (!buttons.length) {
        return;
      }

      var hasValue = Array.prototype.some.call(buttons, function (btn) {
        return btn.dataset.filter === filters[group];
      });

      if (!hasValue) {
        filters[group] = "all";
      }

      setActive(buttons, filters[group]);

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          filters[group] = btn.dataset.filter;
          setActive(buttons, filters[group]);
          render();
        });
      });
    }

    function setActive(buttons, value) {
      buttons.forEach(function (btn) {
        var isActive = btn.dataset.filter === value;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
    }

    function render() {
      var filtered = projects.filter(function (project) {
        var matchCategory = filters.category === "all" || project.category === filters.category;
        var matchType = filters.type === "all" || project.type === filters.type;
        return matchCategory && matchType;
      });

      grid.innerHTML = filtered.map(buildCard).join("");
      updateSummary(filtered.length);
      updateEmptyState(filtered.length);
      revealItems();
    }

    function buildCard(project) {
      return (
        '<article class="portfolio-card reveal">' +
          '<div class="portfolio-media">' +
            '<div class="image-placeholder">' + project.image + '</div>' +
          '</div>' +
          '<div class="portfolio-body">' +
            '<div class="portfolio-meta">' + formatCategory(project.category) + ' · ' + project.location + '</div>' +
            '<h3 class="portfolio-title">' + project.title + '</h3>' +
            '<p class="text-soft">' + project.description + '</p>' +
            '<div class="d-flex flex-wrap gap-2 mt-3">' +
              project.tags.map(function (tag) {
                return '<span class="tag-pill">' + tag + '</span>';
              }).join("") +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }

    function updateSummary(count) {
      var countNode = document.querySelector("[data-portfolio-count]");
      var summaryNode = document.querySelector("[data-portfolio-summary]");

      if (countNode) {
        countNode.textContent = count;
      }

      if (summaryNode) {
        var parts = [];
        if (filters.category !== "all") {
          parts.push(formatCategory(filters.category));
        }
        if (filters.type !== "all") {
          parts.push(formatType(filters.type));
        }
        summaryNode.textContent = parts.length ? parts.join(" · ") : "All projects";
      }
    }

    function updateEmptyState(count) {
      var emptyNode = document.querySelector("[data-portfolio-empty]");
      if (emptyNode) {
        emptyNode.hidden = count !== 0;
      }
    }

    function revealItems() {
      var items = grid.querySelectorAll(".reveal");
      items.forEach(function (item, index) {
        item.style.transitionDelay = (index * 40) + "ms";
        requestAnimationFrame(function () {
          item.classList.add("is-visible");
        });
      });
    }

    function formatCategory(value) {
      return categoryLabels[value] || value;
    }

    function formatType(value) {
      return typeLabels[value] || value;
    }
  }

  document.addEventListener("DOMContentLoaded", initPortfolio);
})();
