/* 九回 9Return — header nav 與 mega 欄位互相連動
   nav 項目 hover/focus → 對應 mega 欄位高亮
   mega 欄位 hover      → 對應 nav 項目高亮
   版本：v10.24 */
(function () {
  var nav = document.querySelector('.v10-nav');
  var mega = document.getElementById('v10Mega');
  if (!nav || !mega) return;

  /* 選單開關（legacy 頁面本身沒有 v10 的 inline 腳本，這裡補上） */
  var btn = document.getElementById('v10MegaBtn');
  if (btn && !btn.dataset.bound) {
    btn.dataset.bound = '1';
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var open = mega.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mega.classList.contains('is-open')) {
        mega.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('click', function (e) {
      if (!mega.contains(e.target) && !btn.contains(e.target)) {
        mega.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var links = Array.prototype.slice.call(nav.querySelectorAll('a[data-col]'));
  var cols = {};
  Array.prototype.forEach.call(mega.querySelectorAll('.v10-mega-col[data-col]'), function (c) {
    cols[c.getAttribute('data-col')] = c;
  });

  function hot(dc, on) {
    links.forEach(function (a) {
      a.classList.toggle('is-linked', !!on && a.getAttribute('data-col') === dc);
    });
    Object.keys(cols).forEach(function (k) {
      cols[k].classList.toggle('is-hot', !!on && k === dc);
    });
  }

  links.forEach(function (a) {
    var dc = a.getAttribute('data-col');
    a.addEventListener('mouseenter', function () { hot(dc, true); });
    a.addEventListener('focus', function () { hot(dc, true); });
    a.addEventListener('mouseleave', function () { hot(dc, false); });
    a.addEventListener('blur', function () { hot(dc, false); });
  });

  Object.keys(cols).forEach(function (k) {
    var c = cols[k];
    c.addEventListener('mouseenter', function () { hot(k, true); });
    c.addEventListener('mouseleave', function () { hot(k, false); });
  });

  mega.addEventListener('mouseleave', function () { hot(null, false); });
})();
