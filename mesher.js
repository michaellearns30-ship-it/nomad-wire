// Signed-distance mesher in the browser: the same engine as
// wired/figure/figlib.py. It takes a list of primitives and a grid and returns
// a welded, outward-oriented, Taubin-smoothed triangle mesh.
//
// Primitives (as plain JSON, generated into nurse-shapes.js):
//   {k:"e", x, y, z, rx, ry, rz}                      ellipsoid
//   {k:"c", ax, ay, az, bx, by, bz, ra, rb}           tapered cone
//   {k:"L", yb, yt, p:[[y, half_width, half_depth, z_offset], ...]}
//                                                     lofted radial profile
//   {k:"b", x, y, z, hx, hy, hz, ry?}                box (optional turn about Y)
//   {k:"h", planes:[nx,ny,nz,d, ...]}                convex solid: n.p <= d
//
// A shape with neg:true is cut away from everything before it; a shape with
// afterCut:true is added back afterwards (a pane of glass inside a cut opening).

const KS = 0.035;

const TETS = [
  [0, 1, 2, 6],
  [0, 2, 3, 6],
  [0, 3, 7, 6],
  [0, 7, 4, 6],
  [0, 4, 5, 6],
  [0, 5, 1, 6],
];
const CORNERS = [
  [0, 0, 0],
  [1, 0, 0],
  [1, 1, 0],
  [0, 1, 0],
  [0, 0, 1],
  [1, 0, 1],
  [1, 1, 1],
  [0, 1, 1],
];

function profAt(rows, y) {
  if (y <= rows[0][0]) return rows[0];
  const last = rows[rows.length - 1];
  if (y >= last[0]) return last;
  for (let i = 0; i < rows.length - 1; i += 1) {
    const y0 = rows[i][0];
    const y1 = rows[i + 1][0];
    if (y >= y0 && y <= y1) {
      let t = (y - y0) / (y1 - y0);
      t = t * t * (3 - 2 * t);
      return [
        y,
        rows[i][1] + (rows[i + 1][1] - rows[i][1]) * t,
        rows[i][2] + (rows[i + 1][2] - rows[i][2]) * t,
        rows[i][3] + (rows[i + 1][3] - rows[i][3]) * t,
      ];
    }
  }
  return last;
}

export function shapeDistance(sh, px, py, pz) {
  if (sh.k === "L") {
    const p = profAt(sh.p, py);
    const rx = p[1];
    const rz = p[2];
    const zc = p[3];
    const qx = px / rx;
    const qz = (pz - zc) / rz;
    let d = (Math.sqrt(qx * qx + qz * qz) - 1) * (rx < rz ? rx : rz);
    if (py - sh.yt > d) d = py - sh.yt;
    if (sh.yb - py > d) d = sh.yb - py;
    return d;
  }
  if (sh.k === "e") {
    const x = (px - sh.x) / sh.rx;
    const y = (py - sh.y) / sh.ry;
    const z = (pz - sh.z) / sh.rz;
    const k = Math.sqrt(x * x + y * y + z * z);
    const smallest = Math.min(sh.rx, sh.ry, sh.rz);
    return (k - 1) * smallest;
  }
  if (sh.k === "b") {
    let dx = px - sh.x;
    let dz = pz - sh.z;
    if (sh.ry) {
      const c = Math.cos(-sh.ry);
      const s = Math.sin(-sh.ry);
      const rx = dx * c - dz * s;
      dz = dx * s + dz * c;
      dx = rx;
    }
    const qx = Math.abs(dx) - sh.hx;
    const qy = Math.abs(py - sh.y) - sh.hy;
    const qz = Math.abs(dz) - sh.hz;
    const mx = qx > 0 ? qx : 0;
    const my = qy > 0 ? qy : 0;
    const mz = qz > 0 ? qz : 0;
    const inner = Math.max(qx, Math.max(qy, qz));
    return Math.sqrt(mx * mx + my * my + mz * mz) + (inner < 0 ? inner : 0);
  }
  if (sh.k === "h") {
    const planes = sh.planes;
    let d = -1e9;
    for (let i = 0; i < planes.length; i += 4) {
      const t = planes[i] * px + planes[i + 1] * py + planes[i + 2] * pz - planes[i + 3];
      if (t > d) d = t;
    }
    return d;
  }
  const dx = sh.bx - sh.ax;
  const dy = sh.by - sh.ay;
  const dz = sh.bz - sh.az;
  const len2 = dx * dx + dy * dy + dz * dz;
  const qx = px - sh.ax;
  const qy = py - sh.ay;
  const qz = pz - sh.az;
  let t = (qx * dx + qy * dy + qz * dz) / len2;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const r = sh.ra + (sh.rb - sh.ra) * t;
  const ex = qx - t * dx;
  const ey = qy - t * dy;
  const ez = qz - t * dz;
  return Math.sqrt(ex * ex + ey * ey + ez * ez) - r;
}

