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

  // Publications summary ("2 published · 1 preprint · …"), counted from the status badges on the page.
  var pubsHead = document.querySelector('.pubs-head');
  if (pubsHead) {
    var parts = [['published', 'published'], ['preprint', 'preprint', 'preprints'], ['review', 'under review'], ['working', 'working paper', 'working papers']];
    var summary = document.createElement('p');
    summary.className = 'pub-summary';
    parts.forEach(function (p) {
      var n = document.querySelectorAll('.badge--' + p[0]).length;
      if (!n) return;
      if (summary.childNodes.length) summary.appendChild(document.createTextNode(' · '));
      var s = document.createElement('span');
      s.className = p[0];
      s.innerHTML = '<b>' + n + '</b> ' + (n > 1 && p[2] ? p[2] : p[1]);
      summary.appendChild(s);
    });
    if (summary.childNodes.length) pubsHead.appendChild(summary);
  }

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
