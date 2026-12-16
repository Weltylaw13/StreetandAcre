// Street & Acre — small site behaviors

// Mobile menu toggle
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  // Close the menu after choosing a link
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    });
  });
})();

// Keep the copyright year current
(function () {
  var el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();

// Listing photo gallery: click a photo to view it full-screen
(function () {
  var links = Array.prototype.slice.call(
    document.querySelectorAll('.lp-gallery a[href$=".jpg"], .lp-gallery a[href$=".jpeg"], .lp-gallery a[href$=".png"], .lp-gallery a[href$=".webp"], .lp-yield-plan a')
  );
  if (!links.length) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<img alt=""><button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous photo">&lsaquo;</button>' +
    '<button class="lb-next" aria-label="Next photo">&rsaquo;</button>';
  document.body.appendChild(box);
  var img = box.querySelector('img');
  var current = 0;

  function show(i) {
    current = (i + links.length) % links.length;
    img.src = links[current].getAttribute('href');
    var thumb = links[current].querySelector('img');
    img.alt = thumb ? thumb.alt : '';
    box.classList.add('open');
  }
  function close() { box.classList.remove('open'); }

  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); show(i); });
  });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();


/* Analytics: count clicks on phone, email and tour links as Plausible events.
   Event names must also be added as goals in the Plausible dashboard. */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a || typeof window.plausible !== 'function') return;
    var href = a.getAttribute('href') || '';
    var name = a.getAttribute('data-track') ||
      (href.indexOf('tel:') === 0 ? 'Phone Click' :
       href.indexOf('mailto:') === 0 ? 'Email Click' : null);
    if (name) window.plausible(name, { props: { page: location.pathname } });
  });
})();
