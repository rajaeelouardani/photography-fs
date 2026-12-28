/** Retouches calculées pixel par pixel, pour la page du cours et pour son PDF. */

export type Theme = "none" | "hdr" | "vintage" | "mono" | "sepia" | "matte" | "highkey" | "lowkey" | "split" | "cross" | "lomo" | "selective"
export const themes: Theme[] = ["none", "hdr", "vintage", "mono", "sepia", "matte", "highkey", "lowkey", "split", "cross", "lomo", "selective"]

/** Curseurs, de -100 à 100 ; 0 ne change rien. */
export type Adjustments = { exposure: number; contrast: number; warmth: number; saturation: number; vignette: number }
export const neutral: Adjustments = { exposure: 0, contrast: 0, warmth: 0, saturation: 0, vignette: 0 }

type RGB = [number, number, number]
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const mix = (a: number, b: number, k: number) => a + (b - a) * k
const contrast = (v: number, k: number) => (v - 0.5) * k + 0.5
/** Courbe en S : assombrit les ombres et éclaircit les hautes lumières. */
const curve = (v: number, k: number) => mix(v, v * v * (3 - 2 * v), k)

function saturate(c: RGB, k: number) {
  const l = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]
  c[0] = l + (c[0] - l) * k
  c[1] = l + (c[1] - l) * k
  c[2] = l + (c[2] - l) * k
  return l
}

/** `base` est la luminosité moyenne autour du pixel, `edge` sa distance au centre (0 à 1). */
function look(theme: Theme, c: RGB, base: number, edge: number, grain: number) {
  const l = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]
  switch (theme) {
    case "hdr": {
      const local = l + (l - base) * 0.3
      const open = local + (0.5 - base) * 0.5
      const gain = clamp(open) / Math.max(l, 0.02)
      for (let i = 0; i < 3; i++) c[i] = c[i] * Math.min(gain, 3.2)
      saturate(c, 1.22)
      break
    }
    case "vintage":
      saturate(c, 0.62)
      c[0] = mix(0.13, 0.98, c[0]) + 0.035
      c[1] = mix(0.1, 0.92, c[1]) + 0.01
      c[2] = mix(0.14, 0.76, c[2])
      for (let i = 0; i < 3; i++) c[i] = c[i] * (1 - edge * edge * 0.34) + grain * 0.07
      break
    case "mono": {
      const v = curve(clamp(0.4 * c[0] + 0.45 * c[1] + 0.15 * c[2]), 0.85)
      c[0] = c[1] = c[2] = v
      break
    }
    case "sepia": {
      const v = curve(l, 0.25)
      c[0] = v * 1.07 + 0.05
      c[1] = v * 0.86 + 0.03
      c[2] = v * 0.62 + 0.015
      break
    }
    case "matte":
      saturate(c, 0.76)
      for (let i = 0; i < 3; i++) c[i] = mix(0.17, 0.87, c[i])
      c[2] += 0.012
      break
    case "highkey":
      saturate(c, 0.72)
      for (let i = 0; i < 3; i++) c[i] = mix(0.26, 1.08, Math.pow(clamp(c[i]), 0.58))
      break
    case "lowkey":
      saturate(c, 0.8)
      for (let i = 0; i < 3; i++) c[i] = Math.pow(clamp(c[i]), 1.75) * 0.95 * (1 - edge * edge * 0.62)
      break
    case "split": {
      const v = curve(l, 0.4)
      const k = v * v * (3 - 2 * v)
      const tint: RGB = [mix(0.05, 1.05, k) * mix(0.55, 1, v), mix(0.3, 0.86, k) * mix(0.7, 1, v), mix(0.46, 0.55, k) * mix(0.9, 1, v)]
      for (let i = 0; i < 3; i++) c[i] = mix(c[i], mix(tint[i] * (0.25 + v), v, 0.35), 0.72)
      break
    }
    case "cross":
      c[0] = curve(clamp(c[0]), 1) * 1.06
      c[1] = curve(clamp(c[1]), 0.7) * 1.03 + 0.02
      c[2] = mix(0.24, 0.72, c[2])
      saturate(c, 1.28)
      break
    case "lomo":
      for (let i = 0; i < 3; i++) c[i] = curve(clamp(c[i]), 1)
      saturate(c, 1.5)
      c[0] += 0.03
      for (let i = 0; i < 3; i++) c[i] *= 1.12 - Math.pow(edge, 2.2) * 0.95
      break
    case "selective": {
      // Seuls les rouges et les oranges gardent leur couleur.
      const max = Math.max(c[0], c[1], c[2])
      const min = Math.min(c[0], c[1], c[2])
      const chroma = max - min
      const warm = c[0] === max ? 1 - clamp(((c[1] - c[2]) / Math.max(chroma, 0.001) - 0.62) / 0.18) : 0
      saturate(c, warm * clamp((chroma / Math.max(max, 0.05) - 0.42) / 0.16) * 1.15)
      break
    }
  }
}

