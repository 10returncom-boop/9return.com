/* ==========================================================================
   site-rail.js — 全站左側固定側欄
   內容全部由頁面現有 DOM 生成（零客製、零維護）：
     1. 本站分類：複製頁面上的 .tp-tabs 連結（沒有則用 .bl-cats / 子分類）
     2. 熱門文章：固定 3 篇 BLOG
     3. 小九工具：固定 3 個試算工具
     4. 總 portal：七個大主題
     5. 作者卡
   建立：2026-12-23
   ========================================================================== */
(function () {
  if (window.__ssRail) return;
  window.__ssRail = true;

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  var body = document.body;
  /* 站根前綴：由 <body data-root="..."> 取得，讓 file:// 直開也能正確連到站根頁面 */
  var SS_ROOT = (function () {
    var dr = body.getAttribute('data-root');
    if (dr) return dr;
    var ss = document.querySelectorAll('script[src*="site-rail.js"]');
    if (ss.length) {
      var src = ss[ss.length - 1].getAttribute('src') || '';
      var i = src.indexOf('assets/js/site-rail.js');
      if (i > -1) return src.slice(0, i) || './';
    }
    return '/';
  })();
  function ssUrl(p) {
    if (!p) return '#';
    if (p === '/') return SS_ROOT + 'index.html';
    if (p.charAt(0) !== '/') return p;               /* 已是相對路徑，直接用 */
    var tail = p.slice(1);
    if (p.slice(-1) === '/' || tail.indexOf('.') === -1) tail = tail.replace(/\/$/, '') + '/index.html';
    return SS_ROOT + tail;
  }
  body.classList.add('ss-on');

  var rail = el('aside', 'ss-rail');
  rail.setAttribute('aria-label', '站內導覽側欄');

  /* --- 底色跟隨頁面主色，讓整頁底色一致 --- */
  function pageBg() {
    var cur = document.body, guard = 0, c = '';
    while (cur && guard++ < 6) {
      c = window.getComputedStyle(cur).backgroundColor || '';
      if (c && c !== 'transparent' && !/rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\)/.test(c)) break;
      cur = cur.parentElement;
    }
    return c || '#FFFFFF';
  }
  /* 頁面若用背景圖（紙紋等），側欄也跟隨同一張，但壓一層 88% 底色薄霧，保留質感又不干擾文字 */
  function paintRail() {
    var bs = window.getComputedStyle(document.body);
    var base = pageBg();
    var m = base.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/);
    if (bs.backgroundImage && bs.backgroundImage !== 'none' && m) {
      var veil = 'rgba(' + m[1] + ',' + m[2] + ',' + m[3] + ',.88)';
      rail.style.backgroundColor = base;
      rail.style.backgroundImage = 'linear-gradient(' + veil + ',' + veil + '),' + bs.backgroundImage;
      rail.style.backgroundSize = 'auto,' + (bs.backgroundSize || 'cover');
      rail.style.backgroundPosition = '0 0,' + (bs.backgroundPosition || 'center');
      rail.style.backgroundRepeat = 'no-repeat,' + (bs.backgroundRepeat || 'no-repeat');
      rail.style.backgroundAttachment = 'scroll, fixed';
    } else {
      rail.style.background = base;
    }
  }
  paintRail();
  /* 深色/淺色模式切換或主題 class 變動時，重新跟隨底色 */
  try {
    var mo = new MutationObserver(paintRail);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
  } catch (e) { }

  /* --- 品牌 --- */
  rail.appendChild(el('div', 'ss-brand',
    '<span class="mk">九</span><div><b>九回 9Return</b><span>不動產知識整合站</span></div>'));

  /* --- 1. 本站分類（由 tp-tabs 生成） --- */
  var tabs = [].slice.call(document.querySelectorAll('.tp-tabs .tp-tab'));
  if (tabs.length) {
    var g1 = el('div', 'ss-grp', '<h6>本站分類</h6>');
    tabs.forEach(function (a) {
      var link = el('a');
      link.href = a.getAttribute('href');
      link.textContent = a.textContent.trim();
      if (a.classList.contains('is-on')) link.classList.add('is-on');
      if (a.hasAttribute('data-cat')) link.setAttribute('data-cat', a.getAttribute('data-cat'));
      g1.appendChild(link);
    });
    rail.appendChild(g1);
  } else {
    // 沒有 tab 條：改列該站的子分類頁
    var chips = [].slice.call(document.querySelectorAll('.bl-cat,.gl-cat,.ur-chip,.th-chip'))
      .filter(function (x) { return x.tagName === 'A'; }).slice(0, 8);
    if (chips.length) {
      var g0 = el('div', 'ss-grp', '<h6>本頁分類</h6>');
      chips.forEach(function (a) {
        var l = el('a');
        l.href = a.getAttribute('href') || '#';
        l.textContent = a.textContent.trim();
        g0.appendChild(l);
      });
      rail.appendChild(g0);
    }
  }

  /* --- 2. 熱門文章 --- */
  var hot = el('div', 'ss-grp', '<h6>熱門文章</h6>');
  [
    ['/blog/cbc-dec-2026-credit-easing/', '央行 12/18 新制'],
    ['/blog/second-home-loan-after-cap-removal/', '第二戶解禁，自備款差多少'],
    ['/blog/2027-housing-outlook-taichung/', '2027 房市新趨勢']
  ].forEach(function (p) {
    var a = el('a');
    a.href = ssUrl(p[0]);
    a.textContent = p[1];
    hot.appendChild(a);
  });
  rail.appendChild(hot);

  /* --- 3. 小九工具 --- */
  var tl = el('div', 'ss-grp', '<h6>自己算一次</h6>');
  [
    ['/tools/loan-monthly-payment/', '房貸月付金', '含寬限期與總利息'],
    ['/tools/buy-total-cost/', '買方總支出', '頭期、稅費、裝修'],
    ['/tools/rent-net-yield/', '淨租金投報', '扣空置、代管、修繕'],
    ['/tools/', '50 種工具總覽', '']
  ].forEach(function (p) {
    var a = el('a');
    a.href = ssUrl(p[0]);
    a.innerHTML = '<b>' + p[1] + '</b>' + (p[2] ? '<small>' + p[2] + '</small>' : '');
    if (p[2]) a.style.display = 'block';
    tl.appendChild(a);
  });
  rail.appendChild(tl);

  /* --- 4. 總 portal --- */
  var portal = el('div', 'ss-grp', '<h6>總入口</h6>');
  [
    ['/transaction-price-database/', '小九說市'],
    ['/land-development-handbook/', '小九田地'],
    ['/tools/', '小九工具'],
    ['/knowledge/', '九回說識'],
    ['/blog/', '九回BLOG']
  ].forEach(function (p) {
    var a = el('a');
    a.href = ssUrl(p[0]);
    a.textContent = p[1];
    portal.appendChild(a);
  });
  rail.appendChild(portal);

  /* --- 5. 作者 --- */
  rail.appendChild(el('div', 'ss-author',
    '<span class="av">九</span><div><b>九回編輯部</b><p>台中｜都更整合・土地開發</p></div>'));

  body.appendChild(rail);

  /* --- 手機／平板：浮動鈕開合 --- */
  var btn = el('button', 'ss-toggle', '☰');
  btn.type = 'button';
  btn.setAttribute('aria-label', '開啟站內導覽');
  btn.addEventListener('click', function () { body.classList.toggle('ss-open'); });
  body.appendChild(btn);

  /* --- 分類連動：rail 內的 data-cat 交給頁面既有篩選 --- */
  rail.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-cat]');
    if (!a) return;
    var cat = a.getAttribute('data-cat');
    var target = document.querySelector('.tp-tab[data-cat="' + cat + '"]') ||
                 document.querySelector('.bs-cat[data-cat="' + cat + '"]');
    if (target) { e.preventDefault(); target.click(); }
  });

  /* --- 捲動高亮（僅錨點式） --- */
  var anchors = [].slice.call(rail.querySelectorAll('a[href^="#"]'));
  if (anchors.length && 'IntersectionObserver' in window) {
    var map = {};
    anchors.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      var t = document.getElementById(id);
      if (t) map[id] = a;
    });
    var io = new IntersectionObserver(function (ens) {
      ens.forEach(function (en) {
        if (!en.isIntersecting) return;
        anchors.forEach(function (x) { x.classList.remove('is-on'); });
        if (map[en.target.id]) map[en.target.id].classList.add('is-on');
      });
    }, { rootMargin: '-140px 0px -62% 0px' });
    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  }
})();