function boundOf(sh) {
  // centre + radius of a sphere that contains the shape, for skipping distant
  // shapes. null means "no cheap bound, always evaluate".
  if (sh.k === "e") return [sh.x, sh.y, sh.z, Math.max(sh.rx, sh.ry, sh.rz)];
  if (sh.k === "c") {
    const dx = sh.bx - sh.ax;
    const dy = sh.by - sh.ay;
    const dz = sh.bz - sh.az;
    const half = Math.sqrt(dx * dx + dy * dy + dz * dz) / 2;
    return [(sh.ax + sh.bx) / 2, (sh.ay + sh.by) / 2, (sh.az + sh.bz) / 2, half + Math.max(sh.ra, sh.rb)];
  }
  if (sh.k === "b") {
    return [sh.x, sh.y, sh.z, Math.sqrt(sh.hx * sh.hx + sh.hy * sh.hy + sh.hz * sh.hz)];
  }
  return null;
}

export function makeSdf(shapes, ks) {
  const solid = [];
  const cuts = [];
  const after = [];
  for (let i = 0; i < shapes.length; i += 1) {
    const sh = shapes[i];
    const item = { sh, b: boundOf(sh) };
    if (sh.neg) cuts.push(item);
    else if (sh.afterCut) after.push(item);
    else solid.push(item);
  }

  function union(d, di) {
    const lo = di < d ? di : d;
    const hi = di < d ? d : di;
    const h = ks - (hi - lo);
    return h > 0 ? lo - (h / ks) * (h / ks) * ks * 0.25 : lo;
  }

  function reachable(item, px, py, pz, d) {
    if (!item.b) return true;
    const b = item.b;
    const dx = px - b[0];
    const dy = py - b[1];
    const dz = pz - b[2];
    // margin keeps near-touching shapes that the smooth union would still bend;
    // the test is conservative, so skipping can never change the field
    return Math.sqrt(dx * dx + dy * dy + dz * dz) - b[3] <= d + ks * 4;
  }

  return function sdf(px, py, pz) {
    let d = 1e9;
    for (let i = 0; i < solid.length; i += 1) {
      const item = solid[i];
      if (!reachable(item, px, py, pz, d)) continue;
      d = union(d, shapeDistance(item.sh, px, py, pz));
    }
    for (let i = 0; i < cuts.length; i += 1) {
      const dc = shapeDistance(cuts[i].sh, px, py, pz);
      if (-dc > d) d = -dc;
    }
    for (let i = 0; i < after.length; i += 1) {
      const item = after[i];
      if (!reachable(item, px, py, pz, d)) continue;
      d = union(d, shapeDistance(item.sh, px, py, pz));
    }
    return d;
  };
}

