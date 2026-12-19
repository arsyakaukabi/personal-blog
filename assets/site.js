// Shared behaviour for every page of kaukabi.com
(function () {
  // "Expand all" / "Collapse all" buttons open or close every card in their section.
  [].forEach.call(document.querySelectorAll('.toggle-all'), function (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      [].forEach.call(btn.closest('.panel').querySelectorAll('details'), function (d) { d.open = open; });
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Collapse all' : 'Expand all';
    });
  });

  // Print every card open, then restore the ones that were closed.
  var closed = [];
  window.addEventListener('beforeprint', function () {
    closed = [].filter.call(document.querySelectorAll('details'), function (d) { return !d.open; });
    closed.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    closed.forEach(function (d) { d.open = false; });
  });
})();
