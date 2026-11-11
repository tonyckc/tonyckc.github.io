(function () {
  'use strict';

  var image = document.getElementById('visitor-map-image');
  var link = document.getElementById('visitor-map-link');
  var status = document.getElementById('visitor-map-status');
  if (!image || !link || !status) return;

  function unavailable() {
    link.hidden = true;
    status.hidden = false;
    status.textContent = 'Visitor map is currently unavailable.';
  }

  status.textContent = 'Loading visitor map…';
  var timeout = window.setTimeout(unavailable, 8000);
  image.onload = function () {
    window.clearTimeout(timeout);
    link.hidden = false;
    status.hidden = true;
  };
  image.onerror = function () {
    window.clearTimeout(timeout);
    unavailable();
  };
  image.src = image.getAttribute('data-src');
}());
