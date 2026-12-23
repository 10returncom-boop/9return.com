/* 九回 9Return — header nav 與 mega 欄位互相連動
   nav 項目 hover/focus → 對應 mega 欄位高亮
   mega 欄位 hover      → 對應 nav 項目高亮
   版本：v10.24 */
(function () {
  var nav = document.querySelector('.v10-nav');
  var mega = document.getElementById('v10Mega');
  if (!nav || !mega) return;

  /* 選單開關統一由 nav-dropdown.js 處理（曾在此重複綁定造成 toggle 兩次互相抵消、點了沒反應）
     → 2026-12-23 移除本檔的開關邏輯，避免雙重 toggle */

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
