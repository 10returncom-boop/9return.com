/* 九回 9Return · nav 專屬下拉 + 全站導覽
   2026-12-23：nav 每一項都有對應下拉；header 右側「全站導覽」聚合所有主題分類與連結。*/
(function () {
  "use strict";

  var rootEl = document.body;
  var root = rootEl && rootEl.getAttribute("data-root");
  if (!root) {
    var sEl = document.querySelector('script[src*="nav-dropdown.js"]');
    if (sEl) {
      root = (sEl.getAttribute("src") || "").replace(/assets\/js\/nav-dropdown\.js.*$/, "");
    }
  }
  if (!root) root = "./";
  if (root.slice(-1) !== "/") root += "/";

  var MENU = {
    "小九說市": [
      ["區段行情資料庫", "以區段為單位比價，實價登錄五道判讀", "transaction-price-database/index.html"],
      ["買賣八步與費用", "從開價到交屋，稅費、貸款與自備款", "sale/index.html"],
      ["租賃與包租代管", "租金定價、租約十條、投報率算例", "leasing/index.html"],
      ["影音踏查", "7 支影片：政策變動與重劃區現場", "transaction-price-database/index.html#videos"]
    ],
    "小九田地": [
      ["土地開發全流程", "從尋地到使照的十個階段", "land-development-handbook/index.html"],
      ["都更與危老重建", "容積獎勵、同意比率、流程年限", "urban-renewal/index.html"],
      ["都更投報率試算", "共同負擔與分回比例先算再談", "urban-renewal-roi-calculator/index.html"],
      ["台中重劃區指南", "22 個重劃區、58 個代表建案", "taichung_landzone/index.html"],
      ["全台重劃區資料庫", "各縣市重劃區與建案索引", "taiwan-land-rezone/index.html"]
    ],
    "小九工具": [
      ["50 種不動產試算", "房貸、稅費、租金、都更、土地開發", "tools/index.html"],
      ["113 種財務試算", "不動產 × 財務管理完整清單", "recalc/index.html"],
      ["租金行情地圖", "行政區 × 房型 × 樓層的租金區間", "rent-map-calculator/index.html"],
      ["都更投報率試算", "權利變換與共同負擔算例", "urban-renewal-roi-calculator/index.html"]
    ],
    "九回說識": [
      ["不動產主題知識索引", "全站十二個主題的總入口", "knowledge/index.html"],
      ["台灣不動產名詞 500 詞", "分類索引與白話解釋", "taiwan-real-estate-glossary/index.html"],
      ["金庸人物房商 EQ", "12 位人物 × 4 維度 × 8 題測驗", "jinyong-psychology/index.html"],
      ["世界建築史", "30 種風格、100 篇專業內文", "architecture-atlas/index.html"]
    ],
    "九回BLOG": [
      ["最新不動產新聞與觀察", "每月三篇，政策與行情拆解", "blog/index.html"],
      ["2027 房市新趨勢", "台中五個會動的變數", "blog/index.html#posts"],
    ]
  };

  /* 全站導覽：所有主題分類與連結 */
  var NAVALL = [
    { t: "小九說市", h: "transaction-price-database/index.html", items: [
      ["區段行情資料庫", "以區段為單位比價，實價登錄五道判讀", "transaction-price-database/index.html"],
      ["買賣八步與費用", "從開價到交屋，稅費、貸款與自備款", "sale/index.html"],
      ["租賃與包租代管", "租金定價、租約十條、投報率算例", "leasing/index.html"],
      ["影音踏查", "7 支影片：政策變動與重劃區現場", "transaction-price-database/index.html#videos"]
    ]},
    { t: "小九田地", h: "land-development-handbook/index.html", items: [
      ["土地開發全流程", "從尋地到使照的十個階段", "land-development-handbook/index.html"],
      ["都更與危老重建", "容積獎勵、同意比率、流程年限", "urban-renewal/index.html"],
      ["都更投報率試算", "共同負擔與分回比例先算再談", "urban-renewal-roi-calculator/index.html"],
      ["台中重劃區指南", "22 個重劃區、58 個代表建案", "taichung_landzone/index.html"],
      ["全台重劃區資料庫", "各縣市重劃區與建案索引", "taiwan-land-rezone/index.html"]
    ]},
    { t: "小九工具", h: "tools/index.html", items: [
      ["50 種不動產試算", "房貸、稅費、租金、都更、土地開發", "tools/index.html"],
      ["113 種進階財務試算", "不動產 60 ＋ 財務管理 53", "recalc/index.html"],
      ["租金行情地圖", "行政區 × 房型 × 樓層的租金區間", "rent-map-calculator/index.html"],
      ["都更投報率試算", "權利變換與共同負擔算例", "urban-renewal-roi-calculator/index.html"]
    ]},
    { t: "九回說識", h: "knowledge/index.html", items: [
      ["不動產主題知識索引", "全站十二個主題的總入口", "knowledge/index.html"],
      ["台灣不動產名詞 500 詞", "分類索引與白話解釋", "taiwan-real-estate-glossary/index.html"],
      ["金庸人物房商 EQ", "12 位人物 × 4 維度 × 8 題測驗", "jinyong-psychology/index.html"],
      ["世界建築史", "30 種風格、100 篇專業內文", "architecture-atlas/index.html"]
    ]},
    { t: "九回BLOG", h: "blog/index.html", items: [
      ["最新不動產新聞與觀察", "每月三篇，政策與行情拆解", "blog/index.html"],
      ["2027 房市新趨勢", "台中五個會動的變數", "blog/index.html#posts"],
    ]},
    { t: "九回服務", h: "services.html", items: [
      ["預約評估", "填需求、我們回電安排時間", "contact.html"],
      ["服務項目", "都更、土地開發與整合行銷", "services.html"],
      ["收費方式", "評估與顧問方案", "pricing.html"],
      ["關於九回", "團隊、方法與實績", "about.html"],
      ["知識商品目錄", "線上選物與工具包", "shop/index.html"]
    ]}
  ];

  var FOOT = [
    ["租金行情地圖", "rent-map-calculator/index.html"],
    ["113 種試算", "recalc/index.html"],
    ["名詞 500 詞", "taiwan-real-estate-glossary/index.html"],
    ["重劃區資料庫", "taiwan-land-rezone/index.html"],
    ["網站地圖", "sitemap.xml"]
  ];

  /* ---------- 1. 全站導覽按鈕（放在「預約評估」左邊） ---------- */
  var mega = document.getElementById("v10Mega");
  if (!mega) {
    mega = document.createElement("div");
    mega.id = "v10Mega";
    mega.className = "v10-mega";
    document.body.insertBefore(mega, document.body.firstChild);
  }
  /* 面板必須是 body 直接子層：header 有 backdrop-filter 會讓 position:fixed 相對 header 定位而被裁掉 */
  if (mega.parentElement !== document.body) {
    document.body.appendChild(mega);
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function buildMega() {
    var h = '<div class="v10-mega-in"><div class="v10-mega-grid">';
    NAVALL.forEach(function (col) {
      h += '<div class="v10-mega-col"><a class="v10-mega-h" href="' + root + col.h + '"><span>' + esc(col.t) + '</span><i aria-hidden="true">\u2192</i></a>';
      col.items.forEach(function (it) {
        h += '<a href="' + root + it[2] + '"><b>' + esc(it[0]) + '</b><small>' + esc(it[1]) + '</small></a>';
      });
      h += "</div>";
    });
    h += '</div><div class="v10-mega-foot"><span>\u71b1\u9580\u5165\u53e3</span>';
    FOOT.forEach(function (it) {
      h += '<a href="' + root + it[1] + '">' + esc(it[0]) + '</a>';
    });
    h += "</div></div>";
    return h;
  }

  mega.innerHTML = buildMega();
  mega.classList.remove("is-open");

  var hact = document.querySelector(".v10-hact");
  var btn = document.getElementById("v10MegaBtn");
  if (!btn && hact) {
    btn = document.createElement("button");
    btn.id = "v10MegaBtn";
    hact.insertBefore(btn, hact.querySelector(".v10-cta") || hact.firstChild);
  }
  if (btn) {
    btn.className = "v10-navall";
    btn.setAttribute("type", "button");
    btn.setAttribute("aria-controls", "v10Mega");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "\u958b\u555f\u5168\u7ad9\u5c0e\u89bd");
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span>\u5168\u7ad9\u5c0e\u89bd</span>';
  }

  function setOpen(v) {
    if (v) { mega.classList.add("is-open"); } else { mega.classList.remove("is-open"); }
    /* 以行內樣式直接控制，避免外部 CSS 權重/覆寫造成面板高度為 0 */
    if (v) {
      mega.style.maxHeight = "74vh";
      mega.style.opacity = "1";
      mega.style.visibility = "visible";
      mega.style.overflowY = "auto";
    } else {
      mega.style.maxHeight = "0px";
      mega.style.opacity = "0";
      mega.style.visibility = "hidden";
    }
    if (btn) {
      btn.setAttribute("aria-expanded", v ? "true" : "false");
      btn.classList.toggle("is-on", !!v);
    }
  }

  /* 滑鼠滑進「全站導覽」即展開，並固定保持展開（不因移開而收合） */
  if (btn && !btn.hasAttribute("data-hover-open")) {
    btn.setAttribute("data-hover-open", "1");
    var openMega = function () { setOpen(true); };
    btn.addEventListener("mouseenter", openMega);
    btn.addEventListener("mouseover", openMega);
    btn.addEventListener("focus", openMega);
    mega.addEventListener("mouseenter", openMega);
  }

  /* 用「事件委派 + 捕獲階段」綁定：即使按鈕被其他腳本重建、或被上層 stopPropagation 攔截，開關仍然有效 */
  if (!document.documentElement.hasAttribute("data-nd-mega")) {
    document.documentElement.setAttribute("data-nd-mega", "1");
    document.addEventListener("click", function (e) {
      var t = e.target;
      var hit = (t && t.closest) ? t.closest("#v10MegaBtn") : null;
      if (hit) {
        e.preventDefault();
        setOpen(!mega.classList.contains("is-open"));
        return;
      }
      if (mega.classList.contains("is-open") && !mega.contains(t)) setOpen(false);
    }, true);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    mega.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
  }

  /* ---------- 2. nav 每一項的下拉 ---------- */
  var nav = document.querySelector(".v10-nav");
  if (!nav) return;
  var links = nav.querySelectorAll("a");
  if (!links.length) return;

  var ddHost = document.createElement("div");
  ddHost.className = "nvdd-host";
  document.body.appendChild(ddHost);

  var current = null;
  var hideTimer = null;

  function clearTimer() {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
  }

  function hide() {
    if (current && current.node) current.node.classList.remove("is-on");
    current = null;
  }

  function scheduleHide() {
    clearTimer();
    hideTimer = setTimeout(hide, 140);
  }

  function build(label, items, anchor) {
    var box = document.createElement("div");
    box.className = "nvdd";

    var head = document.createElement("p");
    head.className = "nvdd-t";
    head.textContent = label;
    box.appendChild(head);

    items.forEach(function (it) {
      var a = document.createElement("a");
      a.className = "nvdd-i";
      a.href = root + it[2];
      var b = document.createElement("b");
      b.textContent = it[0];
      var s = document.createElement("small");
      s.textContent = it[1];
      a.appendChild(b);
      a.appendChild(s);
      box.appendChild(a);
    });

    ddHost.appendChild(box);
    position(box, anchor);
    return box;
  }

  function position(box, anchor) {
    var r = anchor.getBoundingClientRect();
    var w = box.offsetWidth;
    var left = r.left;
    var maxLeft = window.innerWidth - w - 12;
    if (left > maxLeft) left = maxLeft;
    if (left < 12) left = 12;
    box.style.left = left + "px";
    box.style.top = (r.bottom + 6) + "px";
  }

  Array.prototype.forEach.call(links, function (a) {
    var label = (a.textContent || "").trim();
    var items = MENU[label];
    if (!items) return;
    a.classList.add("nvdd-trigger");

    function open() {
      clearTimer();
      if (current && current.anchor === a) return;
      hide();
      var box = build(label, items, a);
      box.classList.add("is-on");
      box.addEventListener("mouseenter", clearTimer);
      box.addEventListener("mouseleave", scheduleHide);
      current = { node: box, anchor: a };
    }

    a.addEventListener("mouseenter", open);
    a.addEventListener("focus", open);
    a.addEventListener("mouseleave", scheduleHide);
    a.addEventListener("blur", scheduleHide);
    a.addEventListener("click", function () { clearTimer(); hide(); });
  });

  var test = /[?&]nvddtest=(\d+)/.exec(location.search);
  var testMode = !!test;
  if (test) {
    var target = links[parseInt(test[1], 10) - 1];
    if (target) {
      setTimeout(function () { target.dispatchEvent(new Event("mouseenter")); }, 350);
    }
  }

  window.addEventListener("scroll", function () { if (!testMode) hide(); }, { passive: true });
  window.addEventListener("resize", function () { if (!testMode) hide(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") hide();
  });
/* 僅供視覺驗證：?mega=1 自動展開全站導覽 */
  if (/[?&]mega=1/.test(location.search)) {
    setTimeout(function () { setOpen(true); }, 400);
  }
})();