(function () {
  'use strict';

  var widget = document.getElementById('visitor-map-widget');
  var status = document.getElementById('visitor-map-status');
  if (!widget || !status) return;

  function unavailable() {
    widget.style.opacity = '0';
    widget.inert = true;
    status.hidden = false;
    status.textContent = 'Visitor map is currently unavailable.';
  }

  status.textContent = 'Loading visitor map…';
  var timeout = window.setTimeout(unavailable, 8000);

  // Keep the globe linked to the verified public profile, even before the
  // provider's separate statistics request has completed.
  var observer = new MutationObserver(function () {
    var link = widget.querySelector('#mmvst_a');
    var statistics = document.getElementById('visitor-statistics-link');
    if (!link || !statistics || !widget.querySelector('.mmvst_globe')) return;

    window.clearTimeout(timeout);
    link.href = statistics.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'View visitor statistics for Kecheng Chen’s homepage');
    widget.style.opacity = '1';
    widget.inert = false;
    status.hidden = true;
    observer.disconnect();
  });
  observer.observe(widget, {childList: true, subtree: true});

  widget.addEventListener('error', function (event) {
    if (event.target.id !== 'mmvst_globe') return;
    window.clearTimeout(timeout);
    unavailable();
  }, true);
}());
