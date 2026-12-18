(function () {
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

  // Partnership form -> dikirim ke email SAKARYA
  var TARGET_EMAIL = 'sakaryagrup64@gmail.com';
  var FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + TARGET_EMAIL;

  var form = document.getElementById('partnership-form');
  var errorBox = document.getElementById('form-error');
  var successBox = document.getElementById('form-success');
  if (form && errorBox && successBox) {
    var errorText = errorBox.querySelector('span:last-child');
    var defaultErrorMsg = errorText ? errorText.textContent : '';
    var submitBtn = form.querySelector('button[type="submit"]');
    var submitLabel = submitBtn ? submitBtn.querySelector('span') : null;
    var defaultLabel = submitLabel ? submitLabel.textContent : '';

    var labels = {
      businessName: 'Nama usaha / produsen',
      contactName: 'Nama kontak',
      whatsapp: 'Nomor WhatsApp',
      email: 'Email',
      productType: 'Jenis produk',
      location: 'Lokasi usaha',
      productDesc: 'Deskripsi produk',
      catalogLink: 'Link katalog / foto'
    };

    // Cadangan: kalau pengiriman otomatis gagal, buka aplikasi email dengan isi terisi
    function openMailFallback(data) {
      var lines = [];
      Object.keys(labels).forEach(function (key) {
        var val = data.get(key);
        if (val) lines.push(labels[key] + ': ' + val);
      });
      var subject = encodeURIComponent('Pengajuan Kemitraan Baru — SAKARYA');
      var body = encodeURIComponent(lines.join('\n'));
      window.location.href = 'mailto:' + TARGET_EMAIL + '?subject=' + subject + '&body=' + body;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errorBox.setAttribute('hidden', '');
      successBox.setAttribute('hidden', '');
      if (errorText) errorText.textContent = defaultErrorMsg;

      if (!form.checkValidity()) {
        errorBox.removeAttribute('hidden');
        return;
      }

      var data = new FormData(form);
      var payload = new FormData();
      Object.keys(labels).forEach(function (key) {
        payload.append(labels[key], data.get(key) || '-');
      });
      payload.append('_subject', 'Pengajuan Kemitraan Baru — SAKARYA');
      payload.append('_template', 'table');
      payload.append('_captcha', 'false');
      payload.append('_replyto', data.get('email') || '');

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = 'Mengirim...';

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: payload
      })
        .then(function (res) {
          return res.json().then(function (json) { return { ok: res.ok, json: json }; });
        })
        .then(function (r) {
          if (!r.ok || String(r.json.success) === 'false') throw new Error('send failed');
          successBox.removeAttribute('hidden');
          form.reset();
        })
        .catch(function () {
          if (errorText) errorText.textContent = 'Pengiriman otomatis gagal. Aplikasi email Anda akan terbuka dengan isi pengajuan yang sudah terisi — tinggal tekan Kirim.';
          errorBox.removeAttribute('hidden');
          openMailFallback(data);
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = defaultLabel;
        });
    });
  }
})();
