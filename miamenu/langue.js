// Montre une seule langue : celle de l'adresse (?lang=), sinon celle du navigateur. Sans script, toutes s'affichent.
(function () {
  var s = [].slice.call(document.querySelectorAll('section')), l = [new URLSearchParams(location.search).get('lang')].concat(navigator.languages || []).map(function (x) { return String(x || '').slice(0, 2).toLowerCase(); }).filter(function (x) { return document.querySelector('section[lang="' + x.replace(/[^a-z]/g, '') + '"]') && x; })[0] || 'en';
  s.forEach(function (x) { x.hidden = x.lang !== l; });
  document.documentElement.lang = l;
  document.querySelectorAll('nav a').forEach(function (a) { if (a.dataset.l === l) a.setAttribute('aria-current', 'true'); });
})();
