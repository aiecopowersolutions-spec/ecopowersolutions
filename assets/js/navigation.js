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
    // Desktop pointer navigation; native details controls remain available for touch and keyboard.
    var hoverMode = window.matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');
    var groups = Array.from(nav ? nav.querySelectorAll('.ep-nav-group') : []);
    function closeOthers(current) {
      groups.forEach(function(group) {
        var details = group.querySelector('.ep-nav-dropdown');
        if (details && details !== current) details.open = false;
      });
    }
    groups.forEach(function(group) {
      var details = group.querySelector('.ep-nav-dropdown');
      if (!details) return;
      var timer;
      group.addEventListener('pointerenter', function(event) {
        if (!hoverMode.matches || event.pointerType === 'touch') return;
        clearTimeout(timer);
        closeOthers(details);
        details.open = true;
      });
      group.addEventListener('pointerleave', function(event) {
        if (!hoverMode.matches || event.pointerType === 'touch') return;
        clearTimeout(timer);
        timer = setTimeout(function() {
          if (!details.contains(document.activeElement)) details.open = false;
        }, 150);
      });
      group.addEventListener('focusout', function(event) {
        if (!group.contains(event.relatedTarget) && !group.matches(':hover')) details.open = false;
      });
      details.addEventListener('toggle', function() {
        if (details.open) closeOthers(details);
      });
      group.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && details.open) {
          details.open = false;
          group.querySelector('.ep-nav-category').focus();
        }
      });
    });
    document.addEventListener('pointerdown', function(event) {
      if (nav && !nav.contains(event.target)) closeOthers(null);
    });
    document.dispatchEvent(new Event('ecopower:header-ready'));
  }).catch(function(error) { console.error('EcoPower shared header could not be loaded.', error); });
}());