export function buildMeshFromShapes(shapes, grid, name = "Mesh", opts = {}) {
  const smoothPasses = opts.smooth === undefined ? 3 : opts.smooth;
  const X0 = grid[0];
  const X1 = grid[1];
  const Y0 = grid[2];
  const Y1 = grid[3];
  const Z0 = grid[4];
  const Z1 = grid[5];
  const STEP = grid[6];
  const sdf = makeSdf(shapes, opts.ks === undefined ? KS : Math.max(0.001, opts.ks));

  const nx = Math.trunc((X1 - X0) / STEP) + 1;
  const ny = Math.trunc((Y1 - Y0) / STEP) + 1;
  const nz = Math.trunc((Z1 - Z0) / STEP) + 1;
  const at = (i, j, k) => (k * ny + j) * nx + i;

  const gx = new Float64Array(nx);
  const gy = new Float64Array(ny);
  const gz = new Float64Array(nz);
  for (let i = 0; i < nx; i += 1) gx[i] = X0 + i * STEP;
  for (let j = 0; j < ny; j += 1) gy[j] = Y0 + j * STEP;
  for (let k = 0; k < nz; k += 1) gz[k] = Z0 + k * STEP;

  const field = new Float64Array(nx * ny * nz);
  for (let k = 0; k < nz; k += 1) {
    for (let j = 0; j < ny; j += 1) {
      const base = (k * ny + j) * nx;
      for (let i = 0; i < nx; i += 1) field[base + i] = sdf(gx[i], gy[j], gz[k]);
    }
  }

  // Soften the field before marching. Two shapes that meet at a shallow angle
  // leave a crease the mesh inherits; blurring the field rounds it the way a
  // voxel remesh and a smooth pass do in Nomad. Measured in grid cells.
  const blur = opts.blur || 0;
  if (blur > 0) {
    const radius = Math.max(1, Math.round(blur));
    const sigma = blur / 1.6;
    const w = [];
    let sum = 0;
    for (let d = -radius; d <= radius; d += 1) {
      const v = Math.exp(-(d * d) / (2 * sigma * sigma));
      w.push(v);
      sum += v;
    }
    for (let i = 0; i < w.length; i += 1) w[i] /= sum;
    const tmp = new Float64Array(field.length);
    for (let k = 0; k < nz; k += 1) {
      for (let j = 0; j < ny; j += 1) {
        const base = (k * ny + j) * nx;
        for (let i = 0; i < nx; i += 1) {
          let acc = 0;
          for (let d = -radius; d <= radius; d += 1) {
            const ii = Math.min(nx - 1, Math.max(0, i + d));
            acc += field[base + ii] * w[d + radius];
          }
          tmp[base + i] = acc;
        }
      }
    }
    for (let k = 0; k < nz; k += 1) {
      for (let j = 0; j < ny; j += 1) {
        for (let i = 0; i < nx; i += 1) {
          let acc = 0;
          for (let d = -radius; d <= radius; d += 1) {
            const jj = Math.min(ny - 1, Math.max(0, j + d));
            acc += tmp[(k * ny + jj) * nx + i] * w[d + radius];
          }
          field[(k * ny + j) * nx + i] = acc;
        }
      }
    }
    tmp.set(field);
    for (let j = 0; j < ny; j += 1) {
      for (let i = 0; i < nx; i += 1) {
        for (let k = 0; k < nz; k += 1) {
          let acc = 0;
          for (let d = -radius; d <= radius; d += 1) {
            const kk = Math.min(nz - 1, Math.max(0, k + d));
            acc += tmp[(kk * ny + j) * nx + i] * w[d + radius];
          }
          field[(k * ny + j) * nx + i] = acc;
        }
      }
    }
  }

  const verts = [];
  const seen = new Map();
  const tris = [];

  function edgeVertex(ga, gb, pa, pb, fa, fb) {
    const key = ga < gb ? ga * 1000000 + gb : gb * 1000000 + ga;
    const got = seen.get(key);
    if (got !== undefined) return got;
    const t = fa !== fb ? fa / (fa - fb) : 0.5;
    const index = verts.length / 3;
    verts.push(
      pa[0] + t * (pb[0] - pa[0]),
      pa[1] + t * (pb[1] - pa[1]),
      pa[2] + t * (pb[2] - pa[2])
    );
    seen.set(key, index);
    return index;
  }

  const cellIndex = new Int32Array(8);
  const cellValue = new Float64Array(8);
  const cellPos = new Array(8);

  for (let k = 0; k < nz - 1; k += 1) {
    for (let j = 0; j < ny - 1; j += 1) {
      for (let i = 0; i < nx - 1; i += 1) {
        let neg = false;
        let pos = false;
        for (let c = 0; c < 8; c += 1) {
          const ci = i + CORNERS[c][0];
          const cj = j + CORNERS[c][1];
          const ck = k + CORNERS[c][2];
          const gi = at(ci, cj, ck);
          cellIndex[c] = gi;
          cellValue[c] = field[gi];
          cellPos[c] = [gx[ci], gy[cj], gz[ck]];
          if (field[gi] < 0) neg = true;
          else pos = true;
        }
        if (!(neg && pos)) continue;

        for (let t = 0; t < 6; t += 1) {
          const tet = TETS[t];
          const v0 = tet[0];
          const v1 = tet[1];
          const v2 = tet[2];
          const v3 = tet[3];
          const s0 = cellValue[v0];
          const s1 = cellValue[v1];
          const s2 = cellValue[v2];
          const s3 = cellValue[v3];
          let inside = 0;
          if (s0 < 0) inside += 1;
          if (s1 < 0) inside += 1;
          if (s2 < 0) inside += 1;
          if (s3 < 0) inside += 1;
          if (inside === 0 || inside === 4) continue;
          const idx = [v0, v1, v2, v3];
          const val = [s0, s1, s2, s3];
          if (inside === 1 || inside === 3) {
            let lone = 0;
            for (let m = 0; m < 4; m += 1) {
              if (inside === 1 ? val[m] < 0 : val[m] >= 0) {
                lone = m;
                break;
              }
            }
            const p = [];
            for (let m = 0; m < 4; m += 1) {
              if (m === lone) continue;
              const a = lone;
              const b = m;
              p.push(
                edgeVertex(cellIndex[idx[a]], cellIndex[idx[b]], cellPos[idx[a]], cellPos[idx[b]], val[a], val[b])
              );
            }
            tris.push(p[0], p[1], p[2]);
          } else {
            const ins = [];
            const outs = [];
            for (let m = 0; m < 4; m += 1) (val[m] < 0 ? ins : outs).push(m);
            const a0 = ins[0];
            const a1 = ins[1];
            const o0 = outs[0];
            const o1 = outs[1];
            const p0 = edgeVertex(cellIndex[idx[a0]], cellIndex[idx[o0]], cellPos[idx[a0]], cellPos[idx[o0]], val[a0], val[o0]);
            const p1 = edgeVertex(cellIndex[idx[a0]], cellIndex[idx[o1]], cellPos[idx[a0]], cellPos[idx[o1]], val[a0], val[o1]);
            const p2 = edgeVertex(cellIndex[idx[a1]], cellIndex[idx[o1]], cellPos[idx[a1]], cellPos[idx[o1]], val[a1], val[o1]);
            const p3 = edgeVertex(cellIndex[idx[a1]], cellIndex[idx[o0]], cellPos[idx[a1]], cellPos[idx[o0]], val[a1], val[o0]);
            tris.push(p0, p1, p2);
            tris.push(p0, p2, p3);
          }
        }
      }
    }
  }

  // weld coincident corner vertices left by the grid
  const byPosition = new Map();
  const remap = new Int32Array(verts.length / 3);
  const welded = [];
  for (let i = 0; i < verts.length / 3; i += 1) {
    const key =
      Math.round(verts[i * 3] * 1e6) +
      "," +
      Math.round(verts[i * 3 + 1] * 1e6) +
      "," +
      Math.round(verts[i * 3 + 2] * 1e6);
    const got = byPosition.get(key);
    if (got === undefined) {
      const index = welded.length / 3;
      byPosition.set(key, index);
      welded.push(verts[i * 3], verts[i * 3 + 1], verts[i * 3 + 2]);
      remap[i] = index;
    } else {
      remap[i] = got;
    }
  }
  const weldedTris = [];
  for (let t = 0; t < tris.length; t += 3) {
    const a = remap[tris[t]];
    const b = remap[tris[t + 1]];
    const c = remap[tris[t + 2]];
    if (a === b || b === c || a === c) continue;
    weldedTris.push(a, b, c);
  }

  // orient every triangle outward using the marching field's own gradient
  function outward(a, b, c) {
    const ax = welded[a * 3];
    const ay = welded[a * 3 + 1];
    const az = welded[a * 3 + 2];
    const ux = welded[b * 3] - ax;
    const uy = welded[b * 3 + 1] - ay;
    const uz = welded[b * 3 + 2] - az;
    const vx = welded[c * 3] - ax;
    const vy = welded[c * 3 + 1] - ay;
    const vz = welded[c * 3 + 2] - az;
    const nxv = uy * vz - uz * vy;
    const nyv = uz * vx - ux * vz;
    const nzv = ux * vy - uy * vx;
    const mx = (ax + welded[b * 3] + welded[c * 3]) / 3;
    const my = (ay + welded[b * 3 + 1] + welded[c * 3 + 1]) / 3;
    const mz = (az + welded[b * 3 + 2] + welded[c * 3 + 2]) / 3;
    const i = Math.min(nx - 2, Math.max(0, Math.trunc((mx - X0) / STEP)));
    const j = Math.min(ny - 2, Math.max(0, Math.trunc((my - Y0) / STEP)));
    const k = Math.min(nz - 2, Math.max(0, Math.trunc((mz - Z0) / STEP)));
    const gx0 = field[at(i + 1, j, k)] - field[at(i, j, k)];
    const gy0 = field[at(i, j + 1, k)] - field[at(i, j, k)];
    const gz0 = field[at(i, j, k + 1)] - field[at(i, j, k)];
    return nxv * gx0 + nyv * gy0 + nzv * gz0 >= 0;
  }
  const oriented = [];
  for (let t = 0; t < weldedTris.length; t += 3) {
    const a = weldedTris[t];
    const b = weldedTris[t + 1];
    const c = weldedTris[t + 2];
    if (outward(a, b, c)) oriented.push(a, b, c);
    else oriented.push(a, c, b);
  }

  // Taubin smoothing: kills the grid's staircase without shrinking the form
  const count = welded.length / 3;
  const neighbours = new Array(count);
  for (let i = 0; i < count; i += 1) neighbours[i] = new Set();
  for (let t = 0; t < oriented.length; t += 3) {
    const a = oriented[t];
    const b = oriented[t + 1];
    const c = oriented[t + 2];
    neighbours[a].add(b);
    neighbours[a].add(c);
    neighbours[b].add(a);
    neighbours[b].add(c);
    neighbours[c].add(a);
    neighbours[c].add(b);
  }
  for (let i = 0; i < count; i += 1) neighbours[i] = [...neighbours[i]];

  function smoothOnce(src, lambda) {
    const out = new Float64Array(src.length);
    for (let i = 0; i < count; i += 1) {
      const nb = neighbours[i];
      if (!nb.length) {
        out[i * 3] = src[i * 3];
        out[i * 3 + 1] = src[i * 3 + 1];
        out[i * 3 + 2] = src[i * 3 + 2];
        continue;
      }
      let sx = 0;
      let sy = 0;
      let sz = 0;
      for (let m = 0; m < nb.length; m += 1) {
        const o = nb[m] * 3;
        sx += src[o];
        sy += src[o + 1];
        sz += src[o + 2];
      }
      const inv = 1 / nb.length;
      out[i * 3] = src[i * 3] + lambda * (sx * inv - src[i * 3]);
      out[i * 3 + 1] = src[i * 3 + 1] + lambda * (sy * inv - src[i * 3 + 1]);
      out[i * 3 + 2] = src[i * 3 + 2] + lambda * (sz * inv - src[i * 3 + 2]);
    }
    return out;
  }

  let points = new Float64Array(welded);
  for (let pass = 0; pass < smoothPasses; pass += 1) {
    points = smoothOnce(points, 0.55);
    points = smoothOnce(points, -0.56);
  }

  const faceCount = oriented.length / 3;
  const faces = new Int32Array(faceCount * 4);
  for (let f = 0; f < faceCount; f += 1) {
    faces[f * 4] = oriented[f * 3];
    faces[f * 4 + 1] = oriented[f * 3 + 1];
    faces[f * 4 + 2] = oriented[f * 3 + 2];
    faces[f * 4 + 3] = -1;
  }

  return { name, vertexCount: count, faceCount, points: Float32Array.from(points), faces };
}
