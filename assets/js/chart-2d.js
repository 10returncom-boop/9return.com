/* chart-2d.js · 2026-12-23 · 12 種熱門圖表引擎（純 SVG，不耗額度、離線可用）
   用法：
   <div class="c2dc" data-chart="pie" data-labels="A|B|C" data-values="30|45|25" data-title="標題"></div>
   支援：pie donut bar hbar stacked line area radar scatter funnel gauge heatmap timeline
   多序列：data-series="名稱1:1,2,3;名稱2:4,5,6"
*/
(function () {
  var PAL = ['#2F6F9E', '#C08040', '#2E8B70', '#A34A3C', '#6B5AA6', '#3F7E8C', '#8A5A8C', '#C08A3E', '#4F7A28', '#A0522D'];
  var INK = '#152230';

  function num(s) { return (s || '').split('|').map(function (v) { return parseFloat(v) || 0; }); }
  function labs(s) { return (s || '').split('|').filter(function (v) { return v !== ''; }); }
  function series(s) {
    if (!s) return [];
    return s.split(';').map(function (g) {
      var i = g.indexOf(':');
      return { name: g.slice(0, i), values: num(g.slice(i + 1).replace(/,/g, '|')) };
    });
  }
  function cleanPoints(str) {
    var arr = String(str || '').trim().split(/\s+/), out = [];
    for (var i = 0; i < arr.length; i++) {
      var pr = arr[i].split(',');
      var x = parseFloat(pr[0]), y = parseFloat(pr[1]);
      if (isFinite(x) && isFinite(y)) out.push(x + ',' + y);
    }
    return out.join(' ');
  }
  function el(tag, attrs, inner) {
    var a = '';
    if (attrs && typeof attrs.points !== 'undefined') attrs.points = cleanPoints(attrs.points);
    for (var k in attrs) a += ' ' + k + '="' + attrs[k] + '"';
    return '<' + tag + a + '>' + (inner || '') + '</' + tag + '>';
  }
  function svgWrap(w, h, body, label) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + (label || '圖表') + '" preserveAspectRatio="xMidYMid meet">' + body + '</svg>';
  }
  function fmt(v) { return (Math.round(v * 10) / 10).toString(); }

  /* ---------- 圓餅 / 環圈 ---------- */
  function pie(cfg) {
    var L = labs(cfg.labels), V = num(cfg.values), tot = V.reduce(function (a, b) { return a + b; }, 0) || 1;
    var donut = cfg.chart === 'donut';
    var cx = 200, cy = 180, r = 118, r0 = donut ? 66 : 0, a0 = -Math.PI / 2, out = '';
    for (var i = 0; i < V.length; i++) {
      var a1 = a0 + Math.PI * 2 * V[i] / tot;
      var large = (a1 - a0) > Math.PI ? 1 : 0;
      var x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0);
      var x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1);
      var d;
      if (donut) {
        var ix1 = cx + r0 * Math.cos(a1), iy1 = cy + r0 * Math.sin(a1);
        var ix2 = cx + r0 * Math.cos(a0), iy2 = cy + r0 * Math.sin(a0);
        d = 'M' + x1 + ' ' + y1 + 'A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2 + ' ' + y2
          + 'L' + ix1 + ' ' + iy1 + 'A' + r0 + ' ' + r0 + ' 0 ' + large + ' 0 ' + ix2 + ' ' + iy2 + 'Z';
      } else {
        d = 'M' + cx + ' ' + cy + 'L' + x1 + ' ' + y1 + 'A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2 + ' ' + y2 + 'Z';
      }
      out += el('path', { d: d, fill: PAL[i % PAL.length], stroke: '#fff', 'stroke-width': 2 });
      var am = (a0 + a1) / 2, lx = cx + (r * 0.68) * Math.cos(am), ly = cy + (r * 0.68) * Math.sin(am);
      if (!donut && V[i] / tot > 0.06) out += el('text', { x: lx, y: ly + 5, 'text-anchor': 'middle', fill: '#fff', 'font-size': 13, 'font-weight': 800 }, fmt(V[i] / tot * 100) + '%');
      a0 = a1;
    }
    if (donut) out += el('text', { x: cx, y: cy - 2, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 27, 'font-weight': 800 }, fmt(tot)) + el('text', { x: cx, y: cy + 20, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 12, opacity: .6 }, '合計');
    for (var j = 0; j < L.length; j++) {
      var yy = 92 + j * 26;
      out += el('rect', { x: 372, y: yy - 11, width: 12, height: 12, rx: 3, fill: PAL[j % PAL.length] });
      out += el('text', { x: 392, y: yy, fill: 'currentColor', 'font-size': 13 }, L[j] + '　' + V[j] + '（' + fmt(V[j] / tot * 100) + '%）');
    }
    return svgWrap(640, 360, out, cfg.title);
  }

  /* ---------- 柱狀 / 橫條 ---------- */
  function bar(cfg, horiz) {
    var L = labs(cfg.labels), V = num(cfg.values), max = Math.max.apply(null, V) * 1.12;
    var out = '', W = 640, H = 360, L0 = horiz ? 108 : 56, R = 24, T = 26, B = 52, pw = W - L0 - R, ph = H - T - B;
    for (var g = 0; g < 4; g++) {
      var gy = T + ph * g / 3;
      out += el('line', { x1: L0, y1: gy, x2: W - R, y2: gy, stroke: 'currentColor', 'stroke-opacity': .1 });
    }
    for (var i = 0; i < V.length; i++) {
      if (horiz) {
        var bh = ph / V.length * 0.58, y = T + ph * (i + .5) / V.length - bh / 2, bw = pw * V[i] / max;
        out += el('text', { x: L0 - 12, y: y + bh / 2 + 5, 'text-anchor': 'end', fill: 'currentColor', 'font-size': 13, 'font-weight': 600 }, L[i]);
        out += el('rect', { x: L0, y: y, width: bw, height: bh, rx: bh / 2, fill: PAL[i % PAL.length] });
        out += el('text', { x: L0 + bw + 10, y: y + bh / 2 + 5, fill: PAL[i % PAL.length], 'font-size': 12.5, 'font-weight': 800 }, fmt(V[i]));
      } else {
        var bw2 = pw / V.length * 0.56, cx = L0 + pw * (i + .5) / V.length, bh2 = ph * V[i] / max;
        out += el('rect', { x: cx - bw2 / 2, y: T + ph - bh2, width: bw2, height: bh2, rx: 7, fill: PAL[i % PAL.length] });
        out += el('text', { x: cx, y: T + ph - bh2 - 8, 'text-anchor': 'middle', fill: PAL[i % PAL.length], 'font-size': 12.5, 'font-weight': 800 }, fmt(V[i]));
        out += el('text', { x: cx, y: H - 26, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 12, opacity: .7 }, L[i]);
      }
    }
    return svgWrap(W, H, out, cfg.title);
  }

  /* ---------- 堆疊柱 ---------- */
  function stacked(cfg) {
    var L = labs(cfg.labels), S = series(cfg.series), W = 640, H = 360, L0 = 56, R = 24, T = 44, B = 54, pw = W - L0 - R, ph = H - T - B;
    var tots = L.map(function (_, i) { return S.reduce(function (a, s) { return a + (s.values[i] || 0); }, 0); });
    var max = Math.max.apply(null, tots) * 1.14, out = '', lx = L0;
    S.forEach(function (s, k) {
      out += el('rect', { x: lx, y: 10, width: 11, height: 11, rx: 3, fill: PAL[k % PAL.length] });
      out += el('text', { x: lx + 16, y: 20, fill: 'currentColor', 'font-size': 12, opacity: .75 }, s.name);
      lx += 34 + s.name.length * 13;
    });
    for (var g = 0; g < 4; g++) { var gy = T + ph * g / 3; out += el('line', { x1: L0, y1: gy, x2: W - R, y2: gy, stroke: 'currentColor', 'stroke-opacity': .1 }); }
    L.forEach(function (lb, i) {
      var cx = L0 + pw * (i + .5) / L.length, bw = pw / L.length * 0.46, acc = 0;
      S.forEach(function (s, k) {
        var v = s.values[i] || 0, bh = ph * v / max, y = T + ph - ph * (acc + v) / max;
        out += el('rect', { x: cx - bw / 2, y: y, width: bw, height: Math.max(bh - 2, 2), rx: 4, fill: PAL[k % PAL.length] });
        acc += v;
      });
      out += el('text', { x: cx, y: T + ph - ph * acc / max - 9, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 12.5, 'font-weight': 800 }, fmt(acc));
      out += el('text', { x: cx, y: H - 26, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 12, opacity: .7 }, lb);
    });
    return svgWrap(W, H, out, cfg.title);
  }

  /* ---------- 折線 / 面積 ---------- */
  function linechart(cfg, area) {
    var L = labs(cfg.labels), S = series(cfg.series), W = 640, H = 360, L0 = 58, R = 118, T = 32, B = 52, pw = W - L0 - R, ph = H - T - B;
    var all = S.reduce(function (a, s) { return a.concat(s.values); }, []);
    var mx = Math.max.apply(null, all) * 1.08, mn = Math.min.apply(null, all) * 0.86, out = '';
    for (var g = 0; g < 5; g++) {
      var gy = T + ph * g / 4;
      out += el('line', { x1: L0, y1: gy, x2: W - R, y2: gy, stroke: 'currentColor', 'stroke-opacity': .1 });
      out += el('text', { x: L0 - 10, y: gy + 4, 'text-anchor': 'end', fill: 'currentColor', 'font-size': 11, opacity: .55 }, fmt(mx - (mx - mn) * g / 4));
    }
    L.forEach(function (lb, i) {
      var x = L0 + pw * (L.length > 1 ? i / (L.length - 1) : .5);
      out += el('text', { x: x, y: H - 24, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 11.5, opacity: .7 }, lb);
    });
    S.forEach(function (s, k) {
      var pts = s.values.map(function (v, i) {
        var x = L0 + pw * (L.length > 1 ? i / (L.length - 1) : .5);
        var y = T + ph * (1 - (v - mn) / (mx - mn));
        return [x, y];
      });
      if (area) {
        var d = 'M' + pts[0][0] + ' ' + (T + ph) + 'L' + pts.map(function (p) { return p[0] + ' ' + p[1]; }).join('L') + 'L' + pts[pts.length - 1][0] + ' ' + (T + ph) + 'Z';
        out += el('path', { d: d, fill: PAL[k % PAL.length], 'fill-opacity': .16 });
      }
      out += el('polyline', { points: pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' '), fill: 'none', stroke: PAL[k % PAL.length], 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
      pts.forEach(function (p) { out += el('circle', { cx: p[0], cy: p[1], r: 4.2, fill: '#fff', stroke: PAL[k % PAL.length], 'stroke-width': 2.4 }); });
      var lastP = pts[pts.length - 1];
      out += el('text', { x: lastP[0] + 12, y: lastP[1] + 4, fill: PAL[k % PAL.length], 'font-size': 12.5, 'font-weight': 700 }, s.name + ' ' + fmt(s.values[s.values.length - 1]));
    });
    return svgWrap(W, H, out, cfg.title);
  }

  /* ---------- 雷達 ---------- */
  function radar(cfg) {
    var L = labs(cfg.labels), V = num(cfg.values), W = 640, H = 400, cx = 300, cy = 200, R = 130, n = L.length, out = '';
    if (!n) return svgWrap(W, H, '', cfg.title);
    while (V.length < n) V.push(0);
    V = V.slice(0, n).map(function (v) { return isFinite(v) ? v : 0; });
    var mx = Math.max.apply(null, V) * 1.1;
    if (!isFinite(mx) || mx <= 0) mx = 1;
    for (var ring = 1; ring <= 4; ring++) {
      var pts = [];
      for (var i = 0; i < n; i++) {
        var a = -Math.PI / 2 + Math.PI * 2 * i / n;
        pts.push((cx + R * ring / 4 * Math.cos(a)).toFixed(1) + ',' + (cy + R * ring / 4 * Math.sin(a)).toFixed(1));
      }
      out += el('polygon', { points: pts.join(' '), fill: 'none', stroke: 'currentColor', 'stroke-opacity': .13 });
    }
    var poly = [];
    for (var j = 0; j < n; j++) {
      var ang = -Math.PI / 2 + Math.PI * 2 * j / n;
      out += el('line', { x1: cx, y1: cy, x2: cx + R * Math.cos(ang), y2: cy + R * Math.sin(ang), stroke: 'currentColor', 'stroke-opacity': .12 });
      var lx = cx + (R + 26) * Math.cos(ang), ly = cy + (R + 26) * Math.sin(ang);
      out += el('text', { x: lx, y: ly + 4, 'text-anchor': Math.abs(Math.cos(ang)) < .2 ? 'middle' : (Math.cos(ang) > 0 ? 'start' : 'end'), fill: 'currentColor', 'font-size': 12, 'font-weight': 600 }, L[j]);
      poly.push((cx + R * V[j] / mx * Math.cos(ang)).toFixed(1) + ',' + (cy + R * V[j] / mx * Math.sin(ang)).toFixed(1));
    }
    out += el('polygon', { points: poly.join(' '), fill: PAL[0], 'fill-opacity': .28, stroke: PAL[0], 'stroke-width': 3 });
    out += el('text', { x: 16, y: 18, fill: 'currentColor', 'font-size': 11, opacity: .5 }, '滿分 ' + fmt(mx));
    return svgWrap(W, H, out, cfg.title);
  }

  /* ---------- 散佈 ---------- */
  function scatter(cfg) {
    var pts = (cfg.points || '').split(';').filter(Boolean).map(function (p) { var a = p.split(','); return [parseFloat(a[0]), parseFloat(a[1])]; }).filter(function (p) { return isFinite(p[0]) && isFinite(p[1]); });
    var W = 640, H = 380, L0 = 62, R = 26, T = 28, B = 56, pw = W - L0 - R, ph = H - T - B;
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs) * .95, x1 = Math.max.apply(null, xs) * 1.05;
    var y0 = Math.min.apply(null, ys) * .95, y1 = Math.max.apply(null, ys) * 1.05, out = '';
    for (var g = 0; g < 4; g++) {
      var gy = T + ph * g / 3;
      out += el('line', { x1: L0, y1: gy, x2: W - R, y2: gy, stroke: 'currentColor', 'stroke-opacity': .1 });
      out += el('text', { x: L0 - 10, y: gy + 4, 'text-anchor': 'end', fill: 'currentColor', 'font-size': 11, opacity: .55 }, fmt(y1 - (y1 - y0) * g / 3));
    }
    pts.forEach(function (p, i) {
      var x = L0 + pw * (p[0] - x0) / (x1 - x0), y = T + ph * (1 - (p[1] - y0) / (y1 - y0));
      out += el('circle', { cx: x, cy: y, r: 6.5, fill: PAL[i % PAL.length], 'fill-opacity': .78, stroke: '#fff', 'stroke-width': 1.4 });
    });
    out += el('text', { x: L0 + pw / 2, y: H - 18, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 12, opacity: .65 }, cfg.xlabel || 'X 軸');
    out += el('text', { x: 14, y: T + ph / 2, fill: 'currentColor', 'font-size': 12, opacity: .65, transform: 'rotate(-90 14 ' + (T + ph / 2) + ')' }, cfg.ylabels || 'Y 軸');
    return svgWrap(W, H, out, cfg.title);
  }

  /* ---------- 漏斗 ---------- */
  function funnel(cfg) {
    var L = labs(cfg.labels), V = num(cfg.values), W = 640, H = 46 + L.length * 52, top = V[0] || 1, out = '';
    var cx = 330, maxw = 300;
    L.forEach(function (lb, i) {
      var w = maxw * V[i] / top, y = 22 + i * 52;
      out += el('text', { x: 148, y: y + 24, 'text-anchor': 'end', fill: 'currentColor', 'font-size': 12.5, 'font-weight': 600 }, lb);
      out += el('rect', { x: cx - w / 2, y: y, width: w, height: 34, rx: 9, fill: PAL[i % PAL.length], 'fill-opacity': .22, stroke: PAL[i % PAL.length], 'stroke-opacity': .6 });
      out += el('text', { x: cx, y: y + 22, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 12.5, 'font-weight': 800 }, V[i]);
      out += el('text', { x: W - 18, y: y + 22, 'text-anchor': 'end', fill: PAL[i % PAL.length], 'font-size': 12, 'font-weight': 700 }, fmt(V[i] / top * 100) + '%');
    });
    return svgWrap(W, H, out, cfg.title);
  }

  /* ---------- 量表 ---------- */
  function gauge(cfg) {
    var v = parseFloat(cfg.value) || 0, mx = parseFloat(cfg.max) || 100, W = 480, H = 300, cx = 240, cy = 210, r = 150;
    var pct = Math.min(v / mx, 1), out = '';
    out += el('path', { d: 'M' + (cx - r) + ' ' + cy + 'A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy, fill: 'none', stroke: 'currentColor', 'stroke-opacity': .12, 'stroke-width': 26, 'stroke-linecap': 'round' });
    var a = Math.PI * (1 - pct), ex = cx + r * Math.cos(-a * 0 + Math.PI - Math.PI * pct), ey = cy - r * Math.sin(Math.PI * pct);
    out += el('path', { d: 'M' + (cx - r) + ' ' + cy + 'A' + r + ' ' + r + ' 0 0 1 ' + ex.toFixed(1) + ' ' + ey.toFixed(1), fill: 'none', stroke: PAL[0], 'stroke-width': 26, 'stroke-linecap': 'round' });
    out += el('text', { x: cx, y: cy - 26, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 38, 'font-weight': 800 }, fmt(v));
    out += el('text', { x: cx, y: cy - 2, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 13, opacity: .6 }, cfg.unit || ('／' + mx));
    out += el('text', { x: cx, y: cy + 34, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 12, opacity: .55 }, fmt(pct * 100) + '% ／ 上限 ' + mx);
    return svgWrap(W, H, out, cfg.title);
  }

  /* ---------- 熱力圖 ---------- */
  function heatmap(cfg) {
    var rows = labs(cfg.rows), cols = labs(cfg.cols), V = num(cfg.values), W = 640, out = '';
    var cw = (W - 120) / cols.length, chh = 40, H = 60 + rows.length * chh, mx = Math.max.apply(null, V);
    cols.forEach(function (c, j) { out += el('text', { x: 112 + cw * (j + .5), y: 28, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 11.5, opacity: .65 }, c); });
    rows.forEach(function (r, i) {
      out += el('text', { x: 100, y: 60 + i * chh + 25, 'text-anchor': 'end', fill: 'currentColor', 'font-size': 12, 'font-weight': 600 }, r);
      cols.forEach(function (c, j) {
        var v = V[i * cols.length + j] || 0, o = 0.12 + 0.78 * (v / mx);
        out += el('rect', { x: 112 + cw * j + 3, y: 46 + i * chh, width: cw - 6, height: chh - 8, rx: 7, fill: PAL[0], 'fill-opacity': o.toFixed(2) });
        out += el('text', { x: 112 + cw * (j + .5), y: 46 + i * chh + 22, 'text-anchor': 'middle', fill: o > .55 ? '#fff' : 'currentColor', 'font-size': 11.5, 'font-weight': 700 }, fmt(v));
      });
    });
    return svgWrap(W, H, out, cfg.title);
  }

  /* ---------- 時間軸 ---------- */
  function timeline(cfg) {
    var items = (cfg.items || '').split(';').filter(Boolean).map(function (s) { var a = s.split(':'); return [a[0], a[1], a[2] || '']; });
    var W = 640, H = 56 + items.length * 62, out = '';
    out += el('line', { x1: 96, y1: 30, x2: 96, y2: H - 20, stroke: PAL[0], 'stroke-opacity': .35, 'stroke-width': 3 });
    items.forEach(function (it, i) {
      var y = 40 + i * 62;
      out += el('circle', { cx: 96, cy: y, r: 8, fill: PAL[i % PAL.length] });
      out += el('text', { x: 78, y: y + 4, 'text-anchor': 'end', fill: 'currentColor', 'font-size': 13, 'font-weight': 800 }, it[0]);
      out += el('text', { x: 120, y: y - 2, fill: 'currentColor', 'font-size': 13.5, 'font-weight': 700 }, it[1]);
      if (it[2]) out += el('text', { x: 120, y: y + 18, fill: 'currentColor', 'font-size': 12, opacity: .65 }, it[2]);
    });
    return svgWrap(W, H, out, cfg.title);
  }

  function render(node) {
    var cfg = {
      chart: node.getAttribute('data-chart'),
      title: node.getAttribute('data-title') || '',
      labels: node.getAttribute('data-labels') || '',
      values: node.getAttribute('data-values') || '',
      series: node.getAttribute('data-series') || '',
      points: node.getAttribute('data-points') || '',
      items: node.getAttribute('data-items') || '',
      rows: node.getAttribute('data-rows') || '',
      cols: node.getAttribute('data-cols') || '',
      value: node.getAttribute('data-value') || '0',
      max: node.getAttribute('data-max') || '100',
      unit: node.getAttribute('data-unit') || '',
      xlabel: node.getAttribute('data-xlabel') || '',
      ylabels: node.getAttribute('data-ylabel') || ''
    };
    var out = '';
    if ((cfg.chart === 'line' || cfg.chart === 'area') && !cfg.series && cfg.values) {
      cfg.series = '數值:' + cfg.values.replace(/\|/g, ',');
    }
    switch (cfg.chart) {
      case 'pie': case 'donut': out = pie(cfg); break;
      case 'bar': out = bar(cfg, false); break;
      case 'hbar': out = bar(cfg, true); break;
      case 'stacked': out = stacked(cfg); break;
      case 'line': out = linechart(cfg, false); break;
      case 'area': out = linechart(cfg, true); break;
      case 'radar': out = radar(cfg); break;
      case 'scatter': out = scatter(cfg); break;
      case 'funnel': out = funnel(cfg); break;
      case 'gauge': out = gauge(cfg); break;
      case 'heatmap': out = heatmap(cfg); break;
      case 'timeline': out = timeline(cfg); break;
      default: out = '';
    }
    if (!out) return;
    var cap = cfg.title ? '<figcaption>' + cfg.title + '</figcaption>' : '';
    node.innerHTML = out + cap;
    node.classList.add('is-ready');
  }
  function mount() {
    var ns = document.querySelectorAll('[data-chart]');
    for (var i = 0; i < ns.length; i++) render(ns[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
