/* Sugar Draft Auth */
(function () {
  function getBase() {
    var base = document.body.dataset.base || "";
    if (base && base.charAt(base.length - 1) === "/") {
      base = base.slice(0, -1);
    }
    return base;
  }

  function getUsers() {
    try {
      var raw = localStorage.getItem("sd_users");
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem("sd_users", JSON.stringify(users));
  }

  function setActiveUser(user) {
    localStorage.setItem("sd_active_user", JSON.stringify(user));
  }

  function showMessage(container, message, type) {
    if (!container) {
      return;
    }
    container.textContent = message;
    container.classList.remove("text-danger", "text-success");
    if (type === "error") {
      container.classList.add("text-danger");
    } else {
      container.classList.add("text-success");
    }
  }

  function initLogin() {
    var form = document.querySelector('[data-auth="login"]');
    if (!form) {
      return;
    }
    var message = document.querySelector("[data-auth-message]");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = form.querySelector("[name='email']").value.trim().toLowerCase();
      var password = form.querySelector("[name='password']").value;

      var users = getUsers();
      var user = users.find(function (item) {
        return item.email === email && item.password === password;
      });

      if (!user) {
        showMessage(message, "Invalid credentials. Please try again.", "error");
        return;
      }

      setActiveUser({
        name: user.name,
        company: user.company,
        email: user.email
      });

      showMessage(message, "Welcome back. Redirecting to your dashboard...", "success");
      window.setTimeout(function () {
        window.location.href = getBase() + "/dashboard/index.html";
      }, 900);
    });
  }

  function initSignup() {
    var form = document.querySelector('[data-auth="signup"]');
    if (!form) {
      return;
    }
    var message = document.querySelector("[data-auth-message]");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = form.querySelector("[name='name']").value.trim();
      var company = form.querySelector("[name='company']").value.trim();
      var email = form.querySelector("[name='email']").value.trim().toLowerCase();
      var password = form.querySelector("[name='password']").value;

      var users = getUsers();
      var exists = users.some(function (item) {
        return item.email === email;
      });

      if (exists) {
        showMessage(message, "An account with this email already exists.", "error");
        return;
      }

      var newUser = {
        name: name || "Client",
        company: company || "Private Client",
        email: email,
        password: password
      };

      users.push(newUser);
      saveUsers(users);
      setActiveUser({
        name: newUser.name,
        company: newUser.company,
        email: newUser.email
      });

      showMessage(message, "Account created. Redirecting to your dashboard...", "success");
      window.setTimeout(function () {
        window.location.href = getBase() + "/dashboard/index.html";
      }, 900);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLogin();
    initSignup();
  });
})();
