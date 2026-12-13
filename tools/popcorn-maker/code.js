// POPCORN Maker — turns a basic icon into a LIVEPOP illustration icon.
// Rules (from the brand guide "08 · Icon · Illustration Icons"):
//   128 frame, icon fits a 96 live area, one flat brand color,
//   every corner is rounded with iOS-style smoothing.
// Steps: fill rings, close open lines, knock out details, inflate, smooth corners.

var FRAME = 128;
var COLORS = {
  lime: '#C5F655',
  aqua: '#7DFAF3',
  pink: '#F969B3',
  black: '#0C1B04'
};
var DEFAULTS = { color: 'lime', inflate: 4, holeGrow: 2, fillRings: true, closeLines: true, corner: 8, smooth: 0.6, live: 96, fillInflate: 5, fillCorner: 2 };
var CONTAINERS = ['FRAME', 'GROUP', 'COMPONENT', 'INSTANCE', 'COMPONENT_SET', 'SECTION'];

function rgb(hex) {
  return { r: parseInt(hex.slice(1, 3), 16) / 255, g: parseInt(hex.slice(3, 5), 16) / 255, b: parseInt(hex.slice(5, 7), 16) / 255 };
}
function solid(hex) { return [{ type: 'SOLID', color: rgb(hex) }]; }

function iconName(node) {
  var n = String(node.name).split('/');
  n = n[n.length - 1].trim();
  if (/^\d+$/.test(n) && node.name.indexOf('/') > -1) n = node.name.split('/')[0].trim();
  return n.replace(/^(outline|fill|solid|line)[-_ ]/i, '') || 'Icon';
}

function detachAll(node) {
  if (node.type === 'INSTANCE') node = node.detachInstance();
  var inst;
  while ('findOne' in node && (inst = node.findOne(function (n) { return n.type === 'INSTANCE'; }))) inst.detachInstance();
  return node;
}

function leaves(node) {
  if (node.visible === false) return [];
  if (CONTAINERS.indexOf(node.type) > -1) {
    var out = [];
    node.children.forEach(function (c) { out = out.concat(leaves(c)); });
    return out;
  }
  return [node];
}

function hasVisible(paints) {
  return Array.isArray(paints) && paints.some(function (p) { return p.visible !== false && (p.opacity === undefined || p.opacity > 0); });
}

// Strokes become shapes so every input ends up as filled geometry.
function strokesToShapes(list) {
  var out = [];
  list.forEach(function (n) {
    var strokes = 'strokes' in n && hasVisible(n.strokes) && n.strokeWeight > 0;
    var fills = 'fills' in n && n.fills !== figma.mixed && hasVisible(n.fills);
    if (strokes && 'outlineStroke' in n) {
      var o = n.outlineStroke();
      if (o) out.push(o);
      if (fills) { n.strokes = []; out.push(n); } else n.remove();
    } else if (fills || n.type === 'TEXT') {
      out.push(n);
    } else {
      n.remove();
    }
  });
  return out;
}

function fit(v, live) {
  var k = live / Math.max(v.width, v.height);
  v.rescale(k);
  v.x = (FRAME - v.width) / 2;
  v.y = (FRAME - v.height) / 2;
}

// ---------- geometry ----------
// Splits a vector into subpaths with their source string, sampled points and area.
function subpaths(v) {
  var out = [];
  v.vectorPaths.forEach(function (p) {
    p.data.split(/(?=M)/).forEach(function (str) {
      if (!str.trim()) return;
      var pts = [];
      polylines({ vectorPaths: [{ windingRule: p.windingRule, data: str }], x: 0, y: 0 }).forEach(function (q) { pts = pts.concat(q.pts); });
      var a = 0;
      for (var i = 0; i < pts.length - 1; i++) a += pts[i][0] * pts[i + 1][1] - pts[i + 1][0] * pts[i][1];
      out.push({ str: str.trim(), pts: pts, area: Math.abs(a) / 2 });
    });
  });
  return out;
}

