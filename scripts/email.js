(function () {
  'use strict';

  // Must match the key used by encode-email.py.
  var KEY = 'Ya!aAAUtqPDVfGa3';

  var link = document.querySelector('.email-link');
  if (!link) return;

  // 1.8 / 2.8: the HTML only ever contains gibberish and a decoy href;
  // this converts them into the real address and a working mailto: link.
  function decode(encoded) {
    var raw = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
    var bytes = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) {
      bytes[i] = raw.charCodeAt(i) ^ KEY.charCodeAt(i % KEY.length);
    }
    return new TextDecoder().decode(bytes);
  }

  // 1.10 / 2.10: nothing is decoded until a real user interacts with the page.
  var events = ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'scroll', 'wheel'];

  function reveal() {
    events.forEach(function (name) {
      window.removeEventListener(name, reveal);
    });
    var address = decode(link.textContent.trim());
    link.textContent = address;
    link.href = 'mailto:' + address;
    link.classList.add('revealed');
  }

  events.forEach(function (name) {
    window.addEventListener(name, reveal, { passive: true });
  });
})();
