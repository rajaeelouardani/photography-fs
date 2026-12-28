import * as THREE from "three"

/**
 * Un appareil photo simulé : chaque image est la moyenne de nombreux rendus, pris à des instants
 * différents de la pose et depuis des points différents de l'ouverture. Le flou de profondeur,
 * le filé et le bougé viennent donc des mêmes causes que dans un vrai boîtier.
 * Unités : le mètre et la seconde.
 */

export type SceneId = "portrait" | "sport" | "night" | "trio"

export type PhotoSettings = {
  scene: SceneId
  /** Nombre f. */
  aperture: number
  /** Temps de pose, en secondes. */
  shutter: number
  iso: number
  /** Focale en millimètres, pour un capteur 24 × 36. */
  focal: number
  /** Distance de mise au point, en mètres. */
  focus: number
  tripod: boolean
}

type Case = Pick<PhotoSettings, "aperture" | "shutter" | "iso" | "focal" | "focus" | "tripod">

/** Les cas pratiques du cours ; chacun est aussi l'exposition juste de sa scène. */
export const cases: Record<SceneId, Case> = {
  portrait: { aperture: 2.8, shutter: 1 / 250, iso: 100, focal: 135, focus: 3.5, tripod: false },
  sport: { aperture: 5.6, shutter: 1 / 1000, iso: 200, focal: 70, focus: 6.4, tripod: false },
  night: { aperture: 16, shutter: 10, iso: 800, focal: 32, focus: 9, tripod: true },
  trio: { aperture: 2.8, shutter: 1 / 250, iso: 100, focal: 50, focus: 4.5, tripod: true },
}

const light = (s: Pick<PhotoSettings, "aperture" | "shutter" | "iso">) => Math.log2((s.shutter * s.iso) / 100 / s.aperture ** 2)

/** Écart avec l'exposition juste, en valeurs de lumination. */
export const exposureError = (s: PhotoSettings) => light(s) - light(cases[s.scene])

const SAMPLES = 144
const PER_FRAME = 4

type Mover = { object: THREE.Object3D; speed: number; at: number; lights?: { mesh: THREE.Mesh; size: number }[] }
type World = { scene: THREE.Scene; movers: Mover[]; sway: THREE.Object3D[]; height: number; pitch: number }

const material = (color: string, roughness = 0.85) => new THREE.MeshStandardMaterial({ color, roughness })
const glow = (color: string, intensity: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity) })

