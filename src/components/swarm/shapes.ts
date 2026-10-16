/**
 * Point-cloud generators for the swarm canvas. Each form returns a list of 3D
 * points with normals; the canvas projects them and lets 2000 agents chase them.
 */

/** Reference stage the shapes were designed for; targets scale to fit the real canvas. */
export const STAGE_W = 1100;
export const STAGE_H = 420;

export type SwarmForm = "robotics" | "ai" | "space" | "science";
export const FORMS: SwarmForm[] = ["robotics", "ai", "space", "science"];

export type Pt = {
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
  g?: number;
  a?: number;
  flat?: boolean;
  ph?: number;
};

type Op = ["x" | "y" | "z", number];
type Xf = { s?: number[]; t?: number[]; ops?: Op[]; g?: number; a?: number; flat?: boolean };

const prims: Record<string, Pt[]> = {};
function prim(key: string, fn: () => Pt[]) {
  return prims[key] || (prims[key] = fn());
}

export function uSphere(n: number): Pt[] {
  return prim("s" + n, () => {
    const o: Pt[] = [];
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const ph = i * 2.39996;
      const x = Math.cos(ph) * r;
      const z = Math.sin(ph) * r;
      o.push({ x, y, z, nx: x, ny: y, nz: z });
    }
    return o;
  });
}

export function uRing(n: number): Pt[] {
  return prim("r" + n, () => {
    const o: Pt[] = [];
    for (let k = 0; k < n; k++) {
      const a = (k / n) * 6.283;
      const x = Math.cos(a);
      const z = Math.sin(a);
      o.push({ x, y: 0, z, nx: x, ny: 0, nz: z });
    }
    return o;
  });
}

export function uCyl(rows: number, per: number): Pt[] {
  return prim("c" + rows + "_" + per, () => {
    const o: Pt[] = [];
    for (let i = 0; i <= rows; i++)
      for (let k = 0; k < per; k++) {
        const a = (k / per) * 6.283 + (i % 2) * 0.15;
        const x = Math.cos(a);
        const z = Math.sin(a);
        o.push({ x, y: i / rows - 0.5, z, nx: x, ny: 0, nz: z });
      }
    return o;
  });
}

export function uSeg(n: number): Pt[] {
  return prim("g" + n, () => {
    const o: Pt[] = [];
    for (let k = 0; k <= n; k++) o.push({ x: k / n, y: 0, z: 0, nx: 0, ny: 0, nz: 1 });
    return o;
  });
}

export function uBar(n: number): Pt[] {
  return prim("b" + n, () => {
    const o: Pt[] = [];
    for (let k = 0; k <= n; k++) {
      const x = k / n;
      (
        [
          [0.5, 0.5],
          [0.5, -0.5],
          [-0.5, 0.5],
          [-0.5, -0.5],
        ] as const
      ).forEach(([y, z]) => o.push({ x, y, z, nx: 0, ny: y * 1.4, nz: z * 1.4 }));
      if (k % 3 === 0)
        (
          [
            [0, 0.5],
            [0, -0.5],
          ] as const
        ).forEach(([y, z]) => o.push({ x, y, z, nx: 0, ny: 0, nz: z * 2 }));
    }
    return o;
  });
}

export function uBox(n: number): Pt[] {
  return prim("x" + n, () => {
    const o: Pt[] = [];
    const E = [
      [-1, -1, -1, 1, -1, -1],
      [-1, 1, -1, 1, 1, -1],
      [-1, -1, 1, 1, -1, 1],
      [-1, 1, 1, 1, 1, 1],
      [-1, -1, -1, -1, 1, -1],
      [1, -1, -1, 1, 1, -1],
      [-1, -1, 1, -1, 1, 1],
      [1, -1, 1, 1, 1, 1],
      [-1, -1, -1, -1, -1, 1],
      [1, -1, -1, 1, -1, 1],
      [-1, 1, -1, -1, 1, 1],
      [1, 1, -1, 1, 1, 1],
    ];
    E.forEach((e) => {
      for (let k = 0; k <= n; k++) {
        const t = k / n;
        const x = (e[0] + (e[3] - e[0]) * t) * 0.5;
        const y = (e[1] + (e[4] - e[1]) * t) * 0.5;
        const z = (e[2] + (e[5] - e[2]) * t) * 0.5;
        const L = Math.hypot(x, y, z);
        o.push({ x, y, z, nx: x / L, ny: y / L, nz: z / L });
      }
    });
    for (let f = 0; f < 6; f++)
      for (let i = 1; i < 4; i++)
        for (let j = 1; j < 4; j++) {
          const u = i / 4 - 0.5;
          const v = j / 4 - 0.5;
          const s = f % 2 ? 0.5 : -0.5;
          const ax = f >> 1;
          const p = ax === 0 ? [s, u, v] : ax === 1 ? [u, s, v] : [u, v, s];
          const nn = [0, 0, 0];
          nn[ax] = s * 2;
          o.push({ x: p[0], y: p[1], z: p[2], nx: nn[0], ny: nn[1], nz: nn[2] });
        }
    return o;
  });
}

