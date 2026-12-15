(function () {
  // Mobile menu
  var toggle = document.getElementById('mobile-menu-toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var isHidden = menu.hasAttribute('hidden');
      if (isHidden) {
        menu.removeAttribute('hidden');
        toggle.setAttribute('aria-expanded', 'true');
      } else {
        menu.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    menu.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Partnership form
  var form = document.getElementById('partnership-form');
  var errorBox = document.getElementById('form-error');
  var successBox = document.getElementById('form-success');
  if (form && errorBox && successBox) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errorBox.setAttribute('hidden', '');
      successBox.setAttribute('hidden', '');

      if (!form.checkValidity()) {
        errorBox.removeAttribute('hidden');
        return;
      }

      successBox.removeAttribute('hidden');
      form.reset();
    });
  }
})();