function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, shadow = true) {
  const mesh = new THREE.Mesh(geometry, mat)
  mesh.position.set(x, y, z)
  mesh.castShadow = shadow
  mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

/** Suite pseudo-aléatoire fixe : le décor est le même à chaque visite. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

export function mannequin(coat: string) {
  const g = new THREE.Group()
  const clay = material("#d9d4cc", 0.7)
  const cloth = material(coat, 0.95)
  const head = add(g, new THREE.SphereGeometry(0.115, 40, 32), clay, 0, 1.62, 0)
  head.scale.set(0.86, 1.18, 0.98)
  add(g, new THREE.SphereGeometry(0.021, 16, 12), clay, 0, 1.605, 0.112).scale.set(0.75, 1.35, 1)
  add(g, new THREE.CylinderGeometry(0.052, 0.062, 0.16, 24), clay, 0, 1.46, 0)
  const dark = material("#0c0c0d", 0.6)
  const cap = add(g, new THREE.SphereGeometry(0.123, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.46), dark, 0, 1.655, -0.006)
  cap.scale.set(0.9, 0.95, 1.02)
  const peak = add(g, new THREE.CylinderGeometry(0.085, 0.085, 0.012, 32, 1, false, -Math.PI / 2, Math.PI), dark, 0, 1.672, 0.085)
  peak.rotation.x = 0.16
  add(g, new THREE.TorusGeometry(0.075, 0.032, 14, 32), material("#b32020", 0.95), 0, 1.415, 0.005).rotation.x = Math.PI / 2
  const chest = add(g, new THREE.CapsuleGeometry(0.17, 0.42, 10, 28), cloth, 0, 1.1, 0)
  chest.scale.set(1.18, 1, 0.78)
  for (const s of [-1, 1]) {
    const arm = add(g, new THREE.CapsuleGeometry(0.058, 0.5, 8, 18), cloth, s * 0.245, 1.06, 0.01)
    arm.rotation.z = s * 0.13
    add(g, new THREE.CapsuleGeometry(0.075, 0.7, 8, 18), dark, s * 0.09, 0.42, 0)
  }
  // Un appareil en bandoulière.
  const box = add(g, new THREE.BoxGeometry(0.13, 0.085, 0.06), dark, 0, 1.12, 0.165)
  box.rotation.x = -0.05
  add(g, new THREE.CylinderGeometry(0.034, 0.034, 0.06, 24), material("#2a2a2c", 0.35), 0, 1.12, 0.215).rotation.x = Math.PI / 2
  for (const s of [-1, 1]) {
    const strap = add(g, new THREE.BoxGeometry(0.014, 0.31, 0.006), dark, s * 0.075, 1.285, 0.137)
    strap.rotation.z = -s * 0.09
    strap.rotation.x = -0.12
  }
  return g
}

function kart(color: string) {
  const g = new THREE.Group()
  const body = material(color, 0.35)
  const dark = material("#111113", 0.6)
  add(g, new THREE.BoxGeometry(1.5, 0.08, 0.62), dark, 0, 0.16, 0)
  for (const s of [-1, 1]) add(g, new THREE.BoxGeometry(0.95, 0.17, 0.18), body, 0, 0.25, s * 0.47)
  const nose = add(g, new THREE.BoxGeometry(0.42, 0.17, 0.95), body, 0.88, 0.23, 0)
  nose.rotation.z = -0.16
  add(g, new THREE.BoxGeometry(0.16, 0.2, 1), body, -0.86, 0.26, 0)
  for (const x of [-0.6, 0.68]) for (const s of [-1, 1]) add(g, new THREE.CylinderGeometry(0.17, 0.17, 0.17, 28), dark, x, 0.17, s * 0.62).rotation.x = Math.PI / 2
  const seat = add(g, new THREE.BoxGeometry(0.1, 0.5, 0.42), dark, -0.38, 0.45, 0)
  seat.rotation.z = 0.22
  const suit = material("#f1f1f1", 0.8)
  const torso = add(g, new THREE.CapsuleGeometry(0.17, 0.32, 8, 20), suit, -0.2, 0.62, 0)
  torso.rotation.z = 0.2
  for (const s of [-1, 1]) {
    const arm = add(g, new THREE.CapsuleGeometry(0.05, 0.42, 6, 14), suit, 0.06, 0.7, s * 0.19)
    arm.rotation.z = 1.25
    const leg = add(g, new THREE.CapsuleGeometry(0.07, 0.5, 6, 14), suit, 0.26, 0.36, s * 0.13)
    leg.rotation.z = 1.4
  }
  add(g, new THREE.TorusGeometry(0.13, 0.018, 10, 28), dark, 0.3, 0.62, 0).rotation.y = Math.PI / 2
  add(g, new THREE.SphereGeometry(0.17, 32, 24), body, -0.25, 1.02, 0)
  add(g, new THREE.SphereGeometry(0.172, 32, 12, 0, Math.PI * 2, Math.PI * 0.38, Math.PI * 0.22), dark, -0.24, 1.02, 0)
  // Plaque de numéro, tournée vers l'appareil.
  add(g, new THREE.CylinderGeometry(0.12, 0.12, 0.02, 28), material("#f4c81f", 0.5), 0.02, 0.36, 0.565).rotation.x = Math.PI / 2
  return g
}

function car(color: string, direction: 1 | -1) {
  const g = new THREE.Group()
  const body = material(color, 0.4)
  add(g, new THREE.BoxGeometry(4.1, 0.6, 1.7), body, 0, 0.62, 0)
  add(g, new THREE.BoxGeometry(2.1, 0.5, 1.5), material("#0a0a0c", 0.25), -0.15 * direction, 1.12, 0)
  const lights: Mover["lights"] = []
  for (const s of [-1, 1]) {
    for (const [x, tint, power] of [
      [2.07 * direction, "#fff1d8", 520],
      [-2.07 * direction, "#ff1a10", 300],
    ] as const) {
      const mesh = add(g, new THREE.BoxGeometry(1, 0.09, 0.16), glow(tint, power), x, 0.72, s * 0.62, false)
      lights.push({ mesh, size: 0.1 })
    }
  }
  return { g, lights }
}

function sky(top: string, low: string) {
  const canvas = document.createElement("canvas")
  canvas.width = 4
  canvas.height = 256
  const c = canvas.getContext("2d")!
  const g = c.createLinearGradient(0, 0, 0, 256)
  g.addColorStop(0, top)
  g.addColorStop(0.62, low)
  c.fillStyle = g
  c.fillRect(0, 0, 4, 256)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export function build(id: SceneId): World {
  const scene = new THREE.Scene()
  const night = id === "night"
  const random = seeded(id === "sport" ? 41 : 17)
  scene.background = night ? sky("#05070f", "#1b2032") : id === "sport" ? sky("#6fa3d6", "#dbe8f2") : sky("#8fa9c2", "#f0dcc4")
  scene.add(new THREE.HemisphereLight(night ? "#34406a" : "#dfeaf7", night ? "#141210" : "#8a7d6c", night ? 0.5 : 1.5))
  const sun = new THREE.DirectionalLight(night ? "#5d6fa8" : "#ffe9cc", night ? 0.25 : id === "sport" ? 2.6 : 2.1)
  sun.position.set(id === "sport" ? 5 : -6, 8, 6)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.camera.left = -9
  sun.shadow.camera.right = 9
  sun.shadow.camera.top = 9
  sun.shadow.camera.bottom = -9
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.02
  sun.target.position.set(0, 0, -5)
  scene.add(sun, sun.target)

  const flat = (color: string, w: number, d: number, y: number, z: number) => {
    const m = add(scene, new THREE.PlaneGeometry(w, d), material(color, 1), 0, y, z, false)
    m.rotation.x = -Math.PI / 2
  }
  flat(id === "sport" ? "#6f8a4a" : "#a49a8c", 240, 160, 0, -40)
  flat("#3a3b3f", 240, id === "sport" ? 7 : 8, 0.01, id === "sport" ? -7 : -10)

  if (id === "sport") {
    for (let x = -30; x <= 30; x += 1.1) {
      add(scene, new THREE.BoxGeometry(1.06, 0.12, 0.45), material(Math.round(x / 1.1) % 2 ? "#f2f2f2" : "#c22222"), x, 0.05, -10.8)
      const tyres = add(scene, new THREE.CylinderGeometry(0.42, 0.42, 0.62, 18), material("#161618"), x, 0.32, -12.4)
      if (Math.round(x / 1.1) % 3 === 0) tyres.material = material("#e8e8e8")
    }
  } else {
    for (let x = -40; x <= 40; x += 3) add(scene, new THREE.BoxGeometry(1.4, 0.01, 0.13), material("#e9e6df"), x, 0.02, -10, false)
    const lit = glow("#ffcf8a", night ? 2.6 : 1.2)
    const unlit = material("#4b5563", 0.3)
    for (let i = 0; i < 11; i++) {
      const w = 7 + random() * 4
      const h = 9 + random() * 13
      const x = -48 + i * 9.6
      const tone = ["#b9a48c", "#8f8579", "#c4b5a0", "#77706a"][i % 4]
      add(scene, new THREE.BoxGeometry(w, h, 6), material(tone), x, h / 2, -34, false)
      for (let r = 1.6; r < h - 1; r += 2) for (let c = -w / 2 + 1; c < w / 2 - 0.6; c += 1.6) add(scene, new THREE.PlaneGeometry(0.8, 1.15), random() < (night ? 0.5 : 0.2) ? lit : unlit, x + c, r, -30.98, false)
    }
  }

  const trunk = material("#5c4a38")
  for (let i = 0; i < 12; i++) {
    const x = -30 + i * 5.4 + random() * 2.4
    const z = -16 - random() * 7
    add(scene, new THREE.CylinderGeometry(0.12, 0.18, 2.4, 10), trunk, x, 1.2, z)
    const leaves = material(["#4f6b3a", "#5f7a41", "#3f5a35"][i % 3], 1)
    for (let k = 0; k < 4; k++) {
      const s = add(scene, new THREE.IcosahedronGeometry(0.8 + random() * 0.55, 1), leaves, x + (random() - 0.5) * 1.5, 2.7 + random() * 1.4, z + (random() - 0.5) * 1.2)
      s.rotation.set(random() * 3, random() * 3, 0)
    }
  }

  if (id !== "sport") {
    const pole = material("#1d1d20", 0.5)
    for (let x = -22; x <= 22; x += 5.5) {
      add(scene, new THREE.CylinderGeometry(0.05, 0.07, 4.2, 12), pole, x, 2.1, -14.6)
      add(scene, new THREE.SphereGeometry(0.17, 20, 16), glow("#ffd9a0", night ? 60 : 9), x, 4.25, -14.6, false)
      if (night) {
        const lamp = new THREE.PointLight("#ffc37a", 26, 13, 1.8)
        lamp.position.set(x, 4, -14)
        if (Math.abs(x) < 12) scene.add(lamp)
      }
    }
    // Guirlande : de petits points lumineux qui deviennent des hexagones dans le flou.
    if (!night)
      for (let i = 0; i < 34; i++) {
        const x = -8 + i * 0.5
        add(scene, new THREE.SphereGeometry(0.035, 10, 8), glow(["#ffe2b0", "#ffd28a", "#fff4de"][i % 3], 42), x, 2.55 - Math.abs(Math.sin(i * 0.39)) * 0.45, -8.4, false)
      }
  }

  const movers: Mover[] = []
  const sway: THREE.Object3D[] = []
  let height = 1.55
  let pitch = 0
  if (id === "portrait") {
    const who = mannequin("#2d3440")
    who.position.set(0.07, 0, -3.6)
    who.rotation.y = -0.32
    scene.add(who)
    sway.push(who)
    height = 1.52
  } else if (id === "trio") {
    for (const [x, z, turn, coat] of [
      [-0.52, -2, 0.35, "#74685a"],
      [0, -4.5, 0, "#2d3440"],
      [1.15, -10, -0.25, "#8d8f94"],
    ] as const) {
      const who = mannequin(coat)
      who.position.set(x, 0, z)
      who.rotation.y = turn
      scene.add(who)
    }
    height = 1.45
  } else if (id === "sport") {
    const a = kart("#e2571c")
    a.position.z = -6.4
    const b = kart("#ececec")
    b.position.z = -9
    scene.add(a, b)
    movers.push({ object: a, speed: 14, at: 0.1 }, { object: b, speed: 13, at: -3.1 })
    height = 1.05
    pitch = -0.075
  } else {
    for (const [z, direction, at, color] of [
      [-8.2, 1, 1.5, "#8c8f96"],
      [-8.2, 1, -13, "#5a2020"],
      [-11.8, -1, -3, "#30343c"],
      [-11.8, -1, 12, "#9a9a9a"],
    ] as const) {
      const { g, lights } = car(color, direction)
      g.position.z = z
      scene.add(g)
      movers.push({ object: g, speed: 9 * direction, at, lights })
    }
    height = 2.4
    pitch = -0.02
  }
  return { scene, movers, sway, height, pitch }
}

/** Suite de Halton : des points bien répartis dès les premiers échantillons. */
function halton(index: number, base: number) {
  let [f, r, i] = [1, 0, index]
  while (i > 0) {
    f /= base
    r += f * (i % base)
    i = Math.floor(i / base)
  }
  return r
}

/** Point dans un hexagone de rayon 1 : le diaphragme a six lames. */
function hexagon(u: number, v: number): [number, number] {
  const side = Math.floor(u * 6)
  const a = Math.sqrt(u * 6 - side)
  const angle = (k: number) => (k * Math.PI) / 3
  const [x1, y1, x2, y2] = [Math.cos(angle(side)), Math.sin(angle(side)), Math.cos(angle(side + 1)), Math.sin(angle(side + 1))]
  return [a * (x1 * (1 - v) + x2 * v), a * (y1 * (1 - v) + y2 * v)]
}

export class PhotoEngine {
  private renderer: THREE.WebGLRenderer
  private worlds = new Map<SceneId, World>()
  private camera = new THREE.PerspectiveCamera()
  private sample: THREE.WebGLRenderTarget
  private sum: THREE.WebGLRenderTarget
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2))
  private quadScene = new THREE.Scene()
  private flatCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private blend = new THREE.ShaderMaterial({
    uniforms: { map: { value: null }, weight: { value: 1 } },
    vertexShader: "varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0., 1.); }",
    fragmentShader: "uniform sampler2D map; uniform float weight; varying vec2 p; void main(){ gl_FragColor = vec4(min(texture2D(map, p).rgb, vec3(4000.)), weight); }",
    transparent: true,
    depthTest: false,
    depthWrite: false,
  })
  private develop = new THREE.ShaderMaterial({
    uniforms: { map: { value: null }, gain: { value: 1 }, noise: { value: 0 }, size: { value: new THREE.Vector2() } },
    vertexShader: "varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0., 1.); }",
    fragmentShader: `
      uniform sampler2D map; uniform float gain, noise; uniform vec2 size; varying vec2 p;
      float hash(vec2 v){ vec3 q = fract(vec3(v.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float bell(vec2 v){ return hash(v) + hash(v + 71.7) + hash(v + 191.3) - 1.5; }
      void main(){
        vec3 c = texture2D(map, p).rgb * gain;
        // Les hautes lumières se compriment, puis saturent.
        c = mix(c, .75 + .25 * (1. - exp(-(c - .75) * 2.6)), step(.75, c));
        c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
        vec2 cell = floor(p * size / 1.5);
        float dark = 1.25 - dot(c, vec3(.33));
        c += noise * dark * (.75 * bell(cell) + .5 * vec3(bell(cell + 13.), bell(cell + 37.), bell(cell + 59.)));
        gl_FragColor = vec4(c, 1.);
      }`,
    depthTest: false,
    depthWrite: false,
  })
  private settings: PhotoSettings
  private count = 0
  private frame = 0
  private visible = true

  constructor(canvas: HTMLCanvasElement, settings: PhotoSettings) {
    this.settings = settings
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: true })
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.autoClear = false
    const options = { type: THREE.HalfFloatType, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter }
    this.sample = new THREE.WebGLRenderTarget(2, 2, options)
    this.sum = new THREE.WebGLRenderTarget(2, 2, { ...options, depthBuffer: false })
    this.quadScene.add(this.quad)
    this.quad.frustumCulled = false
  }

  resize(width: number, height: number) {
    this.renderer.setSize(width, height, false)
    this.sample.setSize(width, height)
    this.sum.setSize(width, height)
    this.restart()
  }

  set(settings: PhotoSettings) {
    this.settings = settings
    this.restart()
  }

  show(visible: boolean) {
    this.visible = visible
    this.queue()
  }

  dispose() {
    cancelAnimationFrame(this.frame)
    this.visible = false
    this.sample.dispose()
    this.sum.dispose()
    this.blend.dispose()
    this.develop.dispose()
    this.quad.geometry.dispose()
    for (const { scene } of this.worlds.values())
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return
        o.geometry.dispose()
        ;(o.material as THREE.Material).dispose()
      })
    this.renderer.dispose()
  }

  private restart() {
    this.count = 0
    this.queue()
  }

  private queue() {
    cancelAnimationFrame(this.frame)
    if (this.visible && this.count < SAMPLES) this.frame = requestAnimationFrame(() => this.step())
  }

  private step() {
    const s = this.settings
    let world = this.worlds.get(s.scene)
    if (!world) this.worlds.set(s.scene, (world = build(s.scene)))
    for (let i = 0; i < PER_FRAME; i++) this.expose(world, s)

    this.quad.material = this.develop
    this.develop.uniforms.map.value = this.sum.texture
    this.develop.uniforms.gain.value = 2 ** exposureError(s)
    this.develop.uniforms.noise.value = 0.0085 * Math.sqrt(s.iso / 100)
    this.renderer.setRenderTarget(null)
    this.renderer.getDrawingBufferSize(this.develop.uniforms.size.value)
    this.renderer.render(this.quadScene, this.flatCamera)
    this.queue()
  }

  /** Un échantillon : un instant de la pose, un point de l'ouverture. */
  private expose(world: World, s: PhotoSettings) {
    const n = this.count++
    const [u, v, w] = [halton(n + 1, 2), halton(n + 1, 3), halton(n + 1, 5)]
    const time = (((n * 89) % SAMPLES) + (world.movers.some((m) => m.lights) ? 0.5 : w)) / SAMPLES - 0.5
    const seconds = time * s.shutter

    for (const m of world.movers) {
      m.object.position.x = m.at + m.speed * seconds
      // Chaque échantillon dessine le bout de traînée qui lui revient, sinon la lumière serait en pointillés.
      const travel = (Math.abs(m.speed) * s.shutter) / SAMPLES
      for (const { mesh, size } of m.lights ?? []) {
        mesh.scale.x = size + travel
        // Vers l'extérieur du véhicule, pour que la carrosserie ne la cache pas.
        mesh.position.x = Math.sign(mesh.position.x) * (2.05 + (size + travel) / 2)
        const mat = mesh.material as THREE.MeshBasicMaterial
        mat.userData.color ??= mat.color.clone()
        mat.color.copy(mat.userData.color).multiplyScalar(size / (size + travel))
      }
    }
    for (const o of world.sway) {
      o.rotation.z = Math.sin(seconds * 1.7) * 0.03
      o.rotation.y = -0.32 + Math.sin(seconds * 1.1) * 0.08
    }

    const { camera } = this
    const [ax, ay] = hexagon(u, v)
    const radius = s.focal / 1000 / s.aperture / 2
    const [dx, dy] = [ax * radius, ay * radius]
    const shake = s.tripod ? 0 : 0.0012 * Math.sqrt(Math.min(s.shutter, 2) * 60)
    camera.position.set(dx, world.height + dy, 0)
    camera.rotation.set(world.pitch + shake * (Math.sin(time * 5 + 1) + 0.4 * Math.sin(time * 13)), shake * (time * 2.4 + 0.5 * Math.sin(time * 9)), 0)

    const near = 0.2
    const { width, height } = this.sample
    const halfHeight = ((12 / s.focal) * near * Math.min(1, width / height / 1.5)) || near
    const halfWidth = (halfHeight * width) / height
    // Le plan de mise au point ne bouge pas : seuls les autres plans se décalent.
    const sx = (dx * near) / s.focus + ((halton(n + 1, 7) - 0.5) * 2 * halfWidth) / width
    const sy = (dy * near) / s.focus + ((halton(n + 1, 11) - 0.5) * 2 * halfHeight) / height
    camera.projectionMatrix.makePerspective(-halfWidth - sx, halfWidth - sx, halfHeight - sy, -halfHeight - sy, near, 160)
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()

    const { renderer } = this
    renderer.setRenderTarget(this.sample)
    renderer.clear()
    renderer.render(world.scene, camera)

    this.quad.material = this.blend
    this.blend.uniforms.map.value = this.sample.texture
    this.blend.uniforms.weight.value = 1 / (n + 1)
    renderer.setRenderTarget(this.sum)
    if (n === 0) renderer.clear()
    renderer.render(this.quadScene, this.flatCamera)
  }
}