function rot(p: Pt, ax: "x" | "y" | "z", a: number) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  let { x, y, z, nx, ny, nz } = p;
  if (ax === "y") {
    [x, z] = [x * c + z * s, -x * s + z * c];
    [nx, nz] = [nx * c + nz * s, -nx * s + nz * c];
  } else if (ax === "x") {
    [y, z] = [y * c - z * s, y * s + z * c];
    [ny, nz] = [ny * c - nz * s, ny * s + nz * c];
  } else {
    [x, y] = [x * c - y * s, x * s + y * c];
    [nx, ny] = [nx * c - ny * s, nx * s + ny * c];
  }
  p.x = x;
  p.y = y;
  p.z = z;
  p.nx = nx;
  p.ny = ny;
  p.nz = nz;
  return p;
}

/** Scale, rotate and translate a point cloud (returns new points). */
export function xf(pts: Pt[], c: Xf): Pt[] {
  const s = c.s || [1, 1, 1];
  const tr = c.t || [0, 0, 0];
  const ops = c.ops || [];
  const out: Pt[] = [];
  for (const q of pts) {
    const p: Pt = {
      x: q.x * s[0],
      y: q.y * s[1],
      z: q.z * s[2],
      nx: q.nx,
      ny: q.ny,
      nz: q.nz,
      g: c.g !== undefined ? c.g : q.g !== undefined ? q.g : 0,
    };
    if (c.a !== undefined) p.a = c.a;
    else if (q.a !== undefined) p.a = q.a;
    if (q.flat || c.flat) p.flat = true;
    for (const op of ops) rot(p, op[0], op[1]);
    p.x += tr[0];
    p.y += tr[1];
    p.z += tr[2];
    out.push(p);
  }
  return out;
}

/** Star field covering the whole visible stage (ew × eh), avoiding the planet. */
function stars(ew: number, eh: number): Pt[] {
  const bw = Math.ceil(ew / 50) * 50;
  const bh = Math.ceil(eh / 50) * 50;
  return prim(`stars_${bw}x${bh}`, () => {
    const o: Pt[] = [];
    const count = Math.round((230 * (bw * bh)) / (1080 * 410));
    for (let k = 0; k < count; k++) {
      const x = (Math.random() - 0.5) * bw;
      const y = (Math.random() - 0.5) * bh;
      o.push({ x, y, z: 0, nx: Math.random() * 2 - 1, ny: 0, nz: 0, g: 5, flat: true, ph: Math.random() * 6.283 });
    }
    return o;
  });
}

