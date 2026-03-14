/* Sugar Draft Interactive Map */
(function () {
  function initMap() {
    var map = document.querySelector("[data-map]");
    if (!map) {
      return;
    }

    var pins = map.querySelectorAll("[data-map-point]");
    var buttons = document.querySelectorAll("[data-map-button]");

    if (!pins.length || !buttons.length) {
      return;
    }

    function setActive(key) {
      pins.forEach(function (pin) {
        var isActive = pin.dataset.mapPoint === key;
        pin.classList.toggle("is-active", isActive);
      });
      buttons.forEach(function (btn) {
        var isActive = btn.dataset.mapButton === key;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setActive(btn.dataset.mapButton);
      });
    });

    setActive(buttons[0].dataset.mapButton);
  }

  document.addEventListener("DOMContentLoaded", initMap);
})();
