/* Shared footer initialization; safe on nested URLs. */
(function () {
  function updateYear() { ['year','footerYear'].forEach(function(id) { var el = document.getElementById(id); if (el) el.textContent = new Date().getFullYear(); }); }
  function ready() {
    updateYear();
    var mount = document.getElementById('site-footer-include');
    if (!mount) return;
    fetch('/components/footer.html').then(function(response) {
      if (!response.ok) throw new Error('Footer request failed: ' + response.status);
      return response.text();
    }).then(function(html) { mount.outerHTML = html; updateYear(); })
      .catch(function(error) { console.error('EcoPower shared footer could not be loaded.', error); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
}());
