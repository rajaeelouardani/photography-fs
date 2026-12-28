export type Point = [number, number, number]
/** Une forme : des lignes brisées dans un cube de rayon 1, y vers le haut. */
export type Wire = Point[][]
export type WireShape = "aperture" | "film" | "cup" | "book" | "globe" | "plane" | "badge" | "camera" | "frames"

const line = (a: Point, b: Point, n = 8): Point[] =>
  Array.from({ length: n + 1 }, (_, i) => a.map((v, k) => v + ((b[k] - v) * i) / n) as Point)

const path = (points: Point[], n = 6): Point[] => points.slice(1).flatMap((p, i) => line(points[i], p, n).slice(i ? 1 : 0))

const circle = (r: number, z = 0, cx = 0, cy = 0, n = 48, from = 0, to = Math.PI * 2): Point[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = from + ((to - from) * i) / n
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]
  })

const rect = (w: number, h: number, z = 0, cx = 0, cy = 0, n = 8): Point[] =>
  path([[cx - w, cy - h, z], [cx + w, cy - h, z], [cx + w, cy + h, z], [cx - w, cy + h, z], [cx - w, cy - h, z]], n)

const turnY = (wire: Wire, angle: number): Wire =>
  wire.map((l) => l.map(([x, y, z]) => [x * Math.cos(angle) + z * Math.sin(angle), y, z * Math.cos(angle) - x * Math.sin(angle)]))

function aperture(): Wire {
  const out: Wire = [circle(1, -0.12, 0, 0, 72), circle(1, 0.12, 0, 0, 72), circle(0.92, 0, 0, 0, 72)]
  const r = 0.36
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3
    // Chaque arête longe l'hexagone puis continue jusqu'à la bague.
    const p: Point = [Math.cos(a) * r, Math.sin(a) * r, 0]
    const q: Point = [Math.cos(a + Math.PI / 3) * r, Math.sin(a + Math.PI / 3) * r, 0]
    const d = [q[0] - p[0], q[1] - p[1]]
    for (const z of [-0.05, 0.05]) out.push(line([p[0], p[1], z], [p[0] + d[0] * 2.05, p[1] + d[1] * 2.05, z], 18))
  }
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12
    out.push([[Math.cos(a), Math.sin(a), -0.12], [Math.cos(a), Math.sin(a), 0.12]])
  }
  return out
}

function film(): Wire {
  const out: Wire = []
  for (const z of [-0.16, 0.16]) {
    out.push(circle(0.92, z, 0, 0, 72), circle(0.14, z, 0, 0, 18))
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 + 0.3
      out.push(circle(0.22, z, Math.cos(a) * 0.54, Math.sin(a) * 0.54, 22))
    }
  }
  // La pellicule qui se déroule.
  const strip = (z: number): Point[] =>
    Array.from({ length: 34 }, (_, i) => [i * 0.045 - 0.05, -0.92 + Math.sin(i * 0.28) * 0.09, z])
  const [a, b] = [strip(-0.16), strip(0.16)]
  out.push(a, b)
  a.forEach((p, i) => i % 2 === 0 && out.push([p, b[i]]))
  return out
}

function cup(): Wire {
  const profile: [number, number][] = [
    [0.56, 0.85], [0.57, 0.6], [0.54, 0.35], [0.45, 0.1], [0.28, -0.1], [0.1, -0.22], [0.07, -0.45], [0.14, -0.56], [0.36, -0.62], [0.36, -0.86],
  ]
  const out: Wire = profile.map(([r, y]) => circle(r, 0, 0, 0, 36).map(([x, z]) => [x, y, z]))
  for (let i = 0; i < 18; i++) {
    const a = (i * Math.PI) / 9
    out.push(profile.map(([r, y]) => [Math.cos(a) * r, y, Math.sin(a) * r]))
  }
  for (const s of [-1, 1])
    for (const r of [0.27, 0.34])
      out.push(circle(r, 0, 0, 0, 22, -Math.PI / 2, Math.PI / 2).map(([x, y]) => [s * (0.5 + x * 1.15), 0.42 + y, 0]))
  return out
}

function book(): Wire {
  const out: Wire = []
  const page = (s: number, lift: number, y: number): Point[] =>
    Array.from({ length: 15 }, (_, i) => {
      const u = i / 14
      return [s * u * 0.98, y, Math.sin(u * Math.PI * 0.86) * lift - 0.1]
    })
  for (const s of [-1, 1])
    for (const lift of [0.1, 0.24, 0.4]) {
      const top = page(s, lift, 0.66)
      const low = page(s, lift, -0.66)
      out.push(top, low, line(top[14], low[14], 14))
      if (lift === 0.4) for (let k = 1; k < 8; k++) out.push(page(s, lift, 0.66 - k * 0.165).slice(2, k % 3 === 0 ? 9 : 13))
    }
  out.push(line([0, 0.66, -0.1], [0, -0.66, -0.1], 14))
  return out
}