/** Perspective floor grid across the whole stage width (robotics backdrop), at ground level y=152. */
function floorGrid(ew: number): Pt[] {
  const bw = Math.ceil(ew / 50) * 50;
  return prim(`floor_${bw}`, () => {
    const o: Pt[] = [];
    const step = 64;
    for (let z = -330; z <= 300; z += step)
      for (let x = -bw * 0.7; x <= bw * 0.7; x += step)
        o.push({ x, y: 152, z, nx: 0, ny: -1, nz: 0, g: 5, a: 0.22 + 0.16 * (z + 330) / 630 });
    return o;
  });
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Generate the point cloud for `form` at time `t`; ew/eh is the visible stage size in stage units. */
export function gen(form: SwarmForm, t: number, ew = STAGE_W, eh = STAGE_H): Pt[] {
  const o: Pt[] = [];
  const add = (pts: Pt[], c: Xf) => {
    for (const p of xf(pts, c)) o.push(p);
  };
  // Re-transform the last `n` pushed points in place (used for nested transforms).
  const rexf = (n: number, c: Xf) => o.splice(-n, n, ...xf(o.slice(-n), c));
  const { sin, cos } = Math;

  if (form === "robotics") {
    // Robotic arm on a base, built around the origin; `ph` de-synchronises the motion.
    const arm = (ph: number): Pt[] => {
      const r: Pt[] = [];
      const push = (pts: Pt[], c: Xf) => {
        for (const p of xf(pts, c)) r.push(p);
      };
      const by = 118;
      push(uCyl(3, 52), { s: [66, 26, 66], t: [0, by + 2, 0], g: 0 });
      push(uRing(70), { s: [66, 1, 66], t: [0, by - 11, 0], g: 1 });
      const a1 = -1.84 - sin(t * 0.55 + ph) * 0.07;
      const a2 = a1 - 1.3 - sin(t * 0.8 + 1 + ph) * 0.09;
      const a3 = a2 + 0.95 - sin(t * 0.5 + 2 + ph) * 0.08;
      const L = [150, 130, 80];
      const J: number[][] = [[0, by - 11]];
      [a1, a2, a3].forEach((a, i) => J.push([J[i][0] + cos(a) * L[i], J[i][1] + sin(a) * L[i]]));
      [a1, a2, a3].forEach((a, i) =>
        push(uBar(Math.round(L[i] / 4)), { s: [L[i], 22 - i * 3, 22 - i * 3], ops: [["z", a]], t: [J[i][0], J[i][1], 0], g: 0 }),
      );
      J.slice(0, 3).forEach((j, i) =>
        push(uSphere(90), { s: [17 - i, 17 - i, 17 - i], ops: [["x", 1.5708]], t: [j[0], j[1], 0], g: 1 }),
      );
      const E = J[3];
      const open = 0.32 + sin(t * 1.1 + ph) * 0.06;
      [a3 - open, a3 + open].forEach((a) => {
        const tip = [E[0] + cos(a) * 36, E[1] + sin(a) * 36];
        push(uSeg(12), { s: [36, 1, 1], ops: [["z", a]], t: [E[0], E[1], 0], g: 1 });
        push(uSeg(6), { s: [16, 1, 1], ops: [["z", a3]], t: [tip[0], tip[1], 0], g: 1 });
      });
      const C = [E[0] + cos(a3) * 62, E[1] + sin(a3) * 62 + sin(t * 2 + ph) * 5];
      push(uBox(8), { s: [34, 34, 34], ops: [["y", t * 0.9 + ph], ["x", t * 0.45]], t: [C[0], C[1], 0], g: 1 });
      return r;
    };
    // Arms sit near the screen edges, so the scene spreads over the full width.
    const armX = clamp(ew / 2 - 150, 430, 820);
    // Right arm, and a mirrored twin on the left (normals flipped so the shading matches).
    add(arm(0), { t: [armX, 0, 0] });
    add(
      arm(1.7).map((p) => ({ ...p, x: -p.x, nx: -p.nx })),
      { t: [-armX, 0, 0] },
    );

    // Factory floor: perspective dot grid under everything.
    add(floorGrid(ew), {});

    // Quadcopter drone, built around the origin.
    const drone = (ph: number): Pt[] => {
      const r: Pt[] = [];
      const push = (pts: Pt[], c: Xf) => {
        for (const p of xf(pts, c)) r.push(p);
      };
      push(uSphere(60), { s: [18, 9, 18] });
      (
        [
          [1, 1],
          [1, -1],
          [-1, 1],
          [-1, -1],
        ] as const
      ).forEach(([u, v], k) => {
        push(uSeg(14), { s: [68, 1, 1], ops: [["y", -Math.atan2(v, u)]] });
        push(uRing(34), { s: [30, 1, 30], t: [u * 48, -5, v * 48] });
        const b = t * 14 + k + ph;
        push(uSeg(10), { s: [28, 1, 1], ops: [["y", b]], t: [u * 48, -6, v * 48], g: 1 });
        push(uSeg(10), { s: [28, 1, 1], ops: [["y", b + 3.1416]], t: [u * 48, -6, v * 48], g: 1 });
      });
      return r;
    };
    // Two smaller drones hovering in the middle. Each arm reaches ~306 units inward from its
    // base (gripper + cube, with sway), and a drone spans ~55 units, so drone centres stay
    // within |x| <= armX - 361: one roams the left half of that gap, the other the right half.
    const free = Math.max(60, armX - 361);
    add(drone(0), {
      s: [0.62, 0.62, 0.62],
      ops: [["z", sin(t * 0.6) * 0.12], ["x", 0.55]],
      t: [-free * 0.5 + sin(t * 0.23) * free * 0.5, -70 + sin(t * 0.41) * 50 + sin(t * 1.9) * 3, 0],
    });
    add(drone(2.1), {
      s: [0.62, 0.62, 0.62],
      ops: [["z", sin(t * 0.5 + 1.3) * 0.12], ["x", 0.55]],
      t: [free * 0.5 + sin(t * 0.29 + 2) * free * 0.5, 40 + sin(t * 0.37 + 1) * 50 + sin(t * 2.3) * 3, 0],
    });
  } else if (form === "ai") {
    const chip = prim("chip", () => {
      const r: Pt[] = [];
      const W2 = 110;
      for (let i = 0; i <= 22; i++)
        for (let j = 0; j <= 22; j++)
          if (i === 0 || j === 0 || i === 22 || j === 22 || ((i + j) % 2 === 0 && Math.max(Math.abs(i - 11), Math.abs(j - 11)) > 5))
            r.push({ x: (i / 22 - 0.5) * 2 * W2, y: 0, z: (j / 22 - 0.5) * 2 * W2, nx: 0, ny: -1, nz: 0 });
      r.push(...xf(uBox(10), { s: [100, 14, 100], t: [0, -7, 0] }));
      for (let k = 0; k < 10; k++) {
        const p = (k / 9 - 0.5) * 2 * 86;
        [
          [p, W2 + 4, W2 + 40],
          [p, -W2 - 4, -W2 - 40],
        ].forEach(([u, z0, z1]) => {
          for (let m = 0; m <= 7; m++) r.push({ x: u, y: 0, z: z0 + ((z1 - z0) * m) / 7, nx: 0, ny: -1, nz: 0 });
        });
        [
          [W2 + 4, W2 + 40],
          [-W2 - 4, -W2 - 40],
        ].forEach(([x0, x1]) => {
          for (let m = 0; m <= 7; m++) r.push({ x: x0 + ((x1 - x0) * m) / 7, y: 0, z: p, nx: 0, ny: -1, nz: 0 });
        });
      }
      return r;
    });
    const cops: Op[] = [["y", t * 0.18], ["x", 0.95], ["z", -0.08]];
    add(chip, { ops: cops, s: [0.78, 0.78, 0.78], t: [-40, 20, 0], g: 0 });
    for (let k = 0; k < 10; k++) {
      const u = (t * 0.35 + k * 0.1) % 1;
      const p = (k / 9 - 0.5) * 2 * 86;
      const d = 114 + u * 40;
      const pos = [
        [p, d],
        [p, -d],
        [d, p],
        [-d, p],
      ][k % 4];
      add(uSphere(6), { s: [3, 3, 3], t: [pos[0], -3, pos[1]] });
      rexf(6, { ops: cops, s: [0.78, 0.78, 0.78], t: [-40, 20, 0], g: 1, a: 1 - u });
    }
  } else if (form === "space") {
    // Bodies spread over the width: ringed planet right of centre, small planet far left,
    // and a distant ringed dwarf at the right edge.
    const px = clamp(ew * 0.18, 200, 400);
    const mx = -clamp(ew * 0.36, 340, 780);
    const dx = clamp(ew * 0.44, 470, 900);
    const planetT: number[] = [px, 10, 0];
    add(uSphere(820), { s: [96, 96, 96], ops: [["y", t * 0.25], ["z", -0.3]], t: planetT, g: 2 });
    [136, 150, 164, 178, 190].forEach((r, k) =>
      add(uRing(Math.round(r * 0.95)), { s: [r, 1, r], ops: [["y", t * 0.12 + k], ["x", 1.2], ["z", -0.3]], t: planetT, g: 4 }),
    );
    const w = t * 0.45;
    add(uSphere(110), { s: [20, 20, 20], ops: [["y", t * 0.5]], t: [px + cos(w) * 285, 10 + sin(w) * 48, sin(w) * 285], g: 3 });
    add(uSphere(150), { s: [30, 30, 30], ops: [["y", t * 0.7], ["z", 0.4]], t: [mx, -105, 0], g: 2 });
    add(uSphere(90), { s: [16, 16, 16], ops: [["y", t * 0.4]], t: [dx, 120, 0], g: 3 });
    add(uRing(60), { s: [30, 1, 30], ops: [["x", 1.35], ["z", 0.5]], t: [dx, 120, 0], g: 4 });
    const kep = (M: number) => {
      let E = M;
      for (let k = 0; k < 4; k++) E -= (E - 0.62 * sin(E) - M) / (1 - 0.62 * cos(E));
      return { x: 300 * (cos(E) - 0.62) - 60, z: 300 * Math.sqrt(1 - 0.62 * 0.62) * sin(E) };
    };
    const orb: Op[] = [["x", 1.35], ["z", -0.1]];
    const hp = kep(t * 0.32);
    add(uSphere(26), { s: [5, 5, 5], t: [hp.x, 0, hp.z] });
    rexf(26, { ops: orb, t: planetT, g: 1 });
    const tail: Pt[] = [];
    for (let k = 1; k <= 64; k++) {
      const q = kep(t * 0.32 - k * 0.012);
      tail.push({
        x: q.x + (Math.random() - 0.5) * k * 0.4,
        y: (Math.random() - 0.5) * k * 0.4,
        z: q.z,
        nx: 0,
        ny: 0,
        nz: 1,
        a: Math.max(0.05, 1 - k / 64),
      });
    }
    add(tail, { ops: orb, t: planetT, g: 1 });
    for (const s of stars(ew, eh)) {
      if (Math.hypot(s.x - px, s.y - 10) < 200) continue; // keep the sky clear behind the main planet
      o.push({ x: s.x, y: s.y, z: 0, nx: s.nx, ny: 0, nz: 0, g: 5, flat: true, a: 0.3 + 0.6 * Math.abs(sin(t * 1.6 + (s.ph ?? 0))) });
    }
  } else {
    // science: DNA helices of various sizes + atom, spread over the width
    const sx = clamp(ew * 0.27, 250, 560);
    const atomT: number[] = [sx, -20, 0];

    // Double helix built around the origin: `sc` scales it, `ph` offsets the twist, `tilt` leans it.
    const helix = (sc: number, ph: number, tilt: number, at: number[]) => {
      const steps = Math.round(140 * Math.max(0.55, sc));
      const R = 46 * sc;
      const H2 = 140 * sc;
      for (let k = 0; k <= steps; k++) {
        const y = -H2 + (k / steps) * 2 * H2;
        const a = y / (34 * sc) + t * 0.7 + ph;
        [0, 3.1416].forEach((off) => {
          const x = cos(a + off) * R;
          const z = sin(a + off) * R;
          o.push(...xf([{ x, y, z, nx: x / R, ny: 0, nz: z / R }], { ops: [["z", tilt]], t: at, g: 0 }));
        });
      }
      const rungs = Math.max(4, Math.round(8 * sc));
      for (let k = 0; k < rungs; k++) {
        const y = -H2 * 0.9 + (k / (rungs - 1)) * 1.8 * H2;
        const a = y / (34 * sc) + t * 0.7 + ph;
        const A = { x: cos(a) * R, y, z: sin(a) * R };
        const B = { x: -A.x, y, z: -A.z };
        const segs = Math.max(6, Math.round(12 * sc));
        add(uSeg(segs), { s: [2 * R, 1, 1], ops: [["y", -Math.atan2(B.z - A.z, B.x - A.x)]], t: [A.x, A.y, A.z] });
        rexf(segs + 1, { ops: [["z", tilt]], t: at, g: 5 });
      }
    };
    helix(1, 0, 0.12, [-sx, -30, 0]);
    helix(0.5, 1.4, -0.35, [-ew * 0.06, 70 + sin(t * 0.3) * 8, 0]);
    helix(0.62, 2.6, 0.5, [ew * 0.46, -60 + sin(t * 0.26 + 1) * 8, 0]);
    helix(0.36, 0.7, -0.15, [ew * 0.1, -120 + sin(t * 0.35 + 2) * 6, 0]);
    const nuc = prim("nuc", () => {
      const r: Pt[] = [];
      for (let k = 0; k < 7; k++) {
        const a = k * 2.4;
        const p = k ? [cos(a) * 14, (k % 2 ? 1 : -1) * 9, sin(a) * 14] : [0, 0, 0];
        r.push(...xf(uSphere(40), { s: [11, 11, 11], t: p }));
      }
      return r;
    });
    add(nuc, { ops: [["y", t * 0.8], ["x", t * 0.3]], t: atomT, g: 1 });
    // Three face-on elliptical orbits: one vertical, two tilted by ±60° (classic atom symbol).
    for (let k = 0; k < 3; k++) {
      const ops: Op[] = [["x", 1.5708], ["y", 1.2], ["z", [0, 1.047, -1.047][k]]];
      add(uRing(130), { s: [120, 1, 120], ops, t: atomT, g: 5 });
      const ea = t * (1.5 + k * 0.4) + k * 2;
      add(uSphere(36), { s: [7, 7, 7], t: [cos(ea) * 120, 0, sin(ea) * 120] });
      rexf(36, { ops, t: atomT, g: 1 });
    }

    // Small bent molecules (water-like) drifting around the scene.
    const molecule = prim("molecule", () => {
      const r: Pt[] = [];
      r.push(...xf(uSphere(26), { s: [7, 7, 7], g: 0 }));
      [-0.92, 0.92].forEach((a) => {
        const dx = cos(a - 1.5708) * 17;
        const dy = sin(a - 1.5708) * 17;
        r.push(...xf(uSeg(5), { s: [17, 1, 1], ops: [["z", a - 1.5708]], g: 5 }));
        r.push(...xf(uSphere(12), { s: [4, 4, 4], t: [dx, dy, 0], g: 1 }));
      });
      return r;
    });
    const spots = [
      [-0.46, -0.3], [-0.17, -0.3], [0.2, 0.32], [0.47, 0.3], [-0.3, 0.42], [0.33, -0.42],
    ];
    spots.forEach(([fx, fy], k) => {
      const x = fx * ew + sin(t * 0.25 + k) * 22;
      const y = fy * eh + sin(t * 0.33 + k * 1.7) * 16;
      add(molecule, { ops: [["z", t * 0.35 + k], ["y", t * 0.5 + k * 0.9]], t: [x, y, 0], a: 0.75 });
    });
  }
  return o;
}

/** Shade palettes by group index (g): 8 steps from dark to light. */
export const PALETTES: Record<number, string[]> = {
  0: ["#7d7b75", "#8e8c85", "#9f9d95", "#b0aea5", "#c1bfb5", "#d2d0c6", "#e3e1d7", "#f4f1e8"],
  1: ["#b8b6ae", "#c2c0b8", "#ccc9c1", "#d6d3cb", "#e0ddd5", "#eae7df", "#f4f1e9", "#ffffff"],
  2: ["#7d7b75", "#8e8c85", "#9f9d95", "#b0aea5", "#c1bfb5", "#d2d0c6", "#e3e1d7", "#f4f1e8"],
  3: ["#5e5d59", "#67665f", "#706f68", "#797871", "#82817a", "#8b8a83", "#94938c", "#9d9c95"],
  4: ["#6b6a64", "#74736c", "#7d7c75", "#86857e", "#8f8e87", "#989790", "#a1a099", "#aaa9a2"],
  5: ["#5a5c66", "#6a6c76", "#7a7c86", "#8a8c96", "#9a9ca6", "#aaacb6", "#babcc6", "#d0d2dc"],
};

export type Target = [number, number, string, number]; // x, y, color, alpha

/**
 * Project the generated cloud to 2D targets, one per agent (cycling if fewer points).
 * `k` scales the stage (e.g. devicePixelRatio, or < 1 to shrink on narrow screens);
 * shapes are never enlarged beyond their native density so they stay crisp.
 */
export function dynTargets(form: SwarmForm, t: number, W: number, H: number, N: number, k: number, out: Target[]): Target[] {
  const cx = W / 2;
  const cy = H / 2;
  const M = gen(form, t, W / k, H / k);
  const L = M.length;
  for (let i = 0; i < N; i++) {
    // Cycle through the points when agents outnumber them; spread evenly when points outnumber agents.
    const p = M[L > N ? Math.floor((i * L) / N) : i % L];
    const s = (p.flat ? 1 : 1 + p.z / 900) * k;
    const lit = -p.nx * 0.5 - p.ny * 0.35 + p.nz * 0.75;
    const ci = Math.max(0, Math.min(7, Math.floor(((lit + 1) / 2) * 7.99)));
    out[i] = [cx + p.x * s, cy + p.y * s, PALETTES[p.g ?? 0][ci], p.a !== undefined ? p.a : p.nz < -0.15 ? 0.4 : 1];
  }
  return out;
}
