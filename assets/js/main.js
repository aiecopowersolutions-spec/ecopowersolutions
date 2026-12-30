/* Shared footer initialization. */
(function () {
  function ready() { ['year','footerYear'].forEach(function(id) { var el = document.getElementById(id); if (el) el.textContent = new Date().getFullYear(); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
}());
