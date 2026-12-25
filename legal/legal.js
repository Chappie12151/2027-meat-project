/* GoStore эрх зүйн хуудсууд — МН/EN сэлгэх */
(function () {
  var KEY = 'gostore-legal-lang';
  var btns = document.querySelectorAll('.langs button');

  function set(lang) {
    document.body.classList.remove('mn', 'en');
    document.body.classList.add(lang);
    document.documentElement.lang = lang;
    btns.forEach(function (b) { b.classList.toggle('on', b.dataset.set === lang); });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  btns.forEach(function (b) {
    b.addEventListener('click', function () { set(b.dataset.set); });
  });

  var saved;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  set(saved === 'en' ? 'en' : 'mn');
})();
