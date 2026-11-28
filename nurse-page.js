(function () {
const NURSE_GROUPS = [
  {
    name: "Nurse",
    grid: [-0.36,0.36,-0.02,1.73,-0.2,0.27,0.0145],
    shapes: [
      {"k":"L","yb":0.855,"yt":1.535,"p":[[0.855,0.096,0.07,0.012],[0.91,0.12,0.088,0.0],[0.96,0.138,0.099,-0.01],[1.02,0.176,0.116,-0.016],[1.075,0.163,0.104,-0.008],[1.12,0.137,0.091,-0.002],[1.175,0.131,0.088,0.0],[1.23,0.147,0.099,0.004],[1.29,0.159,0.104,0.004],[1.355,0.169,0.096,0.0],[1.395,0.175,0.088,0.0],[1.418,0.174,0.085,0.0],[1.438,0.166,0.081,0.0],[1.455,0.15,0.076,0.0],[1.47,0.128,0.071,0.0],[1.485,0.096,0.064,0.0],[1.505,0.055,0.048,0.0],[1.535,0.022,0.02,0.0]]},
      {"k":"e","x":0.076,"y":1.004,"z":-0.082,"rx":0.086,"ry":0.082,"rz":0.07},
      {"k":"e","x":0.07,"y":1.278,"z":0.086,"rx":0.056,"ry":0.054,"rz":0.042},
      {"k":"e","x":0.16,"y":1.408,"z":0.0,"rx":0.05,"ry":0.048,"rz":0.05},
      {"k":"c","ax":0.172,"ay":1.4,"az":0.0,"bx":0.238,"by":1.15,"bz":0.012,"ra":0.048,"rb":0.036},
      {"k":"c","ax":0.238,"ay":1.15,"az":0.012,"bx":0.288,"by":0.93,"bz":0.03,"ra":0.036,"rb":0.026},
      {"k":"e","x":0.297,"y":0.868,"z":0.038,"rx":0.023,"ry":0.056,"rz":0.037},
      {"k":"e","x":0.088,"y":0.998,"z":0.0,"rx":0.086,"ry":0.078,"rz":0.084},
      {"k":"c","ax":0.086,"ay":0.995,"az":0.0,"bx":0.079,"by":0.545,"bz":0.006,"ra":0.096,"rb":0.064},
      {"k":"e","x":0.079,"y":0.545,"z":0.008,"rx":0.056,"ry":0.05,"rz":0.055},
      {"k":"c","ax":0.079,"ay":0.54,"az":0.004,"bx":0.072,"by":0.09,"bz":-0.004,"ra":0.062,"rb":0.033},
      {"k":"e","x":0.072,"y":0.085,"z":0.0,"rx":0.034,"ry":0.036,"rz":0.034},
      {"k":"e","x":0.073,"y":0.045,"z":0.058,"rx":0.042,"ry":0.034,"rz":0.094},
      {"k":"e","x":0.077,"y":1.566,"z":0.004,"rx":0.012,"ry":0.022,"rz":0.017},
      {"k":"e","x":-0.076,"y":1.004,"z":-0.082,"rx":0.086,"ry":0.082,"rz":0.07},
      {"k":"e","x":-0.07,"y":1.278,"z":0.086,"rx":0.056,"ry":0.054,"rz":0.042},
      {"k":"e","x":-0.16,"y":1.408,"z":0.0,"rx":0.05,"ry":0.048,"rz":0.05},
      {"k":"c","ax":-0.172,"ay":1.4,"az":0.0,"bx":-0.238,"by":1.15,"bz":0.012,"ra":0.048,"rb":0.036},
      {"k":"c","ax":-0.238,"ay":1.15,"az":0.012,"bx":-0.288,"by":0.93,"bz":0.03,"ra":0.036,"rb":0.026},
      {"k":"e","x":-0.297,"y":0.868,"z":0.038,"rx":0.023,"ry":0.056,"rz":0.037},
      {"k":"e","x":-0.088,"y":0.998,"z":0.0,"rx":0.086,"ry":0.078,"rz":0.084},
      {"k":"c","ax":-0.086,"ay":0.995,"az":0.0,"bx":-0.079,"by":0.545,"bz":0.006,"ra":0.096,"rb":0.064},
      {"k":"e","x":-0.079,"y":0.545,"z":0.008,"rx":0.056,"ry":0.05,"rz":0.055},
      {"k":"c","ax":-0.079,"ay":0.54,"az":0.004,"bx":-0.072,"by":0.09,"bz":-0.004,"ra":0.062,"rb":0.033},
      {"k":"e","x":-0.072,"y":0.085,"z":0.0,"rx":0.034,"ry":0.036,"rz":0.034},
      {"k":"e","x":-0.073,"y":0.045,"z":0.058,"rx":0.042,"ry":0.034,"rz":0.094},
      {"k":"e","x":-0.077,"y":1.566,"z":0.004,"rx":0.012,"ry":0.022,"rz":0.017},
      {"k":"c","ax":0.0,"ay":1.405,"az":0.0,"bx":0.0,"by":1.508,"bz":0.0,"ra":0.054,"rb":0.042},
      {"k":"e","x":0.0,"y":1.575,"z":0.006,"rx":0.078,"ry":0.098,"rz":0.086},
      {"k":"e","x":0.0,"y":1.512,"z":0.024,"rx":0.057,"ry":0.05,"rz":0.057},
      {"k":"e","x":0.0,"y":1.556,"z":0.082,"rx":0.016,"ry":0.024,"rz":0.022},
      {"k":"L","yb":0.99,"yt":1.415,"p":[[0.99,0.198,0.15,-0.012],[1.04,0.186,0.146,-0.01],[1.1,0.172,0.14,-0.004],[1.18,0.164,0.136,0.0],[1.25,0.176,0.15,0.004],[1.31,0.186,0.162,0.004],[1.36,0.19,0.158,0.002],[1.395,0.182,0.13,0.0],[1.415,0.146,0.11,-0.006]]},
      {"k":"c","ax":0.168,"ay":1.398,"az":0.0,"bx":0.248,"by":1.2,"bz":0.016,"ra":0.062,"rb":0.056},
      {"k":"c","ax":-0.168,"ay":1.398,"az":0.0,"bx":-0.248,"by":1.2,"bz":0.016,"ra":0.062,"rb":0.056},
      {"k":"e","x":0.0,"y":0.935,"z":-0.018,"rx":0.19,"ry":0.14,"rz":0.158},
      {"k":"e","x":0.0,"y":0.995,"z":-0.03,"rx":0.19,"ry":0.09,"rz":0.14},
      {"k":"c","ax":0.088,"ay":1.02,"az":-0.008,"bx":0.088,"by":0.86,"bz":0.0,"ra":0.096,"rb":0.098},
      {"k":"c","ax":0.088,"ay":0.862,"az":0.0,"bx":0.084,"by":0.6,"bz":0.002,"ra":0.098,"rb":0.082},
      {"k":"c","ax":0.084,"ay":0.602,"az":0.002,"bx":0.078,"by":0.062,"bz":0.01,"ra":0.082,"rb":0.055},
      {"k":"e","x":0.172,"y":0.76,"z":0.02,"rx":0.018,"ry":0.068,"rz":0.066},
      {"k":"c","ax":-0.088,"ay":1.02,"az":-0.008,"bx":-0.088,"by":0.86,"bz":0.0,"ra":0.096,"rb":0.098},
      {"k":"c","ax":-0.088,"ay":0.862,"az":0.0,"bx":-0.084,"by":0.6,"bz":0.002,"ra":0.098,"rb":0.082},
      {"k":"c","ax":-0.084,"ay":0.602,"az":0.002,"bx":-0.078,"by":0.062,"bz":0.01,"ra":0.082,"rb":0.055},
      {"k":"e","x":-0.172,"y":0.76,"z":0.02,"rx":0.018,"ry":0.068,"rz":0.066},
      {"k":"e","x":0.08,"y":0.06,"z":0.08,"rx":0.056,"ry":0.058,"rz":0.142},
      {"k":"e","x":-0.08,"y":0.06,"z":0.08,"rx":0.056,"ry":0.058,"rz":0.142},
      {"k":"e","x":0.0,"y":1.588,"z":-0.03,"rx":0.09,"ry":0.102,"rz":0.094},
      {"k":"e","x":0.0,"y":1.64,"z":0.02,"rx":0.078,"ry":0.042,"rz":0.078},
      {"k":"e","x":0.0,"y":1.5,"z":-0.075,"rx":0.086,"ry":0.082,"rz":0.058},
      {"k":"e","x":0.0,"y":1.41,"z":-0.092,"rx":0.082,"ry":0.082,"rz":0.052},
      {"k":"e","x":0.0,"y":1.325,"z":-0.098,"rx":0.072,"ry":0.078,"rz":0.046},
      {"k":"e","x":0.0,"y":1.25,"z":-0.098,"rx":0.06,"ry":0.07,"rz":0.04},
      {"k":"e","x":0.068,"y":1.56,"z":0.02,"rx":0.024,"ry":0.024,"rz":0.024},
      {"k":"e","x":0.076,"y":1.51,"z":0.045,"rx":0.023,"ry":0.023,"rz":0.023},
      {"k":"e","x":0.082,"y":1.462,"z":0.07,"rx":0.022,"ry":0.022,"rz":0.022},
      {"k":"e","x":0.086,"y":1.415,"z":0.095,"rx":0.021,"ry":0.021,"rz":0.021},
      {"k":"e","x":0.09,"y":1.368,"z":0.12,"rx":0.019,"ry":0.019,"rz":0.019},
      {"k":"e","x":0.093,"y":1.322,"z":0.14,"rx":0.017,"ry":0.017,"rz":0.017},
      {"k":"e","x":0.095,"y":1.28,"z":0.152,"rx":0.014,"ry":0.014,"rz":0.014},
      {"k":"c","ax":-0.04,"ay":1.075,"az":0.17,"bx":0.0,"by":1.19,"bz":0.152,"ra":0.014,"rb":0.014},
      {"k":"c","ax":0.0,"ay":1.19,"az":0.152,"bx":0.045,"by":1.29,"bz":0.154,"ra":0.014,"rb":0.013},
      {"k":"c","ax":0.045,"ay":1.29,"az":0.154,"bx":0.09,"by":1.38,"bz":0.112,"ra":0.013,"rb":0.013},
      {"k":"c","ax":0.09,"ay":1.38,"az":0.112,"bx":0.1,"by":1.4,"bz":-0.02,"ra":0.013,"rb":0.013},
    ],
  },
  {
    name: "Medical Bag",
    grid: [-0.19,0.08,0.86,1.12,0.08,0.25,0.01],
    shapes: [
      {"k":"e","x":-0.055,"y":0.985,"z":0.17,"rx":0.108,"ry":0.086,"rz":0.054},
      {"k":"e","x":-0.055,"y":1.048,"z":0.174,"rx":0.107,"ry":0.044,"rz":0.056},
      {"k":"e","x":-0.055,"y":0.912,"z":0.17,"rx":0.1,"ry":0.034,"rz":0.05},
    ],
  }
];

var W = 640, H = 1080;
var KS = 0.035, step = 0.0145;
var TETS = [[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6],[0,5,1,6]];
var OFF = [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];

function prof(p, y) {
  if (y <= p[0][0]) return p[0];
  var last = p[p.length - 1];
  if (y >= last[0]) return last;
  for (var i = 0; i < p.length - 1; i += 1) {
    var y0 = p[i][0], y1 = p[i + 1][0];
    if (y >= y0 && y <= y1) {
      var t = (y - y0) / (y1 - y0);
      t = t * t * (3 - 2 * t);
      return [y, p[i][1] + (p[i + 1][1] - p[i][1]) * t,
        p[i][2] + (p[i + 1][2] - p[i][2]) * t,
        p[i][3] + (p[i + 1][3] - p[i][3]) * t];
    }
  }
  return last;
}

function dist(sh, x, y, z) {
  if (sh.k === "L") {
    var r = prof(sh.p, y), rx = r[1], rz = r[2], zc = r[3];
    var qx = x / rx, qz = (z - zc) / rz;
    var d = (Math.sqrt(qx * qx + qz * qz) - 1) * (rx < rz ? rx : rz);
    if (y - sh.yt > d) d = y - sh.yt;
    if (sh.yb - y > d) d = sh.yb - y;
    return d;
  }
  if (sh.k === "e") {
    var a = (x - sh.x) / sh.rx, b = (y - sh.y) / sh.ry, c = (z - sh.z) / sh.rz;
    return (Math.sqrt(a * a + b * b + c * c) - 1) * Math.min(sh.rx, sh.ry, sh.rz);
  }
  var dx = sh.bx - sh.ax, dy = sh.by - sh.ay, dz = sh.bz - sh.az;
  var l2 = dx * dx + dy * dy + dz * dz;
  var px = x - sh.ax, py = y - sh.ay, pz = z - sh.az;
  var t = (px * dx + py * dy + pz * dz) / l2;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  var rr = sh.ra + (sh.rb - sh.ra) * t;
  var ex = px - t * dx, ey = py - t * dy, ez = pz - t * dz;
  return Math.sqrt(ex * ex + ey * ey + ez * ez) - rr;
}

function build(group) {
  var shapes = group.shapes, g = group.grid;
  var nx = Math.trunc((g[1] - g[0]) / g[6]) + 1;
  var ny = Math.trunc((g[3] - g[2]) / g[6]) + 1;
  var nz = Math.trunc((g[5] - g[4]) / g[6]) + 1;
  var at = function (i, j, k) { return (k * ny + j) * nx + i; };
  var gx = new Float64Array(nx), gy = new Float64Array(ny), gz = new Float64Array(nz);
  var i, j, k, c, t;
  for (i = 0; i < nx; i += 1) gx[i] = g[0] + i * g[6];
  for (j = 0; j < ny; j += 1) gy[j] = g[2] + j * g[6];
  for (k = 0; k < nz; k += 1) gz[k] = g[4] + k * g[6];
  var field = new Float64Array(nx * ny * nz);
  for (k = 0; k < nz; k += 1) {
    for (j = 0; j < ny; j += 1) {
      var base = (k * ny + j) * nx;
      for (i = 0; i < nx; i += 1) {
        var d = 1e9;
        for (var s = 0; s < shapes.length; s += 1) {
          var di = dist(shapes[s], gx[i], gy[j], gz[k]);
          var lo = di < d ? di : d, hi = di < d ? d : di;
          var h = KS - (hi - lo);
          d = h > 0 ? lo - (h / KS) * (h / KS) * KS * 0.25 : lo;
        }
        field[base + i] = d;
      }
    }
  }
  var verts = [], seen = new Map(), tris = [];
  function ev(ga, gb, pa, pb, fa, fb) {
    var key = ga < gb ? ga * 1000000 + gb : gb * 1000000 + ga;
    var got = seen.get(key);
    if (got !== undefined) return got;
    var q = fa !== fb ? fa / (fa - fb) : 0.5;
    var n = verts.length / 3;
    verts.push(pa[0] + q * (pb[0] - pa[0]), pa[1] + q * (pb[1] - pa[1]), pa[2] + q * (pb[2] - pa[2]));
    seen.set(key, n);
    return n;
  }
  var ci = new Int32Array(8), cv = new Float64Array(8), cp = new Array(8);
  for (k = 0; k < nz - 1; k += 1) {
    for (j = 0; j < ny - 1; j += 1) {
      for (i = 0; i < nx - 1; i += 1) {
        var neg = false, pos = false;
        for (c = 0; c < 8; c += 1) {
          var gi = at(i + OFF[c][0], j + OFF[c][1], k + OFF[c][2]);
          ci[c] = gi; cv[c] = field[gi];
          cp[c] = [gx[i + OFF[c][0]], gy[j + OFF[c][1]], gz[k + OFF[c][2]]];
          if (field[gi] < 0) neg = true; else pos = true;
        }
        if (!(neg && pos)) continue;
        for (t = 0; t < 6; t += 1) {
          var tet = TETS[t];
          var v = [tet[0], tet[1], tet[2], tet[3]];
          var sv = [cv[v[0]], cv[v[1]], cv[v[2]], cv[v[3]]];
          var nIn = 0, m2;
          for (m2 = 0; m2 < 4; m2 += 1) if (sv[m2] < 0) nIn += 1;
          if (nIn === 0 || nIn === 4) continue;
          if (nIn === 1 || nIn === 3) {
            var lone = 0;
            for (m2 = 0; m2 < 4; m2 += 1) {
              if (nIn === 1 ? sv[m2] < 0 : sv[m2] >= 0) { lone = m2; break; }
            }
            var pts = [];
            for (m2 = 0; m2 < 4; m2 += 1) {
              if (m2 === lone) continue;
              pts.push(ev(ci[v[lone]], ci[v[m2]], cp[v[lone]], cp[v[m2]], sv[lone], sv[m2]));
            }
            tris.push(pts[0], pts[1], pts[2]);
          } else {
            var ins = [], outs = [];
            for (m2 = 0; m2 < 4; m2 += 1) (sv[m2] < 0 ? ins : outs).push(m2);
            var a0 = ins[0], a1 = ins[1], o0 = outs[0], o1 = outs[1];
            var p0 = ev(ci[v[a0]], ci[v[o0]], cp[v[a0]], cp[v[o0]], sv[a0], sv[o0]);
            var p1 = ev(ci[v[a0]], ci[v[o1]], cp[v[a0]], cp[v[o1]], sv[a0], sv[o1]);
            var p2 = ev(ci[v[a1]], ci[v[o1]], cp[v[a1]], cp[v[o1]], sv[a1], sv[o1]);
            var p3 = ev(ci[v[a1]], ci[v[o0]], cp[v[a1]], cp[v[o0]], sv[a1], sv[o0]);
            tris.push(p0, p1, p2, p0, p2, p3);
          }
        }
      }
    }
  }
  var byPos = new Map(), remap = new Int32Array(verts.length / 3), welded = [];
  for (i = 0; i < verts.length / 3; i += 1) {
    var key2 = Math.round(verts[i * 3] * 1e6) + "," + Math.round(verts[i * 3 + 1] * 1e6) + "," + Math.round(verts[i * 3 + 2] * 1e6);
    var got2 = byPos.get(key2);
    if (got2 === undefined) {
      got2 = welded.length / 3;
      byPos.set(key2, got2);
      welded.push(verts[i * 3], verts[i * 3 + 1], verts[i * 3 + 2]);
    }
    remap[i] = got2;
  }
  var wt = [];
  for (t = 0; t < tris.length; t += 3) {
    var ra = remap[tris[t]], rb = remap[tris[t + 1]], rc = remap[tris[t + 2]];
    if (ra === rb || rb === rc || ra === rc) continue;
    wt.push(ra, rb, rc);
  }
  var oriented = [];
  for (t = 0; t < wt.length; t += 3) {
    var A = wt[t], B = wt[t + 1], C = wt[t + 2];
    var ax = welded[A * 3], ay = welded[A * 3 + 1], az = welded[A * 3 + 2];
    var ux = welded[B * 3] - ax, uy = welded[B * 3 + 1] - ay, uz = welded[B * 3 + 2] - az;
    var vx = welded[C * 3] - ax, vy = welded[C * 3 + 1] - ay, vz = welded[C * 3 + 2] - az;
    var nxv = uy * vz - uz * vy, nyv = uz * vx - ux * vz, nzv = ux * vy - uy * vx;
    var mx = (ax + welded[B * 3] + welded[C * 3]) / 3;
    var my = (ay + welded[B * 3 + 1] + welded[C * 3 + 1]) / 3;
    var mz = (az + welded[B * 3 + 2] + welded[C * 3 + 2]) / 3;
    var ii = Math.min(nx - 2, Math.max(0, Math.trunc((mx - g[0]) / g[6])));
    var jj = Math.min(ny - 2, Math.max(0, Math.trunc((my - g[2]) / g[6])));
    var kk = Math.min(nz - 2, Math.max(0, Math.trunc((mz - g[4]) / g[6])));
    var fx = field[at(ii + 1, jj, kk)] - field[at(ii, jj, kk)];
    var fy = field[at(ii, jj + 1, kk)] - field[at(ii, jj, kk)];
    var fz = field[at(ii, jj, kk + 1)] - field[at(ii, jj, kk)];
    if (nxv * fx + nyv * fy + nzv * fz >= 0) oriented.push(A, B, C);
    else oriented.push(A, C, B);
  }
  var count = welded.length / 3;
  var nb = new Array(count);
  for (i = 0; i < count; i += 1) nb[i] = [];
  var seenNb = new Array(count);
  for (i = 0; i < count; i += 1) seenNb[i] = new Set();
  for (t = 0; t < oriented.length; t += 3) {
    var e0 = oriented[t], e1 = oriented[t + 1], e2 = oriented[t + 2];
    seenNb[e0].add(e1); seenNb[e0].add(e2);
    seenNb[e1].add(e0); seenNb[e1].add(e2);
    seenNb[e2].add(e0); seenNb[e2].add(e1);
  }
  for (i = 0; i < count; i += 1) nb[i] = Array.from(seenNb[i]);
  var pts2 = new Float64Array(welded);
  function smooth(src, lam) {
    var out = new Float64Array(src.length);
    for (var q = 0; q < count; q += 1) {
      var list = nb[q];
      if (!list.length) {
        out[q * 3] = src[q * 3]; out[q * 3 + 1] = src[q * 3 + 1]; out[q * 3 + 2] = src[q * 3 + 2];
        continue;
      }
      var sx = 0, sy = 0, sz = 0;
      for (var m3 = 0; m3 < list.length; m3 += 1) {
        var o = list[m3] * 3;
        sx += src[o]; sy += src[o + 1]; sz += src[o + 2];
      }
      var inv = 1 / list.length;
      out[q * 3] = src[q * 3] + lam * (sx * inv - src[q * 3]);
      out[q * 3 + 1] = src[q * 3 + 1] + lam * (sy * inv - src[q * 3 + 1]);
      out[q * 3 + 2] = src[q * 3 + 2] + lam * (sz * inv - src[q * 3 + 2]);
    }
    return out;
  }
  var pass;
  for (pass = 0; pass < 3; pass += 1) {
    pts2 = smooth(pts2, 0.55);
    pts2 = smooth(pts2, -0.56);
  }
  var faces = new Int32Array((oriented.length / 3) * 4);
  for (t = 0; t < oriented.length / 3; t += 1) {
    faces[t * 4] = oriented[t * 3];
    faces[t * 4 + 1] = oriented[t * 3 + 1];
    faces[t * 4 + 2] = oriented[t * 3 + 2];
    faces[t * 4 + 3] = -1;
  }
  return { name: group.name, vertexCount: count, faceCount: oriented.length / 3,
    points: Float32Array.from(pts2), faces: faces };
}

var hostEl = document.getElementById("host");
var portEl = document.getElementById("port");
var logEl = document.getElementById("log");
var connectBtn = document.getElementById("connect");
var sendBtn = document.getElementById("send");
var socket = null;

function log(text) {
  var line = document.createElement("div");
  line.textContent = text;
  logEl.appendChild(line);
  logEl.scrollTop = logEl.scrollHeight;
}

function frame(header, binary) {
  var json = new TextEncoder().encode(JSON.stringify(header));
  var out = new Uint8Array(8 + json.length + binary.length);
  var view = new DataView(out.buffer);
  view.setUint32(0, json.length, false);
  view.setUint32(4, binary.length, false);
  out.set(json, 8);
  out.set(binary, 8 + json.length);
  return out;
}

function send(header, binary) {
  if (!socket || socket.readyState !== 1) return false;
  socket.send(frame(header, binary || new Uint8Array(0)));
  return true;
}

function push(mesh) {
  var binary = new Uint8Array(mesh.points.byteLength + mesh.faces.byteLength);
  binary.set(new Uint8Array(mesh.points.buffer), 0);
  binary.set(new Uint8Array(mesh.faces.buffer), mesh.points.byteLength);
  var id = Math.random().toString(36).slice(2, 10);
  return send({
    type: "mesh_full",
    mesh_id: id,
    geometry_id: Math.random().toString(36).slice(2, 10),
    name: mesh.name,
    vertex_count: mesh.vertexCount,
    face_count: mesh.faceCount,
    binary_size: binary.length,
    coordinate_system: "nomad_y_up",
    world_matrix: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1.25, 0, 0, 1],
    smooth_shading: true,
    visible: true,
    live_sync: false,
    replace_topology: true,
    position_offset: 0,
    position_format: "float32x3",
    face_offset: mesh.points.byteLength,
    face_format: "int32x4",
    request_id: "send-" + id
  }, binary);
}

connectBtn.onclick = function () {
  logEl.textContent = "";
  var host = hostEl.value.trim() || "127.0.0.1";
  var port = portEl.value.trim() || "56109";
  try { localStorage.setItem("nomad-last", JSON.stringify({ host: host, port: port })); } catch (e) {}
  log("opening ws://" + host + ":" + port + "/");
  socket = new WebSocket("ws://" + host + ":" + port + "/");
  socket.binaryType = "arraybuffer";
  socket.onopen = function () {
    send({
      type: "hello", protocol: 1, pair_token: "", bridge_version: "0.2.0",
      client_name: "Freebuff Wired", device_name: "Freebuff",
      capabilities: ["scene_edits", "object_state", "material"]
    });
    log("connected — tap Send the nurse when Nomad says linked");
    sendBtn.disabled = false;
  };
  socket.onmessage = function (event) {
    var bytes = new Uint8Array(event.data);
    var view = new DataView(bytes.buffer);
    var jsonSize = view.getUint32(0, false);
    var header = JSON.parse(new TextDecoder().decode(bytes.subarray(8, 8 + jsonSize)));
    if (header.type === "hello") log("Nomad " + header.nomad_version + " linked");
    else if (header.type === "pairing_pending") log("tap Approve in Nomad");
    else if (header.type === "mesh_ack") log("Nomad accepted the mesh");
    else if (header.type === "error") log("Nomad error: " + header.message);
    else log(header.type);
  };
  socket.onclose = function () { log("socket closed"); sendBtn.disabled = true; };
  socket.onerror = function () { log("could not reach Nomad — is Link in Host mode on this device?"); };
};

sendBtn.onclick = function () {
  sendBtn.disabled = true;
  log("building the nurse…");
  setTimeout(function () {
    try {
      for (var i = 0; i < NURSE_GROUPS.length; i += 1) {
        var mesh = build(NURSE_GROUPS[i]);
        log("built " + mesh.name + ": " + mesh.faceCount + " triangles");
        push(mesh);
      }
      log("sent — look for Nurse and Medical Bag in the object list");
    } catch (e) {
      log("could not build the nurse: " + e.message);
    }
    sendBtn.disabled = false;
  }, 50);
};

try {
  var last = JSON.parse(localStorage.getItem("nomad-last") || "null");
  if (last && last.port) { hostEl.value = last.host || hostEl.value; portEl.value = last.port; }
} catch (e) {}
})();
