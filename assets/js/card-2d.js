/* card-2d.js · 2026-12-23 · 卡片 2D 插畫自動掛載（純 SVG，不耗額度、離線可用）
   用法：卡片元素加 data-2d="i-tax"（可選 data-no="03"、data-c2d="bg1|bg2" 自訂底色）
   插畫類型：i-bank i-calc i-tax i-doc i-building i-house i-key i-rent
             i-crane i-map i-ruler i-bar i-coin i-clock i-hand i-book
*/
(function () {
  var INK = "#1F3448", ACC = "#C08040", MID = "#8FB2C9", PAPER = "#FFFFFF", SOFT = "#D8E4EC";
  var SPRITE = ''
  + '<symbol id="i-bank" viewBox="0 0 140 100">'
  + '<path d="M70 12 114 38H26Z" fill="' + INK + '"/>'
  + '<rect x="34" y="44" width="11" height="34" rx="2" fill="' + ACC + '"/>'
  + '<rect x="56" y="44" width="11" height="34" rx="2" fill="' + MID + '"/>'
  + '<rect x="78" y="44" width="11" height="34" rx="2" fill="' + ACC + '"/>'
  + '<rect x="100" y="44" width="11" height="34" rx="2" fill="' + MID + '"/>'
  + '<rect x="26" y="82" width="90" height="9" rx="3" fill="' + INK + '"/>'
  + '<circle cx="70" cy="30" r="4" fill="' + PAPER + '" opacity=".9"/></symbol>'

  + '<symbol id="i-calc" viewBox="0 0 140 100">'
  + '<rect x="46" y="12" width="50" height="76" rx="9" fill="' + INK + '"/>'
  + '<rect x="54" y="20" width="34" height="16" rx="3" fill="' + PAPER + '" opacity=".92"/>'
  + '<rect x="54" y="44" width="9" height="9" rx="2" fill="' + MID + '"/><rect x="67" y="44" width="9" height="9" rx="2" fill="' + MID + '"/><rect x="80" y="44" width="9" height="9" rx="2" fill="' + ACC + '"/>'
  + '<rect x="54" y="58" width="9" height="9" rx="2" fill="' + MID + '"/><rect x="67" y="58" width="9" height="9" rx="2" fill="' + MID + '"/><rect x="80" y="58" width="9" height="9" rx="2" fill="' + ACC + '"/>'
  + '<rect x="54" y="72" width="22" height="8" rx="2" fill="' + MID + '"/><rect x="80" y="72" width="9" height="8" rx="2" fill="' + ACC + '"/>'
  + '<line x1="104" y1="30" x2="120" y2="30" stroke="' + PAPER + '" stroke-opacity=".0"/></symbol>'

  + '<symbol id="i-tax" viewBox="0 0 140 100">'
  + '<rect x="34" y="10" width="52" height="72" rx="5" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/>'
  + '<rect x="43" y="22" width="34" height="4" rx="2" fill="' + INK + '" opacity=".55"/>'
  + '<rect x="43" y="33" width="26" height="4" rx="2" fill="' + MID + '"/>'
  + '<rect x="43" y="44" width="30" height="4" rx="2" fill="' + MID + '"/>'
  + '<rect x="43" y="55" width="20" height="4" rx="2" fill="' + MID + '"/>'
  + '<circle cx="98" cy="66" r="17" fill="none" stroke="#B0473B" stroke-width="3.4"/>'
  + '<path d="M90 58 L106 74 M106 58 L90 74" stroke="#B0473B" stroke-width="3" stroke-linecap="round"/></symbol>'

  + '<symbol id="i-doc" viewBox="0 0 140 100">'
  + '<rect x="26" y="30" width="46" height="58" rx="4" fill="' + MID + '" opacity=".55"/>'
  + '<rect x="34" y="20" width="48" height="60" rx="4" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2.6"/>'
  + '<rect x="43" y="32" width="30" height="3.6" rx="2" fill="' + INK + '" opacity=".5"/>'
  + '<rect x="43" y="41" width="22" height="3.6" rx="2" fill="' + MID + '"/>'
  + '<rect x="43" y="50" width="26" height="3.6" rx="2" fill="' + MID + '"/>'
  + '<circle cx="96" cy="56" r="16" fill="none" stroke="' + ACC + '" stroke-width="4"/>'
  + '<line x1="107" y1="68" x2="120" y2="81" stroke="' + ACC + '" stroke-width="5" stroke-linecap="round"/></symbol>'

  + '<symbol id="i-building" viewBox="0 0 140 100">'
  + '<rect x="30" y="18" width="52" height="72" rx="3" fill="' + INK + '"/>'
  + '<g fill="' + PAPER + '" opacity=".92">'
  + '<rect x="38" y="26" width="11" height="10" rx="1.5"/><rect x="54" y="26" width="11" height="10" rx="1.5"/><rect x="70" y="26" width="6" height="10" rx="1.5"/>'
  + '<rect x="38" y="42" width="11" height="10" rx="1.5"/><rect x="54" y="42" width="11" height="10" rx="1.5"/><rect x="70" y="42" width="6" height="10" rx="1.5"/>'
  + '<rect x="38" y="58" width="11" height="10" rx="1.5"/><rect x="54" y="58" width="11" height="10" rx="1.5"/><rect x="70" y="58" width="6" height="10" rx="1.5"/></g>'
  + '<rect x="84" y="46" width="30" height="44" rx="3" fill="' + ACC + '" opacity=".9"/>'
  + '<rect x="92" y="56" width="8" height="8" rx="1.5" fill="' + PAPER + '"/><rect x="104" y="56" width="5" height="8" rx="1.5" fill="' + PAPER + '"/>'
  + '<rect x="92" y="70" width="8" height="8" rx="1.5" fill="' + PAPER + '"/><rect x="104" y="70" width="5" height="8" rx="1.5" fill="' + PAPER + '"/>'
  + '<rect x="52" y="76" width="10" height="14" fill="' + PAPER + '" opacity=".85"/></symbol>'

  + '<symbol id="i-house" viewBox="0 0 140 100">'
  + '<path d="M70 14 116 50H24Z" fill="' + ACC + '"/>'
  + '<rect x="34" y="48" width="72" height="42" rx="3" fill="' + INK + '"/>'
  + '<rect x="60" y="64" width="20" height="26" rx="2" fill="' + PAPER + '" opacity=".9"/>'
  + '<rect x="42" y="58" width="13" height="13" rx="2" fill="' + PAPER + '" opacity=".85"/>'
  + '<rect x="88" y="58" width="13" height="13" rx="2" fill="' + PAPER + '" opacity=".85"/>'
  + '<rect x="96" y="18" width="7" height="16" rx="2" fill="' + INK + '"/>'
  + '<circle cx="112" cy="34" r="6" fill="' + MID + '"/></symbol>'

  + '<symbol id="i-key" viewBox="0 0 140 100">'
  + '<circle cx="52" cy="40" r="17" fill="none" stroke="' + ACC + '" stroke-width="7"/>'
  + '<circle cx="52" cy="40" r="5" fill="' + ACC + '"/>'
  + '<rect x="66" y="36" width="52" height="8" rx="4" fill="' + ACC + '"/>'
  + '<rect x="100" y="44" width="7" height="14" rx="3" fill="' + ACC + '"/>'
  + '<rect x="112" y="44" width="7" height="10" rx="3" fill="' + ACC + '"/>'
  + '<rect x="24" y="66" width="92" height="26" rx="6" fill="' + INK + '" opacity=".12"/>'
  + '<rect x="34" y="72" width="72" height="4" rx="2" fill="' + INK + '" opacity=".35"/>'
  + '<rect x="34" y="82" width="48" height="4" rx="2" fill="' + MID + '"/></symbol>'

  + '<symbol id="i-rent" viewBox="0 0 140 100">'
  + '<path d="M58 22 92 48H24Z" fill="' + MID + '"/>'
  + '<rect x="32" y="46" width="52" height="40" rx="3" fill="' + INK + '"/>'
  + '<rect x="48" y="62" width="18" height="24" rx="2" fill="' + PAPER + '" opacity=".9"/>'
  + '<rect x="38" y="54" width="9" height="9" rx="1.5" fill="' + PAPER + '" opacity=".85"/>'
  + '<rect x="88" y="40" width="40" height="28" rx="6" fill="' + ACC + '"/>'
  + '<circle cx="96" cy="52" r="3.5" fill="' + PAPER + '"/>'
  + '<rect x="104" y="48" width="18" height="4" rx="2" fill="' + PAPER + '" opacity=".9"/>'
  + '<rect x="104" y="56" width="12" height="4" rx="2" fill="' + PAPER + '" opacity=".7"/></symbol>'

  + '<symbol id="i-crane" viewBox="0 0 140 100">'
  + '<rect x="40" y="20" width="8" height="66" fill="' + INK + '"/>'
  + '<rect x="40" y="20" width="66" height="7" fill="' + INK + '"/>'
  + '<rect x="28" y="86" width="34" height="8" rx="2" fill="' + ACC + '"/>'
  + '<line x1="96" y1="27" x2="96" y2="52" stroke="' + ACC + '" stroke-width="3"/>'
  + '<rect x="88" y="52" width="16" height="12" rx="2" fill="' + ACC + '"/>'
  + '<path d="M48 34 L96 27" stroke="' + MID + '" stroke-width="2.4"/>'
  + '<path d="M48 60 L96 27" stroke="' + MID + '" stroke-width="1.6" stroke-dasharray="4 4"/>'
  + '<rect x="104" y="66" width="26" height="22" rx="3" fill="' + INK + '" opacity=".14"/>'
  + '<rect x="104" y="66" width="26" height="22" rx="3" fill="none" stroke="' + INK + '" stroke-opacity=".35" stroke-width="2"/></symbol>'

  + '<symbol id="i-map" viewBox="0 0 140 100">'
  + '<path d="M22 30 56 20 84 32 118 22V74L84 84 56 72 22 82Z" fill="' + SOFT + '"/>'
  + '<path d="M56 20V72M84 32V84" stroke="' + PAPER + '" stroke-width="3"/>'
  + '<path d="M22 30 56 20 84 32 118 22V74L84 84 56 72 22 82Z" fill="none" stroke="' + INK + '" stroke-opacity=".35" stroke-width="2"/>'
  + '<path d="M70 40c8 0 14 6 14 13 0 10-14 21-14 21S56 63 56 53c0-7 6-13 14-13Z" fill="' + ACC + '"/>'
  + '<circle cx="70" cy="53" r="4.5" fill="' + PAPER + '"/></symbol>'

  + '<symbol id="i-ruler" viewBox="0 0 140 100">'
  + '<g transform="rotate(-16 70 50)">'
  + '<rect x="16" y="40" width="108" height="22" rx="5" fill="' + ACC + '" opacity=".92"/>'
  + '<g stroke="' + PAPER + '" stroke-width="2.6" stroke-linecap="round">'
  + '<line x1="30" y1="40" x2="30" y2="50"/><line x1="44" y1="40" x2="44" y2="47"/>'
  + '<line x1="58" y1="40" x2="58" y2="50"/><line x1="72" y1="40" x2="72" y2="47"/>'
  + '<line x1="86" y1="40" x2="86" y2="50"/><line x1="100" y1="40" x2="100" y2="47"/></g></g>'
  + '<rect x="28" y="74" width="30" height="16" rx="3" fill="' + INK + '" opacity=".18"/>'
  + '<path d="M92 76h26v14H92z" fill="none" stroke="' + MID + '" stroke-width="2.4"/></symbol>'

  + '<symbol id="i-bar" viewBox="0 0 140 100">'
  + '<rect x="26" y="56" width="16" height="32" rx="3" fill="' + MID + '"/>'
  + '<rect x="50" y="42" width="16" height="46" rx="3" fill="' + INK + '"/>'
  + '<rect x="74" y="30" width="16" height="58" rx="3" fill="' + ACC + '"/>'
  + '<rect x="98" y="20" width="16" height="68" rx="3" fill="' + INK + '" opacity=".55"/>'
  + '<line x1="20" y1="90" x2="122" y2="90" stroke="' + INK + '" stroke-opacity=".35" stroke-width="2.6"/>'
  + '<path d="M26 40 44 30 60 34 78 18" fill="none" stroke="' + ACC + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
  + '<circle cx="78" cy="18" r="4" fill="' + ACC + '"/></symbol>'

  + '<symbol id="i-coin" viewBox="0 0 140 100">'
  + '<ellipse cx="62" cy="76" rx="30" ry="9" fill="' + ACC + '" opacity=".85"/>'
  + '<ellipse cx="62" cy="66" rx="30" ry="9" fill="' + ACC + '"/>'
  + '<ellipse cx="62" cy="66" rx="18" ry="5" fill="' + PAPER + '" opacity=".75"/>'
  + '<ellipse cx="62" cy="55" rx="30" ry="9" fill="' + ACC + '"/>'
  + '<ellipse cx="62" cy="55" rx="18" ry="5" fill="' + PAPER + '" opacity=".6"/>'
  + '<path d="M96 46 112 30" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>'
  + '<path d="M104 28h10v10" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></symbol>'

  + '<symbol id="i-clock" viewBox="0 0 140 100">'
  + '<circle cx="64" cy="52" r="30" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="4"/>'
  + '<path d="M64 32v20l14 9" fill="none" stroke="' + ACC + '" stroke-width="4.4" stroke-linecap="round"/>'
  + '<circle cx="64" cy="52" r="4" fill="' + INK + '"/>'
  + '<rect x="98" y="58" width="26" height="26" rx="4" fill="' + MID + '" opacity=".55"/>'
  + '<rect x="98" y="58" width="26" height="8" rx="4" fill="' + MID + '"/>'
  + '<circle cx="106" cy="74" r="2.6" fill="' + PAPER + '"/><circle cx="114" cy="74" r="2.6" fill="' + PAPER + '"/></symbol>'

  + '<symbol id="i-hand" viewBox="0 0 140 100">'
  + '<rect x="30" y="26" width="34" height="46" rx="4" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2.6"/>'
  + '<rect x="38" y="36" width="18" height="3.4" rx="2" fill="' + INK + '" opacity=".45"/>'
  + '<rect x="38" y="45" width="14" height="3.4" rx="2" fill="' + MID + '"/>'
  + '<path d="M62 62h18a8 8 0 0 1 0 16H62" fill="' + ACC + '"/>'
  + '<path d="M62 62 46 52" stroke="' + ACC + '" stroke-width="9" stroke-linecap="round"/>'
  + '<rect x="86" y="60" width="34" height="14" rx="7" fill="' + MID + '"/>'
  + '<rect x="96" y="46" width="24" height="10" rx="5" fill="' + INK + '" opacity=".22"/>'
  + '<circle cx="76" cy="70" r="3.6" fill="' + PAPER + '"/></symbol>'

  + '<symbol id="i-book" viewBox="0 0 140 100">'
  + '<path d="M24 26c14-6 28-6 42 2v50c-14-8-28-8-42-2Z" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2.8"/>'
  + '<path d="M116 26c-14-6-28-6-42 2v50c14-8 28-8 42-2Z" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2.8"/>'
  + '<path d="M32 38c10-3 20-3 30 2M32 50c10-3 20-3 30 2" stroke="' + MID + '" stroke-width="2.6" stroke-linecap="round"/>'
  + '<path d="M108 38c-10-3-20-3-30 2M108 50c-10-3-20-3-30 2" stroke="' + SOFT + '" stroke-width="2.6" stroke-linecap="round"/>'
  + '<circle cx="70" cy="72" r="9" fill="' + ACC + '" opacity=".9"/>'
  + '<path d="M70 66v12M64 72h12" stroke="' + PAPER + '" stroke-width="2.4" stroke-linecap="round"/></symbol>';

  function mount() {
    if (document.querySelector('.c2d-sprite')) return;
    var sp = document.createElement('div');
    sp.className = 'c2d-sprite';
    sp.setAttribute('aria-hidden', 'true');
    sp.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    sp.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' + SPRITE + '</svg>';
    document.body.appendChild(sp);

    var CARDS = '.th-card,.tl-card,.pd-card,[data-2d]';
    var nodes = document.querySelectorAll(CARDS);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.querySelector(':scope > .c2d')) continue;
      var kind = el.getAttribute('data-2d') || autoKind(el);
      if (!kind) continue;
      var no = el.getAttribute('data-no') || ('0' + (i + 1)).slice(-2);
      var bg1 = el.getAttribute('data-c2d') || '';
      var wrap = document.createElement('span');
      wrap.className = 'c2d';
      wrap.setAttribute('aria-hidden', 'true');
      if (bg1) wrap.style.setProperty('--c2d-bg1', bg1);
      wrap.innerHTML = '<span class="c2d-no">9Return</span>'
        + '<svg viewBox="0 0 140 100" role="presentation"><use href="#' + kind + '"></use></svg>';
      el.insertBefore(wrap, el.firstChild);
    }
  }
  function autoKind(el) {
    var c = el.getAttribute('data-cat') || '';
    var m = { '貸款融資': 'i-bank', '稅費成本': 'i-tax', '租賃投報': 'i-rent', '都更危老': 'i-crane',
              '土地開發': 'i-map', '坪數計算': 'i-ruler', '市場分析': 'i-bar', '買賣': 'i-hand', '租賃': 'i-key', '知識庫': 'i-book' };
    return m[c] || '';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
