/* Sugar Draft Consultation Booking */
(function () {
  function getBookings() {
    try {
      var raw = localStorage.getItem("sd_bookings");
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  }

  function saveBookings(bookings) {
    localStorage.setItem("sd_bookings", JSON.stringify(bookings));
  }

  function renderBookings(bookings, list) {
    if (!list) {
      return;
    }
    if (!bookings.length) {
      list.innerHTML = '<div class="booking-card">No consultations booked yet.</div>';
      return;
    }
    list.innerHTML = bookings.map(function (booking) {
      return (
        '<div class="booking-card">' +
          '<div class="project-meta">' + booking.date + ' · ' + booking.time + ' · ' + booking.timezone + '</div>' +
          '<h4>' + booking.project + '</h4>' +
          '<p class="text-soft">' + booking.notes + '</p>' +
        '</div>'
      );
    }).join("");
  }

  function initBooking() {
    var form = document.querySelector("[data-booking-form]");
    if (!form) {
      return;
    }
    var list = document.querySelector("[data-booking-list]");
    var message = document.querySelector("[data-booking-message]");
    var bookings = getBookings();
    renderBookings(bookings, list);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = {
        name: form.querySelector("[name='name']").value.trim(),
        email: form.querySelector("[name='email']").value.trim(),
        project: form.querySelector("[name='project']").value.trim(),
        date: form.querySelector("[name='date']").value,
        time: form.querySelector("[name='time']").value,
        timezone: form.querySelector("[name='timezone']").value,
        notes: form.querySelector("[name='notes']").value.trim() || "No additional notes"
      };

      bookings.unshift(data);
      saveBookings(bookings);
      renderBookings(bookings, list);
      form.reset();
      if (message) {
        message.textContent = "Booking saved. Our team will confirm within 24 hours.";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", initBooking);
})();
