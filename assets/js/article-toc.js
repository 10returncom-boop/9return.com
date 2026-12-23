/* ==========================================================================
   article-toc.js — 文章頁目錄（TOC）＋閱讀進度條
   1. 自動抓 .art-body 內的 h2 產生目錄，插在正文最前面
   2. 桌機 2 欄、手機可摺疊（<details>）
   3. 點擊平滑捲動，並用 IntersectionObserver 標示目前段落
   4. 頁面頂端 2px 金色閱讀進度條
   建立：2026-12-23
   ========================================================================== */
(function () {
  if (window.__artToc) return;
  window.__artToc = true;
  var body = document.querySelector('.art-body');
  if (!body) return;
  var hs = [].slice.call(body.querySelectorAll('h2')).filter(function (h) { return h.textContent.trim().length > 1; });
  if (hs.length < 3) return;

  var css = ''
    + '.art-toc{background:#FFFCF6;border:1px solid #E6DCC8;border-left:3px solid #A8792A;border-radius:12px;'
    + 'padding:1rem 1.15rem 1.1rem;margin:0 0 1.6rem}'
    + '.art-toc-h{display:flex;align-items:center;justify-content:space-between;gap:.6rem;cursor:pointer}'
    + '.art-toc-h b{font-family:"Noto Serif TC",serif;font-size:.98rem;color:#1A1613;letter-spacing:.02em}'
    + '.art-toc-h span{font-size:.72rem;font-weight:800;color:#A8792A;letter-spacing:.08em}'
    + '.art-toc ol{list-style:none;margin:.85rem 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:.25rem .9rem;counter-reset:toc}'
    + '@media(max-width:760px){.art-toc ol{grid-template-columns:1fr}}'
    + '.art-toc li{counter-increment:toc}'
    + '.art-toc a{display:flex;gap:.5rem;padding:.34rem .1rem;font-size:.85rem;line-height:1.55;color:#3A3327;text-decoration:none;border-radius:6px;transition:.16s}'
    + '.art-toc a::before{content:counter(toc,decimal-leading-zero);font-variant-numeric:tabular-nums;font-size:.74rem;font-weight:800;color:#B08A45;flex:none;padding-top:.12rem}'
    + '.art-toc a:hover{background:rgba(199,155,69,.13);color:#7A4E10}'
    + '.art-toc a.is-cur{color:#8E2721;font-weight:800}'
    + '.art-toc a.is-cur::before{color:#8E2721}'
    + '.art-toc-body{overflow:hidden;transition:max-height .25s ease}'
    + '.art-toc.is-folded .art-toc-body{display:none}'
    + '.art-prog{position:fixed;left:0;top:0;height:2px;width:0;z-index:120;background:linear-gradient(90deg,#A8792A,#E0C07A);transition:width .1s linear}'
    + '@media print{.art-toc,.art-prog{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var prog = document.createElement('div'); prog.className = 'art-prog'; document.body.appendChild(prog);
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    prog.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var nav = document.createElement('nav');
  nav.className = 'art-toc' + (window.matchMedia('(max-width:760px)').matches ? ' is-folded' : '');
  nav.setAttribute('aria-label', '本文目錄');
  var hd = document.createElement('div');
  hd.className = 'art-toc-h';
  hd.innerHTML = '<b>本文目錄</b><span>' + hs.length + ' 個段落 ▾</span>';
  hd.addEventListener('click', function () { nav.classList.toggle('is-folded'); });
  var wrap = document.createElement('div'); wrap.className = 'art-toc-body';
  var ol = document.createElement('ol');
  hs.forEach(function (h, i) {
    h.id = h.id || ('sec-' + (i + 1));
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + h.id; a.textContent = h.textContent.trim();
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var top = h.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: top, behavior: 'smooth' });
      if (history.replaceState) history.replaceState(null, '', '#' + h.id);
    });
    li.appendChild(a); ol.appendChild(li);
  });
  wrap.appendChild(ol); nav.appendChild(hd); nav.appendChild(wrap);
  body.insertBefore(nav, body.firstChild);

  if ('IntersectionObserver' in window) {
    var links = [].slice.call(ol.querySelectorAll('a'));
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.classList.remove('is-cur'); });
        var cur = ol.querySelector('a[href="#' + e.target.id + '"]');
        if (cur) cur.classList.add('is-cur');
      });
    }, { rootMargin: '-90px 0px -70% 0px' });
    hs.forEach(function (h) { io.observe(h); });
  }
})();

/* ==========================================================================
   同分類內鏈（2026-12-23）：在既有 footer.art-foot 之後補充 3 條同分類連結
   使用獨立 class（不碰舊 .art-rel 結構）
   ========================================================================== */
(function () {
  if (window.__artMore) return;
  window.__artMore = true;
  var idx = window.__ART_IDX || [];
  var foot = document.querySelector('footer.art-foot');
  if (!idx.length || !foot) return;
  var path = decodeURIComponent(location.pathname).replace(/\\/g, '/');
  var cur = null, i;
  for (i = 0; i < idx.length; i++) { if (path.indexOf('/' + idx[i].u) > -1) { cur = idx[i]; break; } }
  var catEl = document.querySelector('.art-cat');
  var cat = cur && cur.c ? cur.c : (catEl ? catEl.textContent.trim() : '');
  if (!cat) return;
  var shown = {};
  [].slice.call(foot.querySelectorAll('a[href]')).forEach(function (a) {
    shown[a.getAttribute('href')] = 1;
  });
  var pick = idx.filter(function (a) {
    if (cur && a.u === cur.u) return false;
    if (a.c !== cat) return false;
    var href = a.u.replace('blog/', '../../blog/');
    return !shown[href];
  }).slice(0, 3);
  if (!pick.length) return;

  var css = ''
    + '.art-morelinks{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;margin:1rem 0 0;font-size:.8rem;color:#7C7264}'
    + '.art-morelinks b{font-size:.74rem;font-weight:800;letter-spacing:.1em;color:#A8792A}'
    + '.art-morelinks a{padding:.32rem .7rem;border:1px solid #E6DCC8;border-radius:999px;background:#FFFCF6;color:#2B2519;text-decoration:none;font-weight:700;transition:.16s}'
    + '.art-morelinks a:hover{border-color:#C79B45;color:#8A5F14;background:#FBF3E4}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var box = document.createElement('div');
  box.className = 'art-morelinks';
  var html = '<b>' + cat + ' 還有</b>';
  pick.forEach(function (a) {
    html += '<a href="../../' + a.u + '">' + a.t + '</a>';
  });
  box.innerHTML = html;
  foot.parentNode.insertBefore(box, foot.nextSibling);
})();
