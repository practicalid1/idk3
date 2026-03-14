/* Sugar Draft Contact */
(function () {
  function getInquiries() {
    try {
      var raw = localStorage.getItem("sd_inquiries");
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  }

  function saveInquiries(items) {
    localStorage.setItem("sd_inquiries", JSON.stringify(items));
  }

  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) {
      return;
    }
    var message = document.querySelector("[data-contact-message]");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = {
        name: form.querySelector("[name='name']").value.trim(),
        email: form.querySelector("[name='email']").value.trim(),
        company: form.querySelector("[name='company']").value.trim(),
        service: form.querySelector("[name='service']").value,
        budget: form.querySelector("[name='budget']").value,
        message: form.querySelector("[name='message']").value.trim(),
        date: new Date().toLocaleDateString()
      };
      var inquiries = getInquiries();
      inquiries.unshift(data);
      saveInquiries(inquiries);
      form.reset();
      if (message) {
        message.textContent = "Thank you. Our client team will respond within 24 hours.";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", initContactForm);
})();
