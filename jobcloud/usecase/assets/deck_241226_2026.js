(function () {
  'use strict';
  var D = window.DECK; if (!D) return;
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var fmt = function (v, dec) { // English number format as in the v7 deck: 1,234.5
    if (v == null || isNaN(v)) return '';
    var neg = v < 0; v = Math.abs(v);
    var s = dec == null ? String(Math.round(v * 100) / 100) : v.toFixed(dec);
    var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (neg ? '\u2212' : '') + p.join('.');
  };
  var el = function (html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  var C = { or: '#1b6f6a', ord: '#145652', orl: '#e3f0ee', tx: '#1d2126', tx2: '#4a5159', gr: '#5b6168', gr2: '#8a9099', ln: '#c9ccd1', ln2: '#e3e5e8', card: '#f1f2f3', dk: '#3b4048', blue: '#5b6168', green: '#3c7d5a', red: '#b4423a', wh: '#ffffff', ort: '#cfe6e3' };
  var PAL = [C.or, C.dk, C.blue, C.gr2, C.green, C.red, '#8a6d3b', '#6b4e9b'];

  /* ---------- helpers for svg ---------- */
  function S(tag, attrs, inner) {
    var s = '<' + tag; for (var k in attrs) if (attrs[k] != null) s += ' ' + k + '="' + esc(attrs[k]) + '"';
    return inner == null ? s + '/>' : s + '>' + inner + '</' + tag + '>';
  }
  function text(x, y, t, cls, anchor, extra) { return S('text', Object.assign({ x: x, y: y, 'class': 'lbl ' + (cls || ''), 'text-anchor': anchor || 'start', 'dominant-baseline': 'middle' }, extra || {}), esc(t)); }
  function tip(obj, t) { if (!t) return ''; return ' data-tip="' + esc(t) + '"'; }
  function nice(max) { var p = Math.pow(10, Math.floor(Math.log10(max || 1))); var m = max / p; var step = m <= 1 ? .2 : m <= 2 ? .5 : m <= 5 ? 1 : 2; return { step: step * p, top: Math.ceil(max / (step * p)) * step * p }; }

  /* ---------- renderers ---------- */
  var R = {};

  // horizontal bars: items [{label, v, v2?, tip?, cls?}], opt {unit, ref, max, colors, twoSeries:[n1,n2]}
  R.hbars = function (f, W, H) {
    var items = f.items, n = items.length, pad = { l: f.labelW || 300, r: 90, t: f.series ? 34 : 10, b: 10 };
    var two = !!f.series; var rowH = (H - pad.t - pad.b) / n; var bh = Math.min(two ? 22 : 34, rowH * (two ? .36 : .62));
    var max = f.max || Math.max.apply(null, items.map(function (i) { return Math.max(i.v || 0, i.v2 || 0); })) * 1.08;
    var x0 = pad.l, xw = W - pad.l - pad.r; var out = '';
    var sc = f.log ? function (v) { return v > 0 ? Math.log10(v) / Math.log10(max) : 0; } : function (v) { return (v || 0) / max; };
    if (two) { out += S('rect', { x: x0, y: 4, width: 18, height: 12, fill: C.or }) + text(x0 + 26, 10, f.series[0], 's') + S('rect', { x: x0 + 220, y: 4, width: 18, height: 12, fill: C.dk }) + text(x0 + 246, 10, f.series[1], 's'); }
    items.forEach(function (it, i) {
      var y = pad.t + i * rowH + rowH / 2; var w = xw * sc(it.v);
      out += text(x0 - 14, y, it.label, it.b ? 'b' : '', 'end');
      var col = it.color || (it.cls === 'acc' ? C.or : it.cls === 'muted' ? C.gr2 : it.cls === 'dark' ? C.dk : it.cls === 'blue' ? C.blue : it.cls === 'green' ? C.green : it.cls === 'red' ? C.red : (two ? C.or : C.or));
      if (two) {
        out += '<rect x="' + x0 + '" y="' + (y - bh - 2) + '" width="' + w + '" height="' + bh + '" fill="' + C.or + '"' + tip(it, it.tip) + '/>' + text(x0 + w + 8, y - bh / 2 - 2, (it.vl != null ? it.vl : fmt(it.v)) + (f.unit || ''), 's');
        var w2 = xw * sc(it.v2);
        out += '<rect x="' + x0 + '" y="' + (y + 2) + '" width="' + w2 + '" height="' + bh + '" fill="' + C.dk + '"' + tip(it, it.tip) + '/>' + text(x0 + w2 + 8, y + bh / 2 + 2, (it.vl2 != null ? it.vl2 : fmt(it.v2)) + (f.unit || ''), 's');
      } else {
        out += '<rect x="' + x0 + '" y="' + (y - bh / 2) + '" width="' + w + '" height="' + bh + '" fill="' + col + '"' + tip(it, it.tip) + '/>';
        out += text(x0 + w + 10, y, (it.vl != null ? it.vl : fmt(it.v)) + (f.unit || ''), 'b');
        if (it.note) { var nx = x0 + w + 10 + String(it.vl != null ? it.vl : fmt(it.v)).length * 9 + 40; if (nx + String(it.note).length * 7.4 > W) out += text(x0, y + bh / 2 + 12, it.note, 's'); else out += text(nx, y, it.note, 's'); }
      }
    });
    if (f.ref != null) { var rx = x0 + xw * f.ref / max; out += S('line', { x1: rx, x2: rx, y1: pad.t - 4, y2: H - pad.b, stroke: C.or, 'stroke-width': 2, 'stroke-dasharray': '6 5' }) + text(rx + 6, pad.t + 2, f.refLabel || '', 's b'); }
    if (f.ref2 != null) { var rx2 = x0 + xw * f.ref2 / max; out += S('line', { x1: rx2, x2: rx2, y1: pad.t - 4, y2: H - pad.b, stroke: C.gr2, 'stroke-width': 2, 'stroke-dasharray': '3 5' }) + text(rx2 + 6, pad.t + 18, f.ref2Label || '', 's'); }
    return out;
  };

  // vertical bars with optional line series: f.cats, f.series [{name, vals, type:'bar'|'line', color, axis:'r'}], f.unit
  R.bars = function (f, W, H) {
    var pad = { l: 70, r: f.right ? 70 : 24, t: 36, b: 40 }, cats = f.cats, n = cats.length;
    var bars = f.series.filter(function (s) { return s.type !== 'line' && s.axis !== 'r'; }), lines = f.series.filter(function (s) { return s.type === 'line' || s.axis === 'r'; });
    var all = []; bars.forEach(function (s) { all = all.concat(s.vals.filter(function (v) { return v != null; })); });
    var top = Math.max.apply(null, all), bot = Math.min.apply(null, all);
    var mx = f.max != null ? f.max : (top > 0 ? nice(top).top : nice(-bot).step), mn = f.min != null ? f.min : (bot < 0 ? -nice(-bot).top : 0);
    var xw = W - pad.l - pad.r, yh = H - pad.t - pad.b, gw = xw / n;
    var sy = function (v) { return pad.t + yh * (mx - v) / (mx - mn); }, y0 = sy(0);
    var out = '', st = nice(mx - mn).step;
    for (var g = Math.ceil(mn / st) * st; g <= mx + 1e-9; g += st) { out += S('line', { x1: pad.l, x2: W - pad.r, y1: sy(g), y2: sy(g), 'class': 'gridl' }) + text(pad.l - 8, sy(g), fmt(g), 's', 'end'); }
    out += S('line', { x1: pad.l, x2: W - pad.r, y1: y0, y2: y0, 'class': 'ax' });
    var bw = Math.min(90, gw * .72 / Math.max(1, bars.length));
    cats.forEach(function (c, i) {
      var cx = pad.l + gw * i + gw / 2; out += text(cx, H - pad.b + 18, c, 's', 'middle');
      bars.forEach(function (s, j) {
        var v = s.vals[i]; if (v == null) return; var x = cx - bw * bars.length / 2 + j * bw; var col = (s.colors && s.colors[i]) || s.color || PAL[j];
        var t = s.name + (s.name ? ': ' : '') + c + ' ' + fmt(v) + (s.unit || f.unit || '');
        out += '<rect x="' + x + '" y="' + Math.min(sy(v), y0) + '" width="' + (bw - 4) + '" height="' + Math.abs(sy(v) - y0) + '" fill="' + col + '" data-tip="' + esc(t) + '"/>';
        if (f.labels !== false) out += text(x + (bw - 4) / 2, v < 0 ? sy(v) + 14 : sy(v) - 10, fmt(v, s.dec != null ? s.dec : f.dec) + (s.unit || f.unit || ''), 's b', 'middle');
      });
    });
    lines.forEach(function (s, j) {
      var lmax = s.max || nice(Math.max.apply(null, s.vals.filter(function (v) { return v != null; }))).top, lmin = s.min != null ? s.min : 0;
      var ly = function (v) { return pad.t + yh * (lmax - v) / (lmax - lmin); };
      var pts = s.vals.map(function (v, i) { return v == null ? null : [pad.l + gw * i + gw / 2, ly(v)]; }).filter(Boolean);
      var col = s.color || C.dk;
      out += S('polyline', { points: pts.map(function (p) { return p.join(','); }).join(' '), fill: 'none', stroke: col, 'stroke-width': 3.5 });
      pts.forEach(function (p, i) { var v = s.vals.filter(function (x) { return x != null; })[i]; out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + col + '" data-tip="' + esc(s.name + ' ' + fmt(v) + (s.unit || '')) + '"/>' + (s.labels === false ? '' : text(p[0], p[1] - 16, fmt(v, s.dec) + (s.unit || ''), 's b halo', 'middle')); });
      if (s.axis === 'r') { for (var g2 = lmin; g2 <= lmax + 1e-9; g2 += nice(lmax - lmin).step) out += text(W - pad.r + 8, ly(g2), fmt(g2) + (s.unit || ''), 's'); }
    });
    if (f.legend !== false && f.series.length > 1) { var lx = pad.l; f.series.forEach(function (s, j) { var col = s.color || (s.type === 'line' || s.axis === 'r' ? C.dk : PAL[j]); out += S('rect', { x: lx, y: 6, width: 16, height: 12, fill: col }) + text(lx + 22, 12, s.name, 's'); lx += 30 + s.name.length * 8.5; }); }
    return out;
  };

  // lines: f.cats, f.series [{name, vals, color, band:[lo,hi] optional}], f.unit, f.min, f.max
  R.lines = function (f, W, H) {
    var pad = { l: 70, r: 120, t: 36, b: 40 }, cats = f.cats, n = cats.length;
    var all = []; f.series.forEach(function (s) { all = all.concat(s.vals.filter(function (v) { return v != null; })); if (s.band) s.band.forEach(function (b) { all = all.concat(b.filter(function (v) { return v != null; })); }); });
    var mx = f.max != null ? f.max : nice(Math.max.apply(null, all)).top, mn = f.min != null ? f.min : Math.min(0, Math.min.apply(null, all));
    var xw = W - pad.l - pad.r, yh = H - pad.t - pad.b, gw = xw / Math.max(1, n - 1);
    var sx = function (i) { return pad.l + gw * i; }, sy = function (v) { return pad.t + yh * (mx - v) / (mx - mn); };
    var out = '', st = nice(mx - mn).step, ends = [];
    for (var g = Math.ceil(mn / st) * st; g <= mx + 1e-9; g += st) out += S('line', { x1: pad.l, x2: W - pad.r, y1: sy(g), y2: sy(g), 'class': 'gridl' }) + text(pad.l - 8, sy(g), fmt(g), 's', 'end');
    cats.forEach(function (c, i) { out += text(sx(i), H - pad.b + 18, c, 's', 'middle'); });
    f.series.forEach(function (s, j) {
      var col = s.color || PAL[j];
      if (s.band) { var lo = s.band[0], hi = s.band[1]; var p1 = [], p2 = []; lo.forEach(function (v, i) { if (v != null) p1.push(sx(i) + ',' + sy(v)); }); hi.forEach(function (v, i) { if (v != null) p2.unshift(sx(i) + ',' + sy(v)); }); out += S('polygon', { points: p1.concat(p2).join(' '), fill: col, opacity: .14 }); }
      var pts = []; s.vals.forEach(function (v, i) { if (v != null) pts.push([sx(i), sy(v), v, i]); });
      out += S('polyline', { points: pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' '), fill: 'none', stroke: col, 'stroke-width': s.dash ? 2.5 : 3.5, 'stroke-dasharray': s.dash ? '7 6' : null });
      pts.forEach(function (p) { out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.5" fill="' + col + '" data-tip="' + esc(s.name + ', ' + cats[p[3]] + ': ' + fmt(p[2]) + (s.unit || f.unit || '')) + '"/>'; if (s.labels) out += text(p[0], p[1] - 14, fmt(p[2]) + (s.unit || ''), 's b', 'middle'); });
      if (pts.length) { var last = pts[pts.length - 1]; ends.push({ x: last[0] + 12, y: last[1], t: s.name }); }
    });
    ends.sort(function (a, b) { return a.y - b.y; }); for (var k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 17) ends[k].y = ends[k - 1].y + 17;
    ends.forEach(function (e) { out += text(e.x, e.y, e.t, 's b'); });
    return out;
  };

  // waterfall: f.steps [{label, v, total?:true, color?}], f.unit
  R.waterfall = function (f, W, H) {
    var pad = { l: 60, r: 20, t: 30, b: 56 }, n = f.steps.length, gw = (W - pad.l - pad.r) / n, bw = Math.min(110, gw * .68);
    var run = 0, vals = [], lo = 0, hi = 0; f.steps.forEach(function (s) { if (s.total) { run = s.v; vals.push([s.v, 0, s.v]); } else { var a = run, b = run + s.v; vals.push([Math.min(a, b), Math.max(a, b), s.v]); run = b; } lo = Math.min(lo, vals[vals.length - 1][0]); hi = Math.max(hi, vals[vals.length - 1][1]); });
    var mx = nice(hi).top, mn = Math.min(0, lo), yh = H - pad.t - pad.b, sy = function (v) { return pad.t + yh * (mx - v) / (mx - mn); };
    var out = S('line', { x1: pad.l, x2: W - pad.r, y1: sy(0), y2: sy(0), 'class': 'ax' }), prevX = null, prevY = null;
    f.steps.forEach(function (s, i) {
      var x = pad.l + gw * i + (gw - bw) / 2, v = vals[i]; var y1 = sy(s.total ? Math.max(0, s.v) : v[1]), y2 = sy(s.total ? Math.min(0, s.v) : v[0]);
      var col = s.color || (s.total ? C.dk : s.v < 0 ? C.or : C.green);
      out += '<rect x="' + x + '" y="' + y1 + '" width="' + bw + '" height="' + Math.max(2, y2 - y1) + '" fill="' + col + '" data-tip="' + esc(s.label + ': ' + fmt(s.v) + (f.unit || '') + (s.tip ? '. ' + s.tip : '')) + '"/>';
      out += text(x + bw / 2, y1 - 12, (s.v > 0 && !s.total ? '+' : '') + fmt(s.v, f.dec) + (f.unit || ''), 's b', 'middle');
      var lab = s.label.split('|'); lab.forEach(function (l, k) { out += text(x + bw / 2, H - pad.b + 16 + k * 17, l, 's', 'middle'); });
      if (prevX != null) out += S('line', { x1: prevX, x2: x, y1: prevY, y2: prevY, stroke: C.gr2, 'stroke-width': 1, 'stroke-dasharray': '3 3' });
      prevX = x + bw; prevY = s.total ? sy(s.v) : sy(s.v < 0 ? v[0] : v[1]);
    });
    return out;
  };

  // stacked horizontal bars: f.rows [{label, parts:[{name,v,color?}], total?}], f.unit
  R.stack = function (f, W, H) {
    var names = [], seen = {}; f.rows.forEach(function (r) { r.parts.forEach(function (p, j) { if (!seen[p.name]) { seen[p.name] = p.color || PAL[j % PAL.length]; names.push(p.name); } }); });
    var lines = [[]], lx = 0; names.forEach(function (k) { var w = 30 + k.length * 7.5; if (lx + w > W && lines[lines.length - 1].length) { lines.push([]); lx = 0; } lines[lines.length - 1].push(k); lx += w; });
    var pad = { l: f.labelW || 180, r: 70, t: 14 + lines.length * 20, b: 10 }, n = f.rows.length, rowH = (H - pad.t - pad.b) / n, bh = Math.min(64, rowH * .6);
    var max = f.max || Math.max.apply(null, f.rows.map(function (r) { return r.parts.reduce(function (a, p) { return a + p.v; }, 0); }));
    var xw = W - pad.l - pad.r, out = '';
    f.rows.forEach(function (r, i) {
      var y = pad.t + i * rowH + rowH / 2, x = pad.l; out += text(pad.l - 14, y, r.label, 'b', 'end');
      r.parts.forEach(function (p, j) { var w = xw * p.v / max; var col = seen[p.name]; out += '<rect x="' + x + '" y="' + (y - bh / 2) + '" width="' + w + '" height="' + bh + '" fill="' + col + '" stroke="#fff" data-tip="' + esc(p.name + ': ' + fmt(p.v) + (f.unit || '') + (p.tip ? '. ' + p.tip : '')) + '"/>'; if (w > 46) out += text(x + w / 2, y, fmt(p.v, f.dec), 's w', 'middle'); x += w; });
      out += text(x + 10, y, fmt(r.parts.reduce(function (a, p) { return a + p.v; }, 0), f.dec) + (f.unit || ''), 'b');
    });
    lines.forEach(function (line, li) { var lx2 = pad.l; line.forEach(function (k) { out += S('rect', { x: lx2, y: 8 + li * 20, width: 14, height: 12, fill: seen[k] }) + text(lx2 + 20, 14 + li * 20, k, 's'); lx2 += 30 + k.length * 7.5; }); });
    return out;
  };

  // radar: f.axes [...], f.series [{name, vals, color}], f.max (5)
  R.radar = function (f, W, H) {
    var cx = W / 2, cy = H / 2 + 6, r = Math.min(W, H) / 2 - 70, m = f.max || 5, n = f.axes.length, out = '';
    var pt = function (i, v) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * r * v / m, cy + Math.sin(a) * r * v / m]; };
    for (var g = 1; g <= m; g++) { out += S('polygon', { points: f.axes.map(function (_, i) { return pt(i, g).join(','); }).join(' '), fill: 'none', 'class': 'gridl' }); out += text(cx + 6, cy - r * g / m, String(g), 's'); }
    f.axes.forEach(function (a, i) { var p = pt(i, m), q = pt(i, m * 1.18); out += S('line', { x1: cx, y1: cy, x2: p[0], y2: p[1], 'class': 'ax' }) + text(q[0], q[1], a, 'b', Math.abs(q[0] - cx) < 10 ? 'middle' : q[0] < cx ? 'end' : 'start'); });
    f.series.forEach(function (s, j) { var col = s.color || PAL[j]; out += S('polygon', { points: s.vals.map(function (v, i) { return pt(i, v).join(','); }).join(' '), fill: col, opacity: .18 }) + S('polygon', { points: s.vals.map(function (v, i) { return pt(i, v).join(','); }).join(' '), fill: 'none', stroke: col, 'stroke-width': 3 }); s.vals.forEach(function (v, i) { var p = pt(i, v); out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="' + col + '" data-tip="' + esc(s.name + ', ' + f.axes[i] + ': ' + v + ' of ' + m) + '"' + (s.details && s.details[i] ? ' data-detail="' + esc(s.name + ', ' + f.axes[i] + ' ' + v + ': ' + s.details[i]) + '" style="cursor:pointer"' : '') + '/>'; }); out += S('rect', { x: 10, y: 10 + j * 24, width: 16, height: 12, fill: col }) + text(32, 16 + j * 24, s.name, 's b'); });
    return out;
  };

  // timeline: f.events [{t:label on axis, label, detail, acc?}], horizontal with alternating labels
  R.timeline = function (f, W, H) {
    var n = f.events.length, pad = { l: 40, r: 40 }, y = H / 2, out = S('line', { x1: pad.l, x2: W - pad.r, y1: y, y2: y, stroke: C.ln, 'stroke-width': 3 });
    var gw = (W - pad.l - pad.r) / Math.max(1, n - 1);
    f.events.forEach(function (e, i) { var x = pad.l + gw * i, up = i % 2 === 0, col = e.acc ? C.or : C.dk; out += '<circle cx="' + x + '" cy="' + y + '" r="9" fill="' + col + '" data-detail="' + esc(e.detail || '') + '" data-tip="' + esc(e.label) + '" style="cursor:pointer"/>'; out += text(x, y + (up ? -30 : 30), e.t, 'b', 'middle'); var ls = String(e.label).split('|'); ls.forEach(function (l, k) { out += text(x, y + (up ? -56 - (ls.length - 1 - k) * 17 : 56 + k * 17), l, 's', 'middle'); }); });
    return out;
  };

  // tornado: f.items [{label, v}] symmetric around 0
  R.tornado = function (f, W, H) {
    var pad = { l: 300, r: 60, t: 20, b: 20 }, n = f.items.length, rowH = (H - pad.t - pad.b) / n, bh = Math.min(34, rowH * .62), max = Math.max.apply(null, f.items.map(function (i) { return Math.abs(i.v); })) * 1.1, cx = pad.l + (W - pad.l - pad.r) / 2, hw = (W - pad.l - pad.r) / 2, out = S('line', { x1: cx, x2: cx, y1: pad.t, y2: H - pad.b, 'class': 'ax' });
    f.items.forEach(function (it, i) { var y = pad.t + i * rowH + rowH / 2, w = hw * Math.abs(it.v) / max, x = it.v < 0 ? cx - w : cx; out += text(pad.l - 14, y, it.label, '', 'end') + '<rect x="' + x + '" y="' + (y - bh / 2) + '" width="' + w + '" height="' + bh + '" fill="' + (it.v < 0 ? C.or : C.green) + '" data-tip="' + esc(it.tip || it.label) + '"/>' + text(it.v < 0 ? x - 8 : x + w + 8, y, (it.v > 0 ? '+' : '') + fmt(it.v) + (f.unit || ''), 'b', it.v < 0 ? 'end' : 'start'); });
    return out;
  };

  // funnel: f.stages [{label, v, vl?, note?, measured?}]
  R.funnel = function (f, W, H) {
    var n = f.stages.length, pad = { t: 10, b: 10 }, rowH = (H - pad.t - pad.b) / n, out = '';
    f.stages.forEach(function (s, i) { var w = W * (0.98 - i * (0.6 / Math.max(1, n - 1))), x = (W - w) / 2, y = pad.t + i * rowH + 4, h = rowH - 8; var col = s.measured === false ? C.ln2 : (s.acc ? C.or : C.dk); out += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + col + '" data-tip="' + esc(s.note || s.label) + '"' + (s.note ? ' data-detail="' + esc(s.label + ': ' + s.note) + '" style="cursor:pointer"' : '') + '/>' + text(W / 2, y + h / 2 - (s.vl ? 9 : 0), s.label, s.measured === false ? 'b' : 'b w', 'middle') + (s.vl ? text(W / 2, y + h / 2 + 11, s.vl, s.measured === false ? 's' : 's w', 'middle') : ''); });
    return out;
  };

  // nested: concentric rectangles f.layers [{label, v, vl}], outer first
  R.nested = function (f, W, H) {
    var out = '', n = f.layers.length; f.layers.forEach(function (l, i) { var x = 10 + i * (W - 20) * .4 / n, yt = 10 + i * 56, yb = 10 + i * 14, w = W - 20 - 2 * (x - 10), h = H - 20 - (yt - 10) - (yb - 10); out += '<rect x="' + x + '" y="' + yt + '" width="' + w + '" height="' + h + '" fill="' + (l.acc ? C.or : i % 2 ? C.card : '#e6e8eb') + '" stroke="#fff" stroke-width="2" data-tip="' + esc(l.label + ': ' + (l.vl || fmt(l.v)) + (l.tip ? '. ' + l.tip : '')) + '"/>'; out += text(x + 14, yt + 20, l.label, 'b' + (l.acc ? ' w' : '')) + text(x + 14, yt + 40, l.vl || fmt(l.v), 's' + (l.acc ? ' w' : '')); });
    return out;
  };

  // orthogonal edge router: a,b boxes {x,y,w,h} in px; dir 'h'|'v'|undefined
  function route(a, b, dir, W, H) {
    var hsep = b.x >= a.x + a.w || b.x + b.w <= a.x, vsep = b.y >= a.y + a.h || b.y + b.h <= a.y;
    var gx = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w)), gy = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h));
    if (!dir) dir = hsep && vsep ? (gy > gx * 1.6 ? 'v' : 'h') : hsep ? 'h' : vsep ? 'v' : 's';
    var ax = a.x + a.w / 2, ay = a.y + a.h / 2, bx = b.x + b.w / 2, by = b.y + b.h / 2, pts;
    if (dir === 'h') { var right = bx > ax, sx = right ? a.x + a.w : a.x, ex = right ? b.x : b.x + b.w, mx = (sx + ex) / 2; pts = [[sx, ay], [mx, ay], [mx, by], [ex, by]]; }
    else if (dir === 'v') { var down = by > ay, sy = down ? a.y + a.h : a.y, ey = down ? b.y : b.y + b.h, my = (sy + ey) / 2; pts = [[ax, sy], [ax, my], [bx, my], [bx, ey]]; }
    else { pts = [[ax, ay], [bx, by]]; }
    var mid = pts.length === 4 ? [(pts[1][0] + pts[2][0]) / 2, (pts[1][1] + pts[2][1]) / 2] : [(ax + bx) / 2, (ay + by) / 2];
    return { pts: pts, mid: mid };
  }
  // process: f.nodes [{id, x, y, w, h, label, sub, detail, cls}], f.edges [[a,b,label?]] (coordinates in 0..1 of W,H)
  R.process = function (f, W, H) {
    var pos = {}; var html = '<div class="proc"><svg viewBox="0 0 ' + W + ' ' + H + '">';
    f.nodes.forEach(function (n) { pos[n.id] = { x: n.x * W, y: n.y * H, w: (n.w || .18) * W, h: (n.h || .14) * H }; });
    html += '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + C.gr + '"/></marker></defs>';
    (f.edges || []).forEach(function (e) { var a = pos[e[0]], b = pos[e[1]]; if (!a || !b) return; var r = route(a, b, e[3], W, H); html += S('polyline', { points: r.pts.map(function (p) { return p.join(','); }).join(' '), fill: 'none', stroke: C.gr, 'stroke-width': 2, 'marker-end': 'url(#ah)' }); if (e[2]) html += text(r.mid[0], r.mid[1] - 9, e[2], 's halo', 'middle'); });
    html += '</svg>';
    f.nodes.forEach(function (n) { var p = pos[n.id]; html += '<div class="nd ' + (n.cls || '') + '" style="left:' + (p.x / W * 100) + '%;top:' + (p.y / H * 100) + '%;width:' + (p.w / W * 100) + '%;min-height:' + (p.h / H * 100) + '%" data-detail="' + esc(n.detail || '') + '"><b>' + esc(n.label) + '</b>' + (n.sub ? esc(n.sub) : '') + '</div>'; });
    return { html: html + '</div>' };
  };

  // matrix / heatmap: f.cols [...], f.rows [{label, cells:[{v, t, cls, detail}]}]; cls: hi|mid|lo|na|acc
  R.matrix = function (f, W, H) {
    var cls = { hi: C.or, mid: C.ort, lo: C.ln2, na: '#fff', acc: C.dk, green: C.green, red: C.red, blue: C.blue, grey: C.gr2 };
    var fs = f.rows.length <= 8 ? 20 : f.rows.length <= 11 ? 18 : f.rows.length <= 14 ? 16 : 14; var html = '<table class="tbl" style="table-layout:fixed;font-size:' + fs + 'px"><thead><tr><th style="width:' + (f.labelW || 220) + 'px"></th>' + f.cols.map(function (c) { return '<th style="text-align:center">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
    f.rows.forEach(function (r) { html += '<tr><td style="font-weight:600">' + esc(r.label) + '</td>' + r.cells.map(function (c) { var bg = cls[c.cls] || '#fff'; var dark = c.cls === 'hi' || c.cls === 'acc' || c.cls === 'green' || c.cls === 'red' || c.cls === 'blue'; var plain = !c.cls; var txt = c.t != null ? String(c.t) : ''; return '<td style="text-align:' + (plain && txt.length > 16 ? 'left' : 'center') + ';background:' + bg + ';color:' + (dark ? '#fff' : plain ? C.tx2 : C.tx) + ';font-weight:' + (plain ? 400 : 600) + ';cursor:' + (c.detail ? 'pointer' : 'default') + '" data-tip="' + esc(c.tip || '') + '" data-detail="' + esc(c.detail || '') + '">' + esc(c.t != null ? c.t : (c.v != null ? fmt(c.v) : '')) + '</td>'; }).join('') + '</tr>'; });
    return { html: html + '</tbody></table>' };
  };

  // cards: f.cols (n), f.items [{n, nsm?, l, t, d, cls}]
  R.cards = function (f) {
    var html = '<div class="cards' + ((f.cols || 3) <= 2 && f.items.length >= 5 || f.items.length > 8 ? ' compact' : '') + '" style="grid-template-columns:repeat(' + (f.cols || 3) + ',minmax(0,1fr))">';
    f.items.forEach(function (c) { var tag = c.href ? 'a' : 'div'; html += '<' + tag + (c.href ? ' href="' + esc(c.href) + '"' : '') + ' class="c ' + (c.cls || '') + (c.d || c.href ? ' click' : '') + (f.open && c.d ? ' open' : '') + '" data-tip="' + esc(c.tip || '') + '">' + (c.n != null ? '<div class="n' + (c.nsm ? ' sm' : '') + '">' + esc(c.n) + '</div>' : '') + (c.l ? '<div class="l">' + esc(c.l) + '</div>' : '') + (c.t ? '<div class="t">' + esc(c.t) + '</div>' : '') + (c.d ? '<div class="d">' + esc(c.d) + '</div>' : '') + (c.href ? '<div class="go">To the chapter \u203a</div>' : '') + '</' + tag + '>'; });
    return { html: html + '</div>', after: function (root) { root.querySelectorAll('.cards .c.click').forEach(function (c) { c.onclick = function () { c.classList.toggle('open'); }; }); } };
  };

  // bilanz: f.plus [...], f.minus [...], each string or {t, d}
  R.bilanz = function (f) {
    var li = function (x) { var t = typeof x === 'string' ? x : x.t, d = typeof x === 'string' ? '' : x.d; return '<li' + (d ? ' class="click" data-detail="' + esc(d) + '" style="cursor:pointer"' : '') + '>' + esc(t) + '</li>'; };
    return { html: '<div class="bil"><div class="col plus"><h3>' + esc(f.plusH || 'What the reports name as a strength') + '</h3><ul>' + f.plus.map(li).join('') + '</ul></div><div class="col minus"><h3>' + esc(f.minusH || 'What the reports name as a weakness') + '</h3><ul>' + f.minus.map(li).join('') + '</ul></div></div>' };
  };

  // table: f.cols [{k, label, num?}], f.rows [{...}], f.hl (fn or key), sortable
  R.table = function (f, W) {
    var fs = (f.rows.length <= 8 ? 19 : f.rows.length <= 12 ? 17 : f.rows.length <= 14 ? 15.5 : 14) + (W > 1200 && f.rows.length <= 12 ? 2 : 0); var html = '<table class="tbl' + (W > 1200 && f.rows.length <= 12 ? ' big' : f.rows.length > 14 ? ' tight' : '') + '" style="font-size:' + fs + 'px"><thead><tr>' + f.cols.map(function (c, i) { return '<th class="' + (c.num ? 'num' : '') + '" data-sort="' + i + '">' + esc(c.label) + '</th>'; }).join('') + '</tr></thead><tbody>';
    f.rows.forEach(function (r) { html += '<tr' + (r._hl ? ' class="hl"' : '') + (r._tip ? ' data-tip="' + esc(r._tip) + '"' : '') + (r._detail ? ' data-detail="' + esc(r._detail) + '" style="cursor:pointer"' : '') + '>' + f.cols.map(function (c) { var v = r[c.k]; return '<td class="' + (c.num ? 'num' : '') + '" data-v="' + esc(typeof v === 'number' ? v : (v || '')) + '">' + (typeof v === 'number' ? fmt(v, c.dec) : esc(v == null ? '' : v)) + '</td>'; }).join('') + '</tr>'; });
    return { html: html + '</tbody></table>', after: function (root) { root.querySelectorAll('th[data-sort]').forEach(function (th) { th.onclick = function () { var i = +th.getAttribute('data-sort'), tb = root.querySelector('tbody'), rows = Array.prototype.slice.call(tb.children), num = f.cols[i].num, asc = th.getAttribute('data-asc') !== '1'; rows.sort(function (a, b) { var va = a.children[i].getAttribute('data-v'), vb = b.children[i].getAttribute('data-v'); if (num) return (asc ? 1 : -1) * ((+va || 0) - (+vb || 0)); return (asc ? 1 : -1) * va.localeCompare(vb, 'en'); }); rows.forEach(function (r) { tb.appendChild(r); }); th.setAttribute('data-asc', asc ? '1' : '0'); }; }); } };
  };

  // klick list: f.items [{t, d, mark?}]
  R.klick = function (f) {
    return { html: '<div class="kl' + (f.open ? ' allopen' : '') + '">' + f.items.map(function (it) { return '<div class="it' + (it.d ? '' : ' nod') + (f.open && it.d ? ' open' : '') + '"><div class="h"><span>' + esc(it.t) + '</span><span class="m">' + (it.mark ? '<i>' + esc(it.mark) + '</i>' : '') + (it.d ? '<em>' + (f.open ? '\u2212' : '+') + '</em>' : '') + '</span></div><div class="d">' + esc(it.d || '') + '</div></div>'; }).join('') + '</div>', after: function (root) { root.querySelectorAll('.kl .it').forEach(function (it) { it.onclick = function () { if (!it.querySelector('em')) return; it.classList.toggle('open'); it.querySelector('em').textContent = it.classList.contains('open') ? '\u2212' : '+'; }; }); } };
  };

  // tabs: f.tabs [{label, title, rows:[[k,v],...], text}]
  R.tabs = function (f) {
    var html = '<div class="tabs"><div class="tb">' + f.tabs.map(function (t, i) { return '<button' + (i === 0 ? ' class="on"' : '') + ' data-i="' + i + '">' + esc(t.label) + '</button>'; }).join('') + '</div><div class="pane"></div></div>';
    return { html: html, after: function (root) { var pane = root.querySelector('.pane'), btns = root.querySelectorAll('.tb button'); var show = function (i) { var t = f.tabs[i]; pane.innerHTML = '<h4>' + esc(t.title || t.label) + '</h4>' + (t.rows ? '<dl>' + t.rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>' : '') + (t.text ? '<p style="margin:10px 0 0">' + esc(t.text) + '</p>' : ''); btns.forEach(function (b, j) { b.classList.toggle('on', j === i); }); }; btns.forEach(function (b) { b.onclick = function () { show(+b.getAttribute('data-i')); }; }); show(0); } };
  };

  // blocks: proportional squares f.items [{label, v, sub, cls}] packed in rows (treemap-like, simple)
  R.blocks = function (f, W, H) {
    var rows = f.rows || 2, tot = f.items.reduce(function (a, i) { return a + i.v; }, 0), cap = tot / rows, grid = [[]], acc = 0;
    f.items.forEach(function (it) { if (acc + it.v > cap * 1.02 && grid[grid.length - 1].length && grid.length < rows) { grid.push([]); acc = 0; } grid[grid.length - 1].push(it); acc += it.v; });
    var rowH = H / grid.length, out = '';
    grid.forEach(function (row, r) { var sum = row.reduce(function (a, i) { return a + i.v; }, 0), x = 0, y = r * rowH; row.forEach(function (it) { var w = W * it.v / sum; var col = it.cls === 'acc' ? C.or : it.cls === 'dark' ? C.dk : it.cls === 'lo' ? C.ln2 : C.card; out += '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="' + (w - 4) + '" height="' + (rowH - 4) + '" fill="' + col + '" data-tip="' + esc(it.tip || (it.label + ': ' + fmt(it.v))) + '" data-detail="' + esc(it.detail || '') + '" style="cursor:pointer"/>'; var dark = it.cls === 'acc' || it.cls === 'dark'; if (w > 150) { out += text(x + 12, y + 26, it.label, 'b' + (dark ? ' w' : '')) + text(x + 12, y + 48, fmt(it.v) + (it.sub ? ' ' + it.sub : ''), 's' + (dark ? ' w' : '')); } else if (w > 40) { out += text(x + w / 2, y + rowH / 2, fmt(it.v), 'b' + (dark ? ' w' : ''), 'middle'); } x += w; }); });
    return out;
  };

  // ladder: price steps f.steps [{label, v, days, perDay, opts}], two variants switched externally
  R.ladder = function (f, W, H) {
    var n = f.steps.length, pad = { l: 40, r: 40, t: 40, b: 70 }, gw = (W - pad.l - pad.r) / n, max = Math.max.apply(null, f.steps.map(function (s) { return s.v; })) * 1.15, yh = H - pad.t - pad.b, out = '';
    f.steps.forEach(function (s, i) { var x = pad.l + gw * i + gw * .12, w = gw * .76, h = yh * s.v / max, y = pad.t + yh - h; var col = s.cls === 'acc' ? C.or : s.cls === 'lo' ? C.gr2 : C.dk; out += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + Math.max(h, 3) + '" fill="' + col + '" data-tip="' + esc(s.tip || '') + '"/>' + text(x + w / 2, y - 14, 'CHF ' + fmt(s.v), 'b', 'middle') + text(x + w / 2, H - pad.b + 18, s.label, 'b', 'middle') + text(x + w / 2, H - pad.b + 38, (s.days != null ? s.days + ' days' : '') + (s.perDay != null ? ' · ' + fmt(s.perDay, 2) + '/day' : ''), 's', 'middle'); if (s.opts) out += text(x + w / 2, H - pad.b + 56, s.opts, 's', 'middle'); });
    return out;
  };

  // boxes: svg org diagram f.nodes [{id,x,y,w,h,label,sub,cls,detail,tip}], f.edges [[a,b,label?]] fractions of W,H
  R.boxes = function (f, W, H) {
    var pos = {}, out = '<defs><marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + C.gr + '"/></marker></defs>';
    f.nodes.forEach(function (n) { pos[n.id] = { x: n.x * W, y: n.y * H, w: (n.w || .18) * W, h: (n.h || .14) * H }; });
    (f.edges || []).forEach(function (e) { var a = pos[e[0]], b = pos[e[1]]; if (!a || !b) return; var r = route(a, b, e[3], W, H); out += S('polyline', { points: r.pts.map(function (p) { return p.join(','); }).join(' '), fill: 'none', stroke: C.gr, 'stroke-width': 2, 'marker-end': 'url(#ah2)' }); if (e[2]) out += text(r.mid[0], r.mid[1] - 9, e[2], 's halo', 'middle'); });
    f.nodes.forEach(function (n) { var p = pos[n.id], fill = n.cls === 'acc' ? C.orl : n.cls === 'dk' ? C.dk : C.card, stroke = n.cls === 'acc' ? C.or : n.cls === 'dk' ? C.dk : C.ln, w = n.cls === 'dk'; out += '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5" rx="4"' + tip(n, n.tip) + (n.detail ? ' data-detail="' + esc(n.detail) + '" style="cursor:pointer"' : '') + '/>'; var ls = String(n.label).split('|'), y0 = p.y + p.h / 2 - (ls.length - 1 + (n.sub ? 1 : 0)) * 10; ls.forEach(function (l, k) { out += text(p.x + p.w / 2, y0 + k * 20, l, 'b' + (w ? ' w' : ''), 'middle', { 'pointer-events': 'none' }); }); if (n.sub) out += text(p.x + p.w / 2, y0 + ls.length * 20, n.sub, 's' + (w ? ' w' : ''), 'middle', { 'pointer-events': 'none' }); });
    return out;
  };
  // combo: f.parts [{h: fraction, spec: {type,...}}] stacked vertically, svg renderers only
  R.combo = function (f, W, H) {
    var y = 0, out = '';
    f.parts.forEach(function (p) { var h = H * p.h, rr = R[p.spec.type]; if (rr) { var res = rr(p.spec, W, h); if (typeof res === 'string') out += '<g transform="translate(0,' + y + ')">' + res + '</g>'; } if (p.title) out += text(0, y - 8, p.title, 's b'); y += h; });
    return out;
  };

  // histogram: bands f.bands [{label, v, cls}], marks f.marks [{label, atIndex}]
  R.histogram = function (f, W, H) { return R.bars({ cats: f.bands.map(function (b) { return b.label; }), series: [{ name: f.name || '', vals: f.bands.map(function (b) { return b.v; }), color: C.dk, colors: f.bands.map(function (b) { return b.cls === 'acc' ? C.or : b.cls === 'muted' ? C.gr2 : C.dk; }) }], legend: false, unit: f.unit }, W, H); };

  // text: simple statement blocks f.items [{h, t}]
  R.text = function (f) { return { html: '<div class="cards" style="grid-template-columns:1fr">' + f.items.map(function (i) { return '<div class="c"><div class="t" style="font-size:19px"><b>' + esc(i.h) + '</b> ' + esc(i.t) + '</div></div>'; }).join('') + '</div>' }; };

  /* ---------- figure mounting with controls ---------- */
  function mountFig(root, fig, W, H) {
    var ctl = root.querySelector('.ctl'), wrap = root.querySelector('.figwrap'), det = root.querySelector('.detail');
    var state = { variant: 0, slider: fig.slider ? fig.slider.value : null };
    function spec() { var f = Object.assign({}, fig); if (fig.variants) f = Object.assign(f, fig.variants[state.variant].spec || {}); if (fig.slider && fig.slider.fn) { try { f = Object.assign(f, fig.slider.fn(state.slider, f)); } catch (e) { } } return f; }
    function draw() {
      var f = spec(), rr = R[f.type]; if (!rr) { wrap.innerHTML = '<div class="html"><p>' + esc(f.type) + '</p></div>'; return; }
      var res = rr(f, W, H);
      if (typeof res === 'string') wrap.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMin meet">' + res + '</svg>';
      else { wrap.innerHTML = '<div class="html">' + res.html + '</div>'; if (res.after) res.after(wrap); }
      bindInteractions(wrap, det);
    }
    if (fig.variants) fig.variants.forEach(function (v, i) { var b = el('<button' + (i === 0 ? ' class="on"' : '') + '>' + esc(v.label) + '</button>'); b.onclick = function () { state.variant = i; ctl.querySelectorAll('button').forEach(function (x, j) { x.classList.toggle('on', j === i); }); draw(); }; ctl.appendChild(b); });
    if (fig.slider) { var s = fig.slider; var lab = el('<label>' + esc(s.label) + ' <input type="range" min="' + s.min + '" max="' + s.max + '" step="' + (s.step || 1) + '" value="' + s.value + '"><span class="val"></span></label>'); var inp = lab.querySelector('input'), val = lab.querySelector('.val'); var upd = function () { state.slider = +inp.value; val.textContent = (s.format ? s.format(state.slider) : fmt(state.slider)) + (s.unit || ''); }; inp.oninput = function () { upd(); draw(); }; upd(); ctl.appendChild(lab); }
    if (!ctl.children.length) ctl.style.display = 'none';
    draw();
  }
  var tipEl;
  function bindInteractions(wrap, det) {
    if (!tipEl) { tipEl = el('<div class="tip"></div>'); document.body.appendChild(tipEl); }
    wrap.querySelectorAll('[data-tip]').forEach(function (n) { if (!n.getAttribute('data-tip')) return; n.addEventListener('mouseenter', function (e) { tipEl.innerHTML = esc(n.getAttribute('data-tip')).replace(/\n/g, '<br>'); tipEl.classList.add('on'); }); n.addEventListener('mousemove', function (e) { var x = e.clientX + 16, y = e.clientY + 16; if (x + 440 > innerWidth) x = e.clientX - 440; if (y + 120 > innerHeight) y = e.clientY - 100; tipEl.style.left = x + 'px'; tipEl.style.top = y + 'px'; }); n.addEventListener('mouseleave', function () { tipEl.classList.remove('on'); }); });
    wrap.querySelectorAll('[data-detail]').forEach(function (n) { if (!n.getAttribute('data-detail')) return; n.addEventListener('click', function () { if (!det) return; var open = n.classList.contains('open'); wrap.querySelectorAll('.open').forEach(function (o) { o.classList.remove('open'); }); if (open) { det.textContent = ''; } else { n.classList.add('open'); det.textContent = n.getAttribute('data-detail'); } }); });
  }

  /* ---------- slide builders ---------- */
  function provHtml(prov, est) { return '<div class="prov">' + (prov || []).map(function (p) { var c = p === 'R2' || p === 'R2b' ? 'r2' : p === 'FB' ? 'fb' : ''; return '<span class="pm ' + c + '" title="' + esc({ R1: 'Claude main report', R1b: 'Claude census', R2: 'ChatGPT strategic review', R2b: 'ChatGPT jobchannel versus JobCloud', FB: 'Own fact base and data' }[p] || p) + '">' + esc(p) + '</span>'; }).join('') + (est ? '<span class="pm est" title="' + esc(est) + '">Note</span>' : '') + '</div>'; }
  function titleClass(t) { var n = t.length; return n <= 125 ? 's1' : n <= 215 ? 's2' : n <= 300 ? 's3' : 's4'; }
  function buildContent(s, i, n) {
    var two = s.layout !== 'one' && s.notes && s.notes.length;
    var W = two ? 1040 : 1728, H = s.figH || 540;
    var html = '<section class="slide" id="s' + (i + 1) + '" data-label="' + esc(s.title) + '" data-kap="' + esc(s.kap || '') + '"><div class="fit"><div class="canvas">' +
      '<div class="kick"><div class="k-left"><b>' + esc(s.teil) + '</b> · ' + esc(s.kapLabel) + ' · Slide ' + s.idx + ' of ' + s.of + (s.cat ? ' · <span class="cat">' + esc(s.cat) + '</span>' : '') + '</div><div class="k-right">' + provHtml(s.prov, s.est) + '<span class="pg">' + (i + 1) + ' / ' + n + '</span></div></div>' +
      '<h1 class="t ' + titleClass(s.title) + '" data-edit>' + esc(s.title) + '</h1>' +
      (s.cap ? '<div class="cap" data-edit>' + esc(s.cap) + '</div>' : '') +
      '<div class="body ' + (two ? '' : 'one') + '"><div class="fig"><div class="ctl"></div><div class="figwrap"></div><div class="detail"></div></div>' +
      (two ? '<div class="notes' + (s.notes.join('').length > 900 ? ' dense' : '') + '"><div class="nh">Evidence</div>' + s.notes.map(function (t) { return '<p' + (/see chapter|\(chapter [\d, and]+\)/.test(t) ? ' class="ref"' : '') + ' data-edit>' + esc(t) + '</p>'; }).join('') + '</div>' : '') + '</div>' +
      '<div class="bridge"><div class="bar"></div><p data-edit>' + esc(s.bridge) + '</p></div>' +
      '<div class="foot"><div class="src"><b class="qbtn" title="Show all sources of this slide">Sources (' + (s.sources || []).length + ') &#9662;</b> ' + (s.sources || []).map(function (q) { return q.url ? '<a href="' + esc(q.url) + '" target="_blank" rel="noopener" title="' + esc(q.title || '') + '">' + esc(q.id) + '</a>' : '<span>' + esc(q.id) + '</span>'; }).join(' · ') + '</div></div>' +
      '</div></div></section>';
    var sec = el(html); var qb = sec.querySelector('.qbtn'); if (qb) qb.onclick = function () { qb.parentNode.classList.toggle('open'); }; if (s.fig) { var figRoot = sec.querySelector('.fig'); requestAnimationFrame(function () { mountFig(figRoot, s.fig, W, H); }); }
    return sec;
  }
  function buildCover(s, i, n) {
    return el('<section class="slide" id="s' + (i + 1) + '" data-label="' + esc(s.title) + '"><div class="fit"><div class="canvas cover"><div class="ck"><b>' + esc(s.kicker1 || '') + '</b> ' + esc(s.kicker2 || '') + '</div><div class="rule"></div><h1 data-edit>' + esc(s.title) + '</h1><div class="sub" data-edit>' + esc(s.sub || '') + '</div><div class="who" data-edit>' + esc(s.who || '').replace(/\n/g, '<br>') + '</div><div class="legend">' + (s.legend || []).map(function (l) { return '<span><i>' + esc(l[0]) + '</i>' + esc(l[1]) + '</span>'; }).join('') + '</div></div></div></section>');
  }
  function buildDivider(s, i, n) {
    var items = s.items || [], single = items.length <= 4 || items.join('').length > 1100;
    return el('<section class="slide" id="s' + (i + 1) + '" data-label="' + esc((s.num ? s.num + ' ' : '') + s.title) + '" data-kap="' + esc(s.kap || '') + '" data-divider="1"><div class="fit"><div class="canvas divider"><div class="num">' + esc(s.num || '') + '</div><div class="ck"><span><b>' + esc(s.teil) + '</b> · ' + esc(s.kicker || '') + '</span><span class="pg">' + (i + 1) + ' / ' + n + '</span></div><h1 data-edit>' + esc(s.title) + '</h1>' + (s.q ? '<div class="q" data-edit>' + esc(s.q) + '</div>' : '') + '<div class="lh">' + esc(s.lh || 'The slides of this chapter, read in sequence they are the chapter story') + '</div><ol class="' + (single ? 'single' : '') + '">' + items.map(function (t, k) { return '<li><b>' + esc(s.itemNums ? s.itemNums[k] : String(k + 1)) + '</b><span data-edit>' + esc(t) + '</span></li>'; }).join('') + '</ol></div></div></section>');
  }
  function buildAgenda(s, i, n) {
    return el('<section class="slide" id="s' + (i + 1) + '" data-label="' + esc(s.title) + '"><div class="fit"><div class="canvas agenda"><div class="ck" style="font-size:18px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gr);display:flex;justify-content:space-between"><span>' + esc(s.kicker || '') + '</span><span class="pg">' + (i + 1) + ' / ' + n + '</span></div><h1 data-edit>' + esc(s.title) + '</h1><div class="parts">' + s.parts.map(function (p, k) { return '<div class="part"><div class="big">' + (k + 1) + '</div><div class="ph">' + esc(p.ph) + '</div><h2>' + esc(p.h) + '</h2><ol>' + p.items.map(function (it) { return '<li><b>' + esc(it[0]) + '</b><span data-edit>' + esc(it[1]) + '</span></li>'; }).join('') + '</ol></div>'; }).join('') + '</div>' + (s.core ? '<div class="core" data-edit>' + esc(s.core) + '</div>' : '') + '</div></div></section>');
  }

  /* ---------- build ---------- */
  var main = document.getElementById('deck') || document.body; var n = D.slides.length;
  D.slides.forEach(function (s, i) { var b = s.type === 'cover' ? buildCover : s.type === 'divider' ? buildDivider : s.type === 'agenda' ? buildAgenda : buildContent; main.appendChild(b(s, i, n)); });
  var slides = Array.prototype.slice.call(document.querySelectorAll('section.slide'));

  /* ---------- scaling ---------- */
  var h = document.documentElement; function fit() { var s = Math.min(h.clientWidth / 1920, h.clientHeight / 1080); h.style.setProperty('--s', String(s > 0 ? s : 1)); } fit(); window.addEventListener('resize', fit);

  /* ---------- edit mode (text, saved in this browser) ---------- */
  var KEY = 'jc-edit-' + (D.key || location.pathname);
  function loadEdits() { try { var m = JSON.parse(localStorage.getItem(KEY) || '{}'); document.querySelectorAll('[data-edit]').forEach(function (e, k) { if (m[k] != null) e.innerHTML = m[k]; }); } catch (e) { } }
  function saveEdits() { try { var m = {}; document.querySelectorAll('[data-edit]').forEach(function (e, k) { m[k] = e.innerHTML; }); localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) { } }
  loadEdits();

  /* ---------- nav ---------- */
  document.body.insertAdjacentHTML('beforeend',
    '<div id="mu-hint" role="status"><div><b>How to navigate:</b> use the buttons bottom right, the arrow keys or the mouse wheel. "Go to slide" opens the table of contents, "Overview" returns to the start page. Sources bottom left are clickable, figures react to pointer and click.</div><button type="button" id="mu-hint-x" aria-label="Close hint">Got it</button></div>' +
    '<div id="mu-menu" role="listbox" aria-label="Go to slide"></div>' +
    '<nav id="mu-nav" aria-label="Navigation"><button type="button" class="arrow" id="mu-prev" aria-label="Previous slide" title="Back (left arrow)">&#8249;</button><div class="count" id="mu-count" aria-live="polite">Slide 1 of ' + n + '<small></small></div><button type="button" class="arrow" id="mu-next" aria-label="Next slide" title="Next (right arrow)">&#8250;</button><span class="sep"></span><button type="button" id="mu-toc" title="Table of contents">Go to slide</button><button type="button" id="mu-edit" title="Edit the texts">Edit</button><button type="button" class="full" id="mu-full" title="Full screen (key F)">Full screen</button><button type="button" id="mu-help" aria-label="How to navigate" title="How to navigate">?</button><a href="' + esc(D.home || 'index.html') + '" title="Back to the start page">Overview</a></nav>');
  var cur = 0, count = document.getElementById('mu-count'), menu = document.getElementById('mu-menu'), hint = document.getElementById('mu-hint');
  function label(i) { return slides[i].getAttribute('data-label') || ''; }
  var lock = 0; function go(i) { i = Math.max(0, Math.min(n - 1, i)); cur = i; lock = Date.now() + 1000; if (location.hash !== '#' + (i + 1)) history.replaceState(null, '', '#' + (i + 1)); slides[i].scrollIntoView({ behavior: 'smooth', block: 'start' }); render(); }
  function render() { count.firstChild.nodeValue = 'Slide ' + (cur + 1) + ' of ' + n; count.querySelector('small').textContent = label(cur); Array.prototype.forEach.call(menu.children, function (r, j) { r.classList.toggle('cur', +r.getAttribute('data-i') === cur); }); }
  slides.forEach(function (s, i) { var d = document.createElement('div'); d.setAttribute('role', 'option'); d.setAttribute('data-i', i); if (s.getAttribute('data-divider')) d.className = 'kap'; d.innerHTML = '<b>' + (i + 1) + '</b><span></span>'; d.lastChild.textContent = label(i) || ('Slide ' + (i + 1)); d.onclick = function () { menu.classList.remove('offen'); go(i); }; menu.appendChild(d); });
  function nearest() { var mid = innerHeight / 2, best = 0, bd = Infinity; for (var i = 0; i < n; i++) { var r = slides[i].getBoundingClientRect(); var d = Math.abs((r.top + r.bottom) / 2 - mid); if (d < bd) { bd = d; best = i; } } return best; }
  function fromHash() { var m = /^#(\d+)$/.exec(location.hash); if (m) return Math.max(0, Math.min(n - 1, +m[1] - 1)); var k = /^#k(\d+)$/.exec(location.hash); if (k) { for (var i = 0; i < n; i++) if (slides[i].getAttribute('data-kap') === k[1] && slides[i].getAttribute('data-divider')) return i; for (var j = 0; j < n; j++) if (slides[j].getAttribute('data-kap') === k[1]) return j; } return -1; }
  setInterval(function () { if (Date.now() < lock) return; var c = nearest(); if (c !== cur) { cur = c; render(); } }, 250);
  var h0 = fromHash(); if (h0 >= 0) { setTimeout(function () { slides[h0].scrollIntoView({ block: 'start' }); go(h0); }, 80); setTimeout(function () { slides[h0].scrollIntoView({ block: 'start' }); }, 600); } else render();
  window.addEventListener('hashchange', function () { var i = fromHash(); if (i >= 0 && i !== cur) go(i); });
  function hintWeg() { hint.classList.remove('offen'); }
  document.getElementById('mu-prev').onclick = function () { hintWeg(); go(cur - 1); };
  document.getElementById('mu-next').onclick = function () { hintWeg(); go(cur + 1); };
  document.getElementById('mu-toc').onclick = function () { menu.classList.toggle('offen'); var c = menu.querySelector('.cur'); if (c && menu.classList.contains('offen')) c.scrollIntoView({ block: 'center' }); };
  document.getElementById('mu-full').onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (h.requestFullscreen) h.requestFullscreen(); };
  document.getElementById('mu-help').onclick = function () { hint.classList.add('offen'); };
  document.getElementById('mu-hint-x').onclick = function () { hintWeg(); try { localStorage.setItem('jc-hint-seen', '1'); } catch (e) { } };
  var editBtn = document.getElementById('mu-edit'); editBtn.onclick = function () { var on = !document.body.classList.contains('edit'); document.body.classList.toggle('edit', on); editBtn.classList.toggle('on', on); document.querySelectorAll('[data-edit]').forEach(function (e) { e.contentEditable = on ? 'true' : 'false'; }); if (!on) saveEdits(); };
  document.addEventListener('input', function (e) { if (document.body.classList.contains('edit')) saveEdits(); });
  document.addEventListener('click', function (e) { if (!menu.contains(e.target) && e.target.id !== 'mu-toc') menu.classList.remove('offen'); }, true);
  document.addEventListener('keydown', function (e) { if (document.body.classList.contains('edit') && e.target && e.target.isContentEditable) return; if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); hintWeg(); go(cur + 1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); hintWeg(); go(cur - 1); } else if (e.key === 'Home') go(0); else if (e.key === 'End') go(n - 1); else if (e.key === 'Escape') { menu.classList.remove('offen'); hintWeg(); } else if (e.key === 'f' || e.key === 'F') document.getElementById('mu-full').click(); });
  var seen = false; try { seen = localStorage.getItem('jc-hint-seen') === '1'; } catch (e) { } if (!seen) { hint.classList.add('offen'); setTimeout(hintWeg, 9000); }
})();