function containsPoly(outer, pt) {
  var c = false, p = outer.pts;
  for (var i = 0; i < p.length - 1; i++) {
    var a = p[i], b = p[i + 1];
    if ((a[1] <= pt[1]) !== (b[1] <= pt[1]) && a[0] + (pt[1] - a[1]) * (b[0] - a[0]) / (b[1] - a[1]) > pt[0]) c = !c;
  }
  return c;
}

// A subpath sits inside another when most of its sample points do.
// Points are nudged so a ray never runs through a shared vertex.
function containsSub(outer, inner) {
  var n = inner.pts.length, hits = 0;
  [0, 1 / 3, 2 / 3].forEach(function (f) {
    var p = inner.pts[Math.floor(f * (n - 1))];
    if (containsPoly(outer, [p[0] + 0.0137, p[1] + 0.0091])) hits++;
  });
  return hits >= 2;
}

// Outline icons: the big hole inside a ring gets filled and the details
// that sat inside that hole turn into knockouts. Small holes stay holes.
function splitSilhouette(v, fillRings, closeLines) {
  var subs = subpaths(v);
  subs.forEach(function (s, i) {
    s.parent = null;
    subs.forEach(function (o, j) {
      if (i !== j && o.area > s.area && containsSub(o, s) && (!s.parent || o.area < s.parent.area)) s.parent = o;
    });
  });
  subs.forEach(function (s) { var d = 0, p = s.parent; while (p) { d++; p = p.parent; } s.depth = d; });
  subs.forEach(function (s) { s.ring = fillRings && s.depth % 2 === 1 && s.parent && s.area / s.parent.area > 0.2; });
  var solid = [], holes = [];
  subs.forEach(function (s) {
    if (s.ring) return;
    var p = s.parent, filledAbove = 0;
    while (p) { if (p.ring) filledAbove++; p = p.parent; }
    if ((s.depth - filledAbove) % 2 === 0) solid.push(s);
    else if (thickness(s) >= MIN_HOLE) holes.push(s);
  });
  // Open lines (a shoulder arc, a handle) become faces: join their ends by
  // taking the convex outline, so the icon reads as a filled illustration.
  solid = solid.map(function (s) {
    if (!closeLines || s.pts.length < 3) return s;
    var per = 0;
    for (var i = 0; i < s.pts.length - 1; i++) per += Math.hypot(s.pts[i + 1][0] - s.pts[i][0], s.pts[i + 1][1] - s.pts[i][1]);
    var thick = per ? 2 * s.area / per : 0;
    var hasHole = holes.some(function (h) { return h.parent === s; });
    if (thick >= LINE_THICK || hasHole) return s;
    var hull = convexHull(s.pts);
    return { str: 'M ' + hull.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L ') + ' Z', pts: hull.concat([hull[0]]), area: s.area };
  });
  if (closeLines) solid = solid.concat(necks(solid));
  return { solid: solid, holes: holes };
}

var LINE_THICK = 12;
// Holes thinner than this (96 scale) are seams, not details. Keep them filled.
var MIN_HOLE = 4.5;
function thickness(s) {
  var per = 0;
  for (var i = 0; i < s.pts.length - 1; i++) per += Math.hypot(s.pts[i + 1][0] - s.pts[i][0], s.pts[i + 1][1] - s.pts[i][1]);
  return per ? 2 * s.area / per : 0;
}
// Pieces closer than this (96 scale, before inflating) read as one shape,
// like a head floating over its shoulders. Fill the gap so they join.
var JOIN_GAP = 12;

function necks(solid) {
  var out = [];
  var near = function (a, b) {
    return a.pts.filter(function (p) {
      return b.pts.some(function (q) { return Math.hypot(p[0] - q[0], p[1] - q[1]) < JOIN_GAP; });
    });
  };
  for (var i = 0; i < solid.length; i++) {
    for (var j = i + 1; j < solid.length; j++) {
      var pa = near(solid[i], solid[j]);
      if (!pa.length) continue;
      var pb = near(solid[j], solid[i]);
      var hull = convexHull(pa.concat(pb));
      if (hull.length < 3) continue;
      out.push({ str: 'M ' + hull.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L ') + ' Z', pts: hull.concat([hull[0]]), area: 0 });
    }
  }
  return out;
}

function convexHull(pts) {
  var p = pts.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
  var cross = function (o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); };
  var lower = [], upper = [];
  p.forEach(function (q) { while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop(); lower.push(q); });
  p.reverse().forEach(function (q) { while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop(); upper.push(q); });
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

function vectorFrom(subs, v, frame, rule) {
  var n = figma.createVector();
  frame.appendChild(n);
  n.vectorPaths = [{ windingRule: rule, data: subs.map(function (x) { return x.str; }).join(' ') }];
  // Figma moves the path to its own bounding box, so put the node back where it was.
  var mx = Infinity, my = Infinity;
  subs.forEach(function (x) { x.pts.forEach(function (q) { if (q[0] < mx) mx = q[0]; if (q[1] < my) my = q[1]; }); });
  n.x = v.x + mx; n.y = v.y + my;
  return n;
}

function grow(v, amount, color, frame) {
  if (amount <= 0) return v;
  v.strokes = solid(color);
  v.strokeWeight = amount * 2;
  v.strokeJoin = 'ROUND';
  v.strokeCap = 'ROUND';
  var s = v.outlineStroke();
  v.strokes = [];
  if (!s) return v;
  return figma.flatten([figma.union([v, s], frame)], frame);
}

function polylines(v) {
  var polys = [];
  v.vectorPaths.forEach(function (p) {
    var t = p.data.match(/[MLCQZ]|-?\d*\.?\d+(?:e[-+]?\d+)?/gi) || [];
    var i = 0, cur = null, x = 0, y = 0, sx = 0, sy = 0, cmd = '';
    var num = function () { return parseFloat(t[i++]); };
    while (i < t.length) {
      if (/[MLCQZ]/i.test(t[i])) cmd = t[i++].toUpperCase();
      if (cmd === 'M') { x = num(); y = num(); sx = x; sy = y; cur = [[x, y]]; polys.push({ rule: p.windingRule, pts: cur }); cmd = 'L'; }
      else if (cmd === 'L') { x = num(); y = num(); cur.push([x, y]); }
      else if (cmd === 'C') {
        var x1 = num(), y1 = num(), x2 = num(), y2 = num(), x3 = num(), y3 = num();
        for (var s = 1; s <= 10; s++) {
          var u = s / 10, a = (1 - u) * (1 - u) * (1 - u), b = 3 * u * (1 - u) * (1 - u), c = 3 * u * u * (1 - u), d = u * u * u;
          cur.push([a * x + b * x1 + c * x2 + d * x3, a * y + b * y1 + c * y2 + d * y3]);
        }
        x = x3; y = y3;
      } else if (cmd === 'Q') {
        var qx = num(), qy = num(), ex = num(), ey = num();
        for (var q = 1; q <= 8; q++) {
          var w = q / 8;
          cur.push([(1 - w) * (1 - w) * x + 2 * w * (1 - w) * qx + w * w * ex, (1 - w) * (1 - w) * y + 2 * w * (1 - w) * qy + w * w * ey]);
        }
        x = ex; y = ey;
      } else if (cmd === 'Z') { cur.push([sx, sy]); x = sx; y = sy; cmd = ''; }
      else i++;
    }
  });
  polys.forEach(function (p) { p.pts = p.pts.map(function (q) { return [q[0] + v.x, q[1] + v.y]; }); });
  return polys;
}

// ---------- main transform ----------
function makePopcorn(src, opts) {
  var o = Object.assign({}, DEFAULTS, opts || {});
  var color = COLORS[o.color] || o.color;
  var name = iconName(src);

  var frame = figma.createFrame();
  frame.name = name + ' / 128';
  frame.resize(FRAME, FRAME);
  frame.fills = [];
  frame.clipsContent = false;

  var c = src.clone();
  frame.appendChild(c);
  c = detachAll(c);
  var shapes = strokesToShapes(leaves(c));
  if (!shapes.length) { frame.remove(); throw new Error(name + ' 안에 모양이 없어요'); }
  var v = figma.flatten(shapes, frame);
  if (c.parent) c.remove();
  v.name = name;
  v.fills = solid(color);
  v.strokes = [];

  fit(v, o.live);
  var isLine = !/^fill/i.test(src.name) && !/(^|\/)fill\//i.test(src.name);
  var parts = splitSilhouette(v, o.fillRings, o.closeLines && isLine);
  if (parts.solid.length) {
    // Fill icons: inflate 5 closes the 2px seams and keeps inner corners
    // (a heart's dip) sharp. Icons it can't handle are fixed by hand.
    var body = grow(vectorFrom(parts.solid, v, frame, 'NONZERO'), isLine ? o.inflate : o.fillInflate, color, frame);
    if (parts.holes.length) {
      var holes = vectorFrom(parts.holes, v, frame, 'EVENODD');
      holes.fills = solid(color);
      holes = grow(holes, isLine ? o.holeGrow : 0, color, frame);
      frame.appendChild(holes);
      body = figma.flatten([figma.subtract([body, holes], frame)], frame);
    }
    v.remove();
    v = body;
  }
  v.name = name;
  v.fills = solid(color);
  v.strokes = [];

  fit(v, o.live);
  v.cornerRadius = isLine ? o.corner : o.fillCorner;
  if ('cornerSmoothing' in v) v.cornerSmoothing = o.smooth;
  return { frame: frame };
}

// ---------- plugin shell ----------
if (typeof __POPCORN_TEST__ === 'undefined') {
  figma.showUI(__html__, { width: 320, height: 520, themeColors: true });

  var report = function () {
    var sel = figma.currentPage.selection;
    figma.ui.postMessage({ type: 'selection', count: sel.length, name: sel.length === 1 ? sel[0].name : '' });
  };
  figma.on('selectionchange', report);
  report();

  figma.ui.onmessage = function (msg) {
    if (msg.type !== 'generate') return;
    var sel = figma.currentPage.selection.slice();
    if (!sel.length) { figma.ui.postMessage({ type: 'error', message: '아이콘을 먼저 선택해 주세요' }); return; }
    var right = Math.max.apply(null, sel.map(function (n) { return n.absoluteBoundingBox ? n.absoluteBoundingBox.x + n.absoluteBoundingBox.width : n.x + n.width; }));
    var top = Math.min.apply(null, sel.map(function (n) { return n.absoluteBoundingBox ? n.absoluteBoundingBox.y : n.y; }));
    var made = [], failed = [];
    // Fill icons are the best ingredient. If an outline icon is selected and
    // its fill twin (outline-x -> fill-x) is on this page, pop that instead.
    var twin = function (n) {
      if (!msg.opts.preferFill || !/^outline-/.test(n.name)) return n;
      var want = n.name.replace(/^outline-/, 'fill-');
      return figma.currentPage.findOne(function (m) { return m.name === want; }) || n;
    };
    sel.forEach(function (n) {
      try {
        var r = makePopcorn(twin(n), msg.opts);
        r.frame.x = right + 40 + made.length * (FRAME + 24);
        r.frame.y = top;
        made.push(r.frame);
      } catch (err) { failed.push(String(err && err.message || err)); }
    });
    if (made.length) { figma.currentPage.selection = made; figma.viewport.scrollAndZoomIntoView(made); }
    figma.ui.postMessage({ type: 'done', count: made.length, failed: failed });
  };
}
