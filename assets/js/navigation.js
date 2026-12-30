/* Shared header and mobile navigation. */
(function () {
  var mount = document.getElementById('site-header-include');
  if (!mount) return;
  fetch('/components/header.html').then(function(response) {
    if (!response.ok) throw new Error('Header request failed: ' + response.status);
    return response.text();
  }).then(function(html) {
    mount.outerHTML = html;
    var toggle = document.getElementById('menuToggle');
    var nav = document.getElementById('mainNav');
    if (toggle && nav) {
      function setOpen(open) {
        nav.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      }
      toggle.addEventListener('click', function() { setOpen(!nav.classList.contains('open')); });
      nav.querySelectorAll('a').forEach(function(link) { link.addEventListener('click', function() { setOpen(false); }); });
    }
    document.dispatchEvent(new Event('ecopower:header-ready'));
  }).catch(function(error) { console.error('EcoPower shared header could not be loaded.', error); });
}());
