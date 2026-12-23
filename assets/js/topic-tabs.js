/* ==========================================================================
   topic-tabs.js — 主題站 tabpage 分類條行為
   1. 點擊平滑捲動到對應區塊（扣掉 header + tab 條高度）
   2. 捲動時以 IntersectionObserver 高亮當前區塊
   3. 若 tab 帶 data-cat（BLOG 等篩選式），交由頁面既有邏輯處理，本檔不接管
   建立：2026-12-23
   ========================================================================== */
(function () {
  var bar = document.querySelector('.tp-tabs');
  if (!bar) return;
  var tabs = [].slice.call(bar.querySelectorAll('.tp-tab'));

  var anchors = tabs.filter(function (a) {
    var h = a.getAttribute('href') || '';
    return h.charAt(0) === '#' && h.length > 1;
  });

  function offset() {
    return bar.getBoundingClientRect().height + 66 + 12;
  }

  anchors.forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      var el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      var y = el.getBoundingClientRect().top + window.pageYOffset - offset();
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      tabs.forEach(function (x) { x.classList.remove('is-on'); });
      a.classList.add('is-on');
      history.replaceState(null, '', '#' + id);
    });
  });

  if (!anchors.length || !('IntersectionObserver' in window)) return;

  var map = {};
  anchors.forEach(function (a) {
    var el = document.getElementById(a.getAttribute('href').slice(1));
    if (el) map[el.id] = a;
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var a = map[en.target.id];
      if (!a) return;
      tabs.forEach(function (x) { x.classList.remove('is-on'); });
      a.classList.add('is-on');
    });
  }, { rootMargin: '-140px 0px -62% 0px', threshold: 0 });
  Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
})();
