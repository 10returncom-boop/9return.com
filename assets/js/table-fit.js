/* ==========================================================
   table-fit.js — 全站表格自適應（2026-12-23）
   1) 自動把每個 <table> 包進 .tbl-scroll（已有則略過）
   2) 3 欄以上標記 tf-multi，吃保底寬度避免手機擠成一字一行
   3) 內容真的超出時加 is-scrollable（右側漸層提示）
   4) 監看動態插入的表格（JS 渲染頁面）
   ========================================================== */
(function () {
  'use strict';
  if (window.__tfInit) { return; }
  window.__tfInit = true;

  function cols(t) {
    try {
      if (t.rows && t.rows.length && t.rows[0].cells) { return t.rows[0].cells.length; }
    } catch (e) {}
    return 0;
  }

  function wrap(t) {
    var p = t.parentElement;
    if (!p) { return; }
    if (p.classList.contains('tbl-scroll')) {
      if (cols(t) >= 3) { t.classList.add('tf-multi'); }
      return;
    }
    var w = document.createElement('div');
    w.className = 'tbl-scroll';
    p.insertBefore(w, t);
    w.appendChild(t);
    if (cols(t) >= 3) { t.classList.add('tf-multi'); }
  }

  function sync() {
    var list = document.querySelectorAll('.tbl-scroll');
    for (var i = 0; i < list.length; i++) {
      var w = list[i], t = w.querySelector('table');
      if (!t) { continue; }
      if (t.scrollWidth > w.clientWidth + 2) { w.classList.add('is-scrollable'); }
      else { w.classList.remove('is-scrollable'); }
    }
  }


  // ---- 多顏色表格：數值欄右對齊 + 正負值著色（2026-12-23） ----
  var NUMRE = /^[+\-−]?[\s]*[\d,]+(\.\d+)?[\s]*(%|元|萬|億|坪|戶|件|棟|人|年|月|日|天|倍|％)?$/;
  function decorate(t) {
    if (t.__ttDecorated || t.hasAttribute('data-notheme')) { return; }
    var rows = t.rows;
    if (!rows || rows.length < 2) { return; }
    var head = rows[0], nc = 0;
    for (var c = 0; c < head.cells.length; c++) { if (head.cells[c].tagName === 'TH') { nc++; } }
    if (!nc) { return; }  // 版面用表格不上色
    t.__ttDecorated = true;
    var total = head.cells.length, numHits = [], numTot = [];
    for (var i = 0; i < total; i++) { numHits[i] = 0; numTot[i] = 0; }
    for (var r = 1; r < rows.length; r++) {
      var tds = rows[r].cells;
      for (var j = 0; j < tds.length; j++) {
        if (tds[j].tagName !== 'TD') { continue; }
        var txt = (tds[j].textContent || '').trim();
        if (!txt) { continue; }
        numTot[j]++;
        if (NUMRE.test(txt)) { numHits[j]++; }
        if (/^[+＋]/.test(txt) && />?\d/.test(txt)) { tds[j].classList.add('tt-pos'); }
        else if (/^[-−]/.test(txt) && />?\d/.test(txt)) { tds[j].classList.add('tt-neg'); }
      }
    }
    for (var r2 = 1; r2 < rows.length; r2++) {
      var cells = rows[r2].cells;
      for (var k = 0; k < cells.length; k++) {
        if (cells[k].tagName !== 'TD') { continue; }
        if (numTot[k] >= 2 && numHits[k] / numTot[k] >= 0.7 && k > 0) {
          cells[k].classList.add('tt-num');
        }
      }
    }
  }


  // ---- 手機卡片化：把表頭寫進每個 td 的 data-label（2026-12-23 追加） ----
  function stackify(t) {
    if (t.__tfStack) { return; }
    if (t.hasAttribute('data-nostack')) { return; }
    var rows = t.rows;
    if (!rows || rows.length < 3) { return; }
    var head = null, headInBody = false;
    var thead = t.tHead;
    if (thead && thead.rows.length) { head = thead.rows[0]; }
    else if (rows[0] && rows[0].cells.length && rows[0].cells[0].tagName === 'TH') { head = rows[0]; headInBody = true; }
    if (!head) { return; }
    var labels = [];
    for (var i = 0; i < head.cells.length; i++) {
      labels.push((head.cells[i].textContent || '').replace(/\s+/g, ' ').trim());
    }
    if (labels.length < 3) { return; }          // 兩欄以內不需要卡片化
    t.__tfStack = true;
    t.classList.add('tf-stackable');
    if (headInBody) { head.classList.add('tf-headrow'); }
    var startR = headInBody ? 1 : 0;
    var body = t.tBodies && t.tBodies.length ? t.tBodies : [t];
    for (var b = 0; b < body.length; b++) {
      var rs = body[b].rows;
      for (var r = 0; r < rs.length; r++) {
        if (rs[r] === head) { continue; }
        var cells = rs[r].cells;
        for (var c = 0; c < cells.length; c++) {
          if (!labels[c]) { continue; }
          if (!cells[c].getAttribute('data-label')) {
            cells[c].setAttribute('data-label', labels[c]);
          }
        }
      }
    }
    // 首欄若為空字串，給一個中性標籤
  }

  function run() {
    var ts = document.querySelectorAll('table');
    for (var i = 0; i < ts.length; i++) { wrap(ts[i]); decorate(ts[i]); stackify(ts[i]); }
    sync();
  }

  var timer = null;
  function lazy() { clearTimeout(timer); timer = setTimeout(function () { run(); }, 120); }

  function boot() {
    run();
    window.addEventListener('resize', function () {
      clearTimeout(timer);
      timer = setTimeout(sync, 150);
    });
    if (window.MutationObserver) {
      var mo = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          if (muts[i].addedNodes && muts[i].addedNodes.length) { lazy(); return; }
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
  window.tfSync = sync;
})();
