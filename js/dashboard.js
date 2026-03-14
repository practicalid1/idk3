/* Sugar Draft Client Portal */
(function () {
  var projects = [
    {
      id: "solstice",
      title: "Solstice District",
      category: "Master Planning",
      location: "Riyadh",
      phase: "Design Development",
      progress: 72,
      status: "On Track",
      lead: "Elara Montrose",
      next: "Authority Review",
      due: "Aug 2026",
      update: "Mar 2026"
    },
    {
      id: "maroon",
      title: "Maroon Pavilion",
      category: "Cultural",
      location: "Florence",
      phase: "Construction",
      progress: 84,
      status: "In Construction",
      lead: "Kenji Maru",
      next: "Facade Mockup",
      due: "Jun 2026",
      update: "Mar 2026"
    },
    {
      id: "emerald",
      title: "Emerald Residence",
      category: "Residential",
      location: "Dubai",
      phase: "Concept",
      progress: 42,
      status: "In Review",
      lead: "Safiya Rahman",
      next: "Client Workshop",
      due: "Apr 2026",
      update: "Mar 2026"
    }
  ];

  var timeline = [
    { stage: "Discovery", date: "Jan 2026", status: "Complete" },
    { stage: "Concept Design", date: "Feb 2026", status: "Complete" },
    { stage: "Design Development", date: "Mar 2026", status: "In Progress" },
    { stage: "Technical Documentation", date: "May 2026", status: "Upcoming" },
    { stage: "Construction", date: "Aug 2026", status: "Upcoming" }
  ];

  var messages = [
    {
      from: "Elara Montrose",
      subject: "Solstice District progress update",
      preview: "We have aligned on the cultural anchor placement and will share the revised massing set by Friday.",
      date: "Mar 09, 2026",
      unread: true
    },
    {
      from: "Project Coordination",
      subject: "Maroon Pavilion mockup review",
      preview: "Facade mockups are scheduled for April 2. Please confirm preferred review times.",
      date: "Mar 06, 2026",
      unread: false
    },
    {
      from: "Client Partner",
      subject: "Emerald Residence workshop",
      preview: "We would like to schedule the visioning workshop with your family office next week.",
      date: "Mar 04, 2026",
      unread: false
    }
  ];

  var reports = [
    {
      title: "Solstice District Monthly Report",
      period: "March 2026",
      status: "In Review",
      summary: "Design development and stakeholder alignment report."
    },
    {
      title: "Maroon Pavilion Construction Update",
      period: "February 2026",
      status: "Issued",
      summary: "Site progress, procurement, and quality assurance log."
    },
    {
      title: "Emerald Residence Concept Packet",
      period: "February 2026",
      status: "Issued",
      summary: "Concept visuals and budget alignment package."
    }
  ];

  function getBase() {
    var base = document.body.dataset.base || "";
    if (base && base.charAt(base.length - 1) === "/") {
      base = base.slice(0, -1);
    }
    return base;
  }

  function getActiveUser() {
    try {
      var raw = localStorage.getItem("sd_active_user");
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function setClientNavActive() {
    var current = document.body.dataset.clientPage;
    if (!current) {
      return;
    }
    var link = document.querySelector('[data-client-link="' + current + '"]');
    if (link) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  }

  function initClientShell() {
    setClientNavActive();
    initLogout();
  }

  function initLogout() {
    var button = document.querySelector("[data-logout]");
    if (!button) {
      return;
    }
    button.addEventListener("click", function () {
      localStorage.removeItem("sd_active_user");
      window.location.href = getBase() + "/login/index.html";
    });
  }

  function renderClientProfile() {
    var user = getActiveUser();
    var guard = document.querySelector("[data-auth-guard]");
    if (guard) {
      guard.hidden = !!user;
    }

    var nameNode = document.querySelector("[data-client-name]");
    var companyNode = document.querySelector("[data-client-company]");

    if (nameNode) {
      nameNode.textContent = user && user.name ? user.name : "Valued Client";
    }
    if (companyNode) {
      companyNode.textContent = user && user.company ? user.company : "Private Client";
    }
  }

  function renderProjectGrid() {
    var grid = document.querySelector("[data-project-grid]");
    if (!grid) {
      return;
    }
    grid.innerHTML = projects.map(function (project) {
      return (
        '<article class="project-card reveal">' +
          '<div class="project-meta">' + project.category + ' · ' + project.location + '</div>' +
          '<h4>' + project.title + '</h4>' +
          '<div class="project-status">' + project.status + '</div>' +
          '<p class="text-soft mt-3">Phase: ' + project.phase + ' · Lead: ' + project.lead + '</p>' +
          '<div class="progress mt-3" role="progressbar" aria-valuenow="' + project.progress + '" aria-valuemin="0" aria-valuemax="100">' +
            '<div class="progress-bar bg-dark" style="width: ' + project.progress + '%"></div>' +
          '</div>' +
          '<div class="d-flex justify-content-between mt-2 small">' +
            '<span class="text-soft">Next: ' + project.next + '</span>' +
            '<span class="text-soft">Due ' + project.due + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderTracking() {
    var container = document.querySelector("[data-project-tracking]");
    if (!container) {
      return;
    }
    container.innerHTML = projects.map(function (project) {
      return (
        '<div class="project-card reveal">' +
          '<div class="d-flex justify-content-between align-items-center">' +
            '<div>' +
              '<div class="project-meta">' + project.category + ' · ' + project.location + '</div>' +
              '<h4>' + project.title + '</h4>' +
            '</div>' +
            '<span class="project-status">' + project.status + '</span>' +
          '</div>' +
          '<p class="text-soft mt-3">Phase: ' + project.phase + ' · Lead: ' + project.lead + ' · Updated ' + project.update + '</p>' +
          '<div class="progress mt-3" role="progressbar" aria-valuenow="' + project.progress + '" aria-valuemin="0" aria-valuemax="100">' +
            '<div class="progress-bar bg-dark" style="width: ' + project.progress + '%"></div>' +
          '</div>' +
          '<div class="d-flex justify-content-between mt-2 small">' +
            '<span class="text-soft">Next milestone: ' + project.next + '</span>' +
            '<span class="text-soft">Due ' + project.due + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join("");
  }

  function renderTimeline() {
    var container = document.querySelector("[data-project-timeline]");
    if (!container) {
      return;
    }
    container.innerHTML = timeline.map(function (item) {
      return (
        '<div class="timeline-item reveal">' +
          '<div class="timeline-date">' + item.date + '</div>' +
          '<h4>' + item.stage + '</h4>' +
          '<div class="project-status">' + item.status + '</div>' +
        '</div>'
      );
    }).join("");
  }

  function renderMessages() {
    var container = document.querySelector("[data-message-list]");
    if (!container) {
      return;
    }
    container.innerHTML = messages.map(function (message) {
      return (
        '<div class="message-card ' + (message.unread ? 'unread' : '') + '">' +
          '<div class="message-meta">' + message.from + ' · ' + message.date + '</div>' +
          '<h4>' + message.subject + '</h4>' +
          '<p class="text-soft">' + message.preview + '</p>' +
        '</div>'
      );
    }).join("");
  }

  function renderReports() {
    var grid = document.querySelector("[data-report-grid]");
    if (!grid) {
      return;
    }
    grid.innerHTML = reports.map(function (report) {
      return (
        '<div class="report-card reveal">' +
          '<div class="report-meta">' + report.period + ' · ' + report.status + '</div>' +
          '<h4>' + report.title + '</h4>' +
          '<p class="text-soft">' + report.summary + '</p>' +
          '<a class="lux-btn ghost" href="#">Download PDF</a>' +
        '</div>'
      );
    }).join("");
  }

  function initFileUpload() {
    var form = document.querySelector("[data-upload-form]");
    if (!form) {
      return;
    }
    var list = document.querySelector("[data-upload-list]");
    var message = document.querySelector("[data-upload-message]");
    var files = loadFiles();

    renderFiles(files, list);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = form.querySelector("input[type='file']");
      if (!input || !input.files.length) {
        if (message) {
          message.textContent = "Select files to upload.";
        }
        return;
      }

      var newItems = Array.prototype.map.call(input.files, function (file) {
        return {
          name: file.name,
          size: formatSize(file.size),
          date: new Date().toLocaleDateString()
        };
      });

      files = files.concat(newItems);
      saveFiles(files);
      renderFiles(files, list);
      form.reset();
      if (message) {
        message.textContent = "Files added to your portal.";
      }
    });
  }

  function renderFiles(files, list) {
    if (!list) {
      return;
    }
    if (!files.length) {
      list.innerHTML = '<li class="upload-item">No documents uploaded yet.</li>';
      return;
    }
    list.innerHTML = files.map(function (file) {
      return (
        '<li class="upload-item">' +
          '<span>' + file.name + '</span>' +
          '<span class="text-soft">' + file.size + ' · ' + file.date + '</span>' +
        '</li>'
      );
    }).join("");
  }

  function loadFiles() {
    try {
      var raw = localStorage.getItem("sd_files");
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  }

  function saveFiles(files) {
    localStorage.setItem("sd_files", JSON.stringify(files));
  }

  function formatSize(bytes) {
    if (!bytes) {
      return "0 KB";
    }
    var kb = bytes / 1024;
    if (kb < 1024) {
      return kb.toFixed(1) + " KB";
    }
    var mb = kb / 1024;
    return mb.toFixed(1) + " MB";
  }

  document.addEventListener("sd:shell-ready", initClientShell);

  document.addEventListener("DOMContentLoaded", function () {
    initClientShell();
    renderClientProfile();
    renderProjectGrid();
    renderTracking();
    renderTimeline();
    renderMessages();
    renderReports();
    initFileUpload();
  });
})();

