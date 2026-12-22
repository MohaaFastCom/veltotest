(function () {
  'use strict';
  var land = document.getElementById('landing'); if (!land) return;
  var q = function (s) { return land.querySelector(s); }, all = function (s) { return land.querySelectorAll(s); };
  var search = q('[data-hm="search"]'); if (search) search.click();
  /* un seul exemple : si la démo est vide, on lance le premier */
  setTimeout(function () { var out = q('#demo-out'), c = q('#hero-chips .chip'); if (out && !out.children.length && c) c.click(); }, 600);
  all('.cards button').forEach(function (b) { b.addEventListener('click', function () { all('.cards button').forEach(function (x) { x.setAttribute('aria-expanded', String(x === b)); }); }); });
  all('.tabs button').forEach(function (b, i) { b.addEventListener('click', function () {
    all('.tabs button').forEach(function (x, k) { x.setAttribute('aria-selected', String(k === i)); });
    all('.flow ol').forEach(function (o, k) { o.hidden = k !== i; });
    q('#go').dataset.m = i ? 'link' : 'search';
  }); });
  q('#go').addEventListener('click', function (e) { var t = q('[data-hm="' + e.currentTarget.dataset.m + '"]'); if (t) t.click(); q('.hero-box').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  var bq = q('blockquote');
  bq.innerHTML = bq.textContent.trim().split(' ').map(function (w, i) { return '<span style="transition-delay:' + i * 60 + 'ms">' + w + '</span>'; }).join(' ');
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { if (e[0].isIntersecting) bq.classList.add('on'); }, { threshold: .5 }).observe(bq); else bq.classList.add('on');
})();