/** Renvoie l'image retouchée ; `source` n'est pas modifiée. */
export function retouch(source: ImageData, theme: Theme, adjust: Adjustments) {
  const { width, height, data } = source
  const out = new ImageData(width, height)
  const base = theme === "hdr" ? surroundings(source) : null
  const gain = 2 ** (adjust.exposure / 55)
  const k = adjust.contrast < 0 ? 1 + adjust.contrast / 160 : 1 + adjust.contrast / 90
  const warm = adjust.warmth / 520
  const colour = 1 + adjust.saturation / 100
  const vignette = adjust.vignette / 100
  const c: RGB = [0, 0, 0]
  let seed = 9
  for (let y = 0; y < height; y++) {
    const v = (y / height) * 2 - 1
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      const u = (x / width) * 2 - 1
      const edge = Math.sqrt((u * u + v * v) / 2)
      seed = (seed * 16807) % 2147483647
      c[0] = data[i] / 255
      c[1] = data[i + 1] / 255
      c[2] = data[i + 2] / 255
      look(theme, c, base ? base[y * width + x] : 0, edge, seed / 2147483647 - 0.5)
      const shade = 1 - edge * edge * vignette
      c[0] = contrast(c[0] * gain * (1 + warm), k) * shade
      c[1] = contrast(c[1] * gain, k) * shade
      c[2] = contrast(c[2] * gain * (1 - warm), k) * shade
      saturate(c, colour)
      // Le tableau d'une ImageData borne lui-même les valeurs entre 0 et 255.
      out.data[i] = c[0] * 255
      out.data[i + 1] = c[1] * 255
      out.data[i + 2] = c[2] * 255
      out.data[i + 3] = 255
    }
  }
  return out
}

/** Luminosité moyenne autour de chaque pixel : grille grossière, puis interpolation. */
function surroundings({ width, height, data }: ImageData) {
  const cell = Math.max(8, Math.round(width / 14))
  const w = Math.ceil(width / cell) + 1
  const h = Math.ceil(height / cell) + 1
  const sum = new Float32Array(w * h)
  const n = new Float32Array(w * h)
  for (let y = 0; y < height; y += 2)
    for (let x = 0; x < width; x += 2) {
      const i = (y * width + x) * 4
      const at = Math.round(y / cell) * w + Math.round(x / cell)
      sum[at] += (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255
      n[at]++
    }
  for (let i = 0; i < sum.length; i++) sum[i] = n[i] ? sum[i] / n[i] : 0.5
  const out = new Float32Array(width * height)
  for (let y = 0; y < height; y++) {
    const gy = Math.min(h - 1.001, y / cell)
    const y0 = Math.floor(gy)
    for (let x = 0; x < width; x++) {
      const gx = Math.min(w - 1.001, x / cell)
      const x0 = Math.floor(gx)
      const a = mix(sum[y0 * w + x0], sum[y0 * w + x0 + 1], gx - x0)
      const b = mix(sum[(y0 + 1) * w + x0], sum[(y0 + 1) * w + x0 + 1], gx - x0)
      out[y * width + x] = mix(a, b, gy - y0)
    }
  }
  return out
}
