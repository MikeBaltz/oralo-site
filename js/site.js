// Language toggle and copy-email button for the text pages (index.html has its own script).
(function () {
  var root = document.documentElement;
  function setLang(l) {
    root.dataset.lang = l; root.lang = l;
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.set === l)); });
    try { localStorage.setItem('oralo-lang', l); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.set); }); });
  var l = 'en';
  try { l = localStorage.getItem('oralo-lang') || ((navigator.language || '').toLowerCase().indexOf('el') === 0 ? 'el' : 'en'); } catch (e) {}
  setLang(l === 'el' ? 'el' : 'en');

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(btn.dataset.copy).then(function () {
        btn.innerHTML = '<span class="en">Copied</span><span class="el">Αντιγράφηκε</span>';
      }).catch(function () {});
    });
  });
})();
