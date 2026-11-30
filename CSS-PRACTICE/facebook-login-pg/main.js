/*
 * Design exercise only.
 * The form is intentionally inert: nothing is read, stored or sent.
 */
(function () {
  "use strict";

  var form = document.getElementById("login-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  }

  // Placeholder links should not jump to the top of the page.
  document.querySelectorAll('a[href="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });
})();
