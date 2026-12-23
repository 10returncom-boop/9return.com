/* ============================================================
   utils/theme.js — 全站固定白天模式（2026-12-23）
   - 站台只提供白天（light）版面，不再跟隨 localStorage 舊值轉深色
   - 仍保留 RECalcTheme API 以免既有呼叫端報錯
   - 變更時於 document 觸發 'recalc:theme' 事件（chart.js 監聽重繪）
   ============================================================ */
(function (g) {
  'use strict';

  var KEY = 'recalc-theme';
  var state = { pref: 'light' };

  /* 只允許白天；任何 dark 舊偏好一律忽略 */
  function resolve() { return 'light'; }

  function load() {
    state.pref = 'light';
    /* 清掉瀏覽器殘留的 dark 偏好，避免下次又被套回深色 */
    try { localStorage.removeItem(KEY); } catch (e) { /* 隱私模式忽略 */ }
  }

  function current() { return 'light'; }

  function apply() {
    document.documentElement.setAttribute('data-theme', 'light');
    if (typeof document.dispatchEvent === 'function') {
      try { document.dispatchEvent(new CustomEvent('recalc:theme', { detail: { theme: 'light' } })); }
      catch (e) { /* 舊瀏覽器忽略 */ }
    }
  }

  function set() { state.pref = 'light'; apply(); }

  function getPref() { return state.pref; }

  load();
  apply();

  g.RECalcTheme = { set: set, get: getPref, current: current, apply: apply };
})(typeof window !== 'undefined' ? window : globalThis);