function globe(): Wire {
  const out: Wire = []
  for (let i = 1; i < 9; i++) {
    const a = (i * Math.PI) / 9
    out.push(circle(Math.sin(a) * 0.82, 0, 0, 0, 40).map(([x, z]) => [x, Math.cos(a) * 0.82, z]))
  }
  for (let i = 0; i < 9; i++) out.push(...turnY([circle(0.82, 0, 0, 0, 44)], (i * Math.PI) / 9))
  for (const r of [1.08, 1.16]) out.push(circle(r, 0, 0, 0, 80).map(([x, z]) => [x, x * 0.32, z]))
  return out
}

function plane(): Wire {
  const nose: Point = [1, 0.12, 0]
  const tail: Point = [-0.75, 0, 0]
  const keel: Point = [-0.62, -0.42, 0]
  const out: Wire = [line(nose, tail, 20), line(nose, keel, 20), line(tail, keel, 8)]
  for (const s of [-1, 1]) {
    const wing: Point = [-0.95, 0.24, s * 0.86]
    const fold: Point = [-0.75, 0.02, s * 0.14]
    out.push(line(nose, wing, 24), line(wing, fold, 12), line(nose, fold, 20), line(fold, keel, 8))
    for (let i = 1; i < 8; i++) {
      const u = i / 8
      const on = (p: Point): Point => p.map((v, k) => nose[k] + (v - nose[k]) * u) as Point
      out.push(line(on(wing), on(fold), 7))
    }
  }
  // La trace du vol.
  out.push(Array.from({ length: 30 }, (_, i) => [-0.85 - i * 0.02 + Math.sin(i * 0.3) * 0.12, -0.45 - i * 0.02, Math.cos(i * 0.3) * 0.2]))
  return out
}

function badge(): Wire {
  const out: Wire = []
  for (const z of [-0.04, 0.04]) out.push(rect(0.62, 0.86, z, 0, -0.1, 14))
  out.push(circle(0.24, 0.05, 0, 0.22, 34), circle(0.38, 0.05, 0, -0.42, 26, 0.12, Math.PI - 0.12), line([-0.37, -0.375, 0.05], [0.37, -0.375, 0.05], 14))
  out.push(line([-0.4, -0.58, 0.05], [0.4, -0.58, 0.05], 14), line([-0.26, -0.74, 0.05], [0.26, -0.74, 0.05], 10))
  out.push(rect(0.14, 0.035, 0.05, 0, 0.65, 4))
  for (const s of [-1, 1]) out.push(path([[s * 0.05, 0.66, 0], [s * 0.42, 1.15, -0.25]], 12))
  return out
}

function camera(): Wire {
  const out: Wire = []
  for (const z of [-0.26, 0, 0.26]) {
    out.push(rect(0.95, 0.55, z, 0, -0.1, 14))
    out.push(path([[-0.34, 0.45, z], [-0.2, 0.74, z], [0.2, 0.74, z], [0.34, 0.45, z]], 6))
  }
  for (const [x, y] of [[-0.95, -0.65], [0.95, -0.65], [0.95, 0.45], [-0.95, 0.45], [-0.2, 0.74], [0.2, 0.74]])
    out.push(line([x, y, -0.26], [x, y, 0.26], 6))
  const rings: [number, number][] = [[0.5, 0.26], [0.5, 0.46], [0.46, 0.5], [0.46, 0.78], [0.38, 0.8], [0.22, 0.66]]
  for (const [r, z] of rings) out.push(circle(r, z, 0, -0.1, 40))
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 10
    out.push(rings.slice(0, 5).map(([r, z]) => [Math.cos(a) * r, Math.sin(a) * r - 0.1, z]))
  }
  out.push(circle(0.12, 0, 0, 0, 16).map(([x, z]) => [x + 0.68, 0.52, z]))
  return out
}

function frames(): Wire {
  const sizes = [[0.26, 0.36], [0.4, 0.27], [0.3, 0.4], [0.4, 0.27], [0.26, 0.36]]
  return sizes.flatMap(([w, h], i) => {
    const wall = (wire: Wire) => wire.map((l) => l.map(([x, y, z]) => [x, y, z - 1.15] as Point))
    return turnY(wall([rect(w, h, 0), rect(w * 0.86, h * 0.86, 0.03), line([-w * 0.86, -h * 0.3, 0.03], [-w * 0.2, h * 0.3, 0.03], 7), line([-w * 0.2, h * 0.3, 0.03], [w * 0.86, -h * 0.6, 0.03], 9)]), (i - 2) * 0.66)
      .map((l) => l.map(([x, y, z]) => [x, y, z + 0.6] as Point))
  })
}

export const wireShapes: Record<WireShape, () => Wire> = { aperture, film, cup, book, globe, plane, badge, camera, frames }
