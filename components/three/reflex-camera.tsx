"use client"

import { useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from "react"
import { useFrame, type ThreeEvent } from "@react-three/fiber"
import { RoundedBox } from "@react-three/drei"
import * as THREE from "three"

/**
 * Reflex modélisé entièrement en code : aucun fichier 3D à télécharger.
 * L'axe optique est l'axe Z, l'avant de l'objectif regarde vers +Z.
 */

export type RigState = {
  /** Ouverture du diaphragme, de 0 (fermé) à 1 (grand ouvert). */
  iris: number
  /** Le boîtier est masqué quand la vue est entrée dans l'objectif. */
  shell: boolean
  /** Tout l'appareil est masqué quand la vue l'a traversé. */
  visible: boolean
}

type V3 = [number, number, number]

const lathe = (points: [number, number][], segments = 96) => {
  const geometry = new THREE.LatheGeometry(
    points.map(([r, z]) => new THREE.Vector2(r, z)),
    segments,
  )
  geometry.rotateX(Math.PI / 2)
  return geometry
}

function canvasTexture(width: number, height: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext("2d")!)
  const texture = new THREE.CanvasTexture(canvas)
  texture.anisotropy = 8
  return texture
}

function useMaterials() {
  const materials = useMemo(() => {
    const grain = canvasTexture(256, 256, (c) => {
      c.fillStyle = "#777"
      c.fillRect(0, 0, 256, 256)
      let seed = 7
      const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      for (let i = 0; i < 2600; i++) {
        const v = Math.floor(random() * 255)
        c.fillStyle = `rgba(${v},${v},${v},.55)`
        c.beginPath()
        c.ellipse(random() * 256, random() * 256, 2 + random() * 4, 2 + random() * 3, random() * 3, 0, 7)
        c.fill()
      }
    })
    grain.wrapS = grain.wrapT = THREE.RepeatWrapping
    grain.repeat.set(1.6, 1.6)

    const ribs = canvasTexture(64, 64, (c) => {
      c.fillStyle = "#000"
      c.fillRect(0, 0, 64, 64)
      c.fillStyle = "#fff"
      c.fillRect(10, 4, 44, 56)
    })
    ribs.wrapS = ribs.wrapT = THREE.RepeatWrapping
    ribs.repeat.set(64, 1)

    const standard = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(o)
    return {
      grain,
      ribs,
      body: standard({ color: "#17171a", roughness: 0.42, metalness: 0.35 }),
      leather: standard({ color: "#121214", roughness: 0.78, bumpMap: grain, bumpScale: 2.2 }),
      barrel: standard({ color: "#141417", roughness: 0.32, metalness: 0.5 }),
      rubber: standard({ color: "#101012", roughness: 0.7, bumpMap: ribs, bumpScale: 7 }),
      inner: standard({ color: "#09090a", roughness: 0.55, metalness: 0.3, side: THREE.DoubleSide }),
      metal: standard({ color: "#c9c9cd", roughness: 0.24, metalness: 1 }),
      gold: standard({ color: "#d9a441", roughness: 0.3, metalness: 1 }),
      red: standard({ color: "#dc2626", roughness: 0.35, metalness: 0.1 }),
      button: standard({ color: "#26262a", roughness: 0.45, metalness: 0.3 }),
      screen: new THREE.MeshPhysicalMaterial({ color: "#0b1016", roughness: 0.08, clearcoat: 1 }),
      sensor: new THREE.MeshPhysicalMaterial({
        color: "#245a63",
        roughness: 0.12,
        metalness: 0.7,
        iridescence: 1,
        iridescenceIOR: 1.8,
      }),
      mirror: standard({ color: "#f2f5f7", roughness: 0.03, metalness: 1 }),
      prism: new THREE.MeshPhysicalMaterial({
        color: "#dfeaf0",
        roughness: 0.05,
        transparent: true,
        opacity: 0.55,
        clearcoat: 1,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: "#140c24",
        roughness: 0.02,
        metalness: 0,
        transparent: true,
        opacity: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        iridescence: 1,
        iridescenceIOR: 1.6,
        depthWrite: false,
      }),
    }
  }, [])

  useEffect(
    () => () => {
      Object.values(materials).forEach((m) => m.dispose())
    },
    [materials],
  )
  return materials
}

/** Diaphragme à six lames, dessiné comme celui du logo du club. */
function useIris() {
  return useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uOpen: { value: 0.2 } },
        vertexShader: `
          varying vec2 vP;
          void main() {
            vP = uv * 2.0 - 1.0;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: `
          varying vec2 vP;
          uniform float uOpen;
          const float TAU = 6.2831853;
          void main() {
            float a = mix(0.05, 0.99, uOpen);
            float turn = uOpen * 1.3 + 0.2;
            float d[6];
            float far = -9.0;
            for (int i = 0; i < 6; i++) {
              float t = turn + float(i) * TAU / 6.0;
              d[i] = dot(vP, vec2(cos(t), sin(t))) - a;
              far = max(far, d[i]);
            }
            if (far < 0.0) discard;
            float seam = 1.0;
            float depth = 0.0;
            float tone = 0.0;
            for (int i = 0; i < 6; i++) {
              float before = i == 0 ? d[5] : d[i - 1];
              if (d[i] >= 0.0 && before < 0.0) {
                seam = min(-before, d[i]);
                depth = -before;
                tone = float(i);
              }
            }
            vec3 red = vec3(0.78, 0.045, 0.04);
            float shade = 0.58 + 0.42 * smoothstep(0.0, 0.75, depth);
            shade *= 0.9 + 0.1 * cos(tone * 2.1);
            vec3 color = red * shade;
            float w = fwidth(seam);
            color = mix(vec3(1.0, 0.93, 0.92), color, smoothstep(0.012, 0.012 + w * 1.5, seam));
            color *= 1.0 - 0.45 * smoothstep(0.7, 1.0, length(vP));
            gl_FragColor = vec4(color, 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    [],
  )
}

function Part({
  name,
  away = [0, 0, 0],
  explode,
  onSelect,
  children,
}: {
  name: string
  away?: V3
  explode?: MutableRefObject<number>
  onSelect?: (name: string) => void
  children: ReactNode
}) {
  const ref = useRef<THREE.Group>(null)
  useFrame(() => {
    if (!ref.current || !explode) return
    const e = explode.current
    ref.current.position.set(away[0] * e, away[1] * e, away[2] * e)
  })
  const handlers = onSelect
    ? {
        onClick: (e: ThreeEvent<MouseEvent>) => {
          if (e.delta > 6) return
          e.stopPropagation()
          onSelect(name)
        },
        onPointerOver: (e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation()
          document.body.style.cursor = "pointer"
        },
        onPointerOut: () => {
          document.body.style.cursor = ""
        },
      }
    : {}
  return (
    <group ref={ref} name={name} {...handlers}>
      {children}
    </group>
  )
}

/** Position d'ancrage du repère et direction d'éclatement de chaque pièce. */
export const partLayout: Record<string, { at: V3; away: V3 }> = {
  body: { at: [1.05, 0.2, 0.42], away: [0, 0, 0] },
  grip: { at: [-1.4, -0.1, 0.82], away: [-0.9, 0, 0.2] },
  lens: { at: [0.62, 0.45, 1.36], away: [0, 0, 2.1] },
  zoomRing: { at: [0, 0.82, 1.06], away: [0, 0, 1.75] },
  focusRing: { at: [0, 0.84, 1.62], away: [0, 0, 2.45] },
  lSeriesRing: { at: [-0.5, 0.7, 1.87], away: [0, 0, 2.75] },
  afMfSwitch: { at: [0.78, 0.1, 0.72], away: [0.35, 0, 2.1] },
  efMount: { at: [0.62, 0.5, 0.52], away: [0, 0, 0.75] },
  mirror: { at: [0, 0, 0.2], away: [0, 0, 1.35] },
  sensor: { at: [0, 0, -0.1], away: [0, 0, -0.95] },
  viewfinder: { at: [0, 0.95, 0.45], away: [0, 0.75, 0] },
  hotshoe: { at: [0, 1.16, -0.1], away: [0, 1.15, 0] },
  eyecup: { at: [0, 0.86, -0.66], away: [0, 0.75, -0.6] },
  modeDial: { at: [0.98, 0.86, 0], away: [0.25, 0.6, 0] },
  topLCD: { at: [-0.98, 0.72, -0.12], away: [-0.1, 0.55, 0] },
  shutterButton: { at: [-1.2, 0.76, 0.56], away: [-0.9, 0.55, 0.2] },
  articulatingLCD: { at: [0.1, -0.2, -0.56], away: [0, 0, -1.6] },
  joystick: { at: [-1.1, 0.3, -0.52], away: [-0.35, 0, -0.9] },
  battery: { at: [-1.2, -0.7, 0.35], away: [-0.9, -1.25, 0.2] },
  memorySlot: { at: [-1.6, 0.1, 0], away: [-1.1, 0, -0.5] },
}

export default function ReflexCamera({
  rig,
  explode,
  onSelect,
}: {
  rig?: MutableRefObject<RigState>
  explode?: MutableRefObject<number>
  onSelect?: (name: string) => void
}) {
  const m = useMaterials()
  const iris = useIris()
  const root = useRef<THREE.Group>(null)
  const shells = useRef<THREE.Object3D[]>([])
  const shell = (node: THREE.Object3D | null) => {
    if (node && !shells.current.includes(node)) shells.current.push(node)
  }

  const geometry = useMemo(() => {
    const rounded = (w: number, h: number, r: number) => {
      const s = new THREE.Shape()
      const x = w / 2
      const y = h / 2
      s.moveTo(-x + r, -y)
      s.lineTo(x - r, -y)
      s.quadraticCurveTo(x, -y, x, -y + r)
      s.lineTo(x, y - r)
      s.quadraticCurveTo(x, y, x - r, y)
      s.lineTo(-x + r, y)
      s.quadraticCurveTo(-x, y, -x, y - r)
      s.lineTo(-x, -y + r)
      s.quadraticCurveTo(-x, -y, -x + r, -y)
      return s
    }
    const extrude = (shape: THREE.Shape, depth: number, bevel: number) => {
      const g = new THREE.ExtrudeGeometry(shape, {
        depth: depth - bevel * 2,
        bevelSize: bevel,
        bevelThickness: bevel,
        bevelSegments: 5,
        curveSegments: 16,
      })
      g.translate(0, 0, -depth / 2 + bevel)
      return g
    }
    const hump = new THREE.Shape()
    hump.moveTo(-0.74, 0.58)
    hump.bezierCurveTo(-0.56, 0.62, -0.5, 1.06, -0.32, 1.08)
    hump.lineTo(0.32, 1.08)
    hump.bezierCurveTo(0.5, 1.06, 0.56, 0.62, 0.74, 0.58)
    hump.closePath()

    // Le repère UV de l'extrusion est en unités du monde : le grain reste régulier.
    return {
      body: extrude(rounded(2.78, 1.5, 0.22), 0.84, 0.08),
      panel: extrude(rounded(2.8, 1.02, 0.12), 0.88, 0.03),
      hump: extrude(hump, 0.98, 0.06),
      mount: lathe([[0.56, 0.4], [0.74, 0.4], [0.74, 0.52], [0.7, 0.55], [0.56, 0.55]]),
      collar: lathe([[0.74, 0.38], [0.86, 0.38], [0.84, 0.47], [0.76, 0.5]]),
      rear: lathe([[0.7, 0.55], [0.76, 0.6], [0.78, 0.66], [0.78, 0.8], [0.76, 0.83]]),
      zoom: lathe([[0.76, 0.84], [0.82, 0.86], [0.82, 1.26], [0.76, 1.28]]),
      middle: lathe([[0.76, 1.28], [0.78, 1.3], [0.78, 1.42], [0.76, 1.45]]),
      focus: lathe([[0.76, 1.46], [0.835, 1.48], [0.835, 1.78], [0.77, 1.8]]),
      redRing: lathe([[0.77, 1.83], [0.832, 1.835], [0.832, 1.885], [0.77, 1.89]]),
      front: lathe([[0.77, 1.8], [0.82, 1.82], [0.82, 1.9], [0.85, 1.94], [0.87, 2.14], [0.855, 2.175], [0.82, 2.18]]),
      inside: lathe([[0.82, 2.18], [0.79, 2.16], [0.78, 2.04], [0.6, 1.98], [0.58, 1.9], [0.54, 1.88], [0.52, 1.6], [0.47, 1.58], [0.46, 1.28]]),
      glassFront: (() => {
        const g = new THREE.SphereGeometry(1.1, 64, 24, 0, Math.PI * 2, 0, Math.asin(0.6 / 1.1))
        g.rotateX(Math.PI / 2)
        g.translate(0, 0, 1.92 - 1.1 * Math.cos(Math.asin(0.6 / 1.1)))
        return g
      })(),
      glassInner: (() => {
        const g = new THREE.SphereGeometry(0.75, 48, 20, 0, Math.PI * 2, 0, Math.asin(0.5 / 0.75))
        g.rotateX(Math.PI / 2)
        g.translate(0, 0, 1.52 - 0.75 * Math.cos(Math.asin(0.5 / 0.75)))
        return g
      })(),
    }
  }, [])

  const labels = useMemo(() => {
    const ring = canvasTexture(1024, 1024, (c) => {
      const text = "PHOTOGRAPHY CLUB FSM  •  FACULTÉ DES SCIENCES  •  MEKNÈS  •  "
      c.translate(512, 512)
      c.fillStyle = "#f4f4f5"
      c.font = "600 44px Arial, sans-serif"
      c.textAlign = "center"
      c.textBaseline = "middle"
      const chars = Array.from(text)
      const widths = chars.map((ch) => c.measureText(ch).width)
      const total = widths.reduce((a, b) => a + b, 0)
      let run = 0
      chars.forEach((ch, i) => {
        const angle = ((run + widths[i] / 2) / total) * Math.PI * 2
        run += widths[i]
        c.save()
        c.rotate(angle)
        c.fillText(ch, 0, -446)
        c.restore()
      })
    })
    const badge = canvasTexture(512, 160, (c) => {
      c.fillStyle = "#f4f4f5"
      c.font = "800 128px Arial, sans-serif"
      c.textAlign = "center"
      c.textBaseline = "middle"
      c.fillText("FSM", 256, 86)
    })
    const scale = canvasTexture(1024, 64, (c) => {
      c.fillStyle = "#f4f4f5"
      c.font = "600 34px Arial, sans-serif"
      c.textBaseline = "middle"
      ;["24", "35", "50", "70", "105"].forEach((n, i) => c.fillText(n, 60 + i * 200, 34))
    })
    const lcd = canvasTexture(512, 256, (c) => {
      c.fillStyle = "#b9c4b2"
      c.fillRect(0, 0, 512, 256)
      c.fillStyle = "#1b211b"
      c.font = "700 92px Arial, sans-serif"
      c.fillText("1/250", 28, 104)
      c.fillText("F4", 356, 104)
      c.font = "600 58px Arial, sans-serif"
      c.fillText("ISO 200", 28, 206)
      c.fillText("M", 420, 206)
    })
    const dial = canvasTexture(256, 256, (c) => {
      c.fillStyle = "#1b1b1e"
      c.fillRect(0, 0, 256, 256)
      c.translate(128, 128)
      c.fillStyle = "#f4f4f5"
      c.font = "700 34px Arial, sans-serif"
      c.textAlign = "center"
      c.textBaseline = "middle"
      ;["M", "Av", "Tv", "P", "A+", "B", "C1", "C2"].forEach((s, i) => {
        c.save()
        c.rotate((i / 8) * Math.PI * 2)
        c.fillText(s, 0, -92)
        c.restore()
      })
    })
    const all = { ring, badge, scale, lcd, dial }
    Object.values(all).forEach((t) => (t.colorSpace = THREE.SRGBColorSpace))
    return all
  }, [])

  useEffect(
    () => () => {
      Object.values(geometry).forEach((g) => g.dispose())
      Object.values(labels).forEach((t) => t.dispose())
      iris.dispose()
    },
    [geometry, labels, iris],
  )

  useFrame(() => {
    const state = rig?.current
    if (!state) return
    iris.uniforms.uOpen.value = state.iris
    if (root.current) root.current.visible = state.visible
    shells.current.forEach((s) => (s.visible = state.shell))
  })

  const part = (name: string) => ({ name, away: partLayout[name].away, explode, onSelect })
  const bodyX = -0.1

  return (
    <group ref={root}>
      <group ref={shell}>
        <Part {...part("body")}>
          <mesh geometry={geometry.body} material={m.body} position={[bodyX, -0.13, 0]} castShadow receiveShadow />
          <mesh geometry={geometry.panel} material={m.leather} position={[bodyX, -0.2, 0]} />
          {[-1.51, 1.31].map((x) => (
            <mesh key={x} position={[x, 0.4, 0]} rotation={[0, Math.PI / 2, 0]} material={m.metal}>
              <torusGeometry args={[0.07, 0.018, 10, 24]} />
            </mesh>
          ))}
          <mesh geometry={geometry.collar} material={m.body} />
          <mesh position={[0.95, -0.35, 0.42]} rotation={[Math.PI / 2, 0, 0]} material={m.button}>
            <cylinderGeometry args={[0.1, 0.1, 0.09, 32]} />
          </mesh>
          {/* Fond noir derrière le diaphragme */}
          <mesh position={[0, 0, 0.6]} visible={!explode}>
            <circleGeometry args={[0.68, 48]} />
            <meshBasicMaterial color="#050505" />
          </mesh>
        </Part>

        <Part {...part("grip")}>
          <RoundedBox args={[0.6, 1.56, 0.86]} radius={0.2} smoothness={6} position={[-1.24, -0.1, 0.4]} material={m.leather} castShadow />
          <mesh position={[-0.985, 0.26, 0.8]} rotation={[0, 0.5, -0.35]} material={m.red}>
            <capsuleGeometry args={[0.022, 0.2, 6, 12]} />
          </mesh>
        </Part>

        <Part {...part("shutterButton")}>
          <mesh position={[-1.2, 0.66, 0.56]} rotation={[0.35, 0, 0]} material={m.button}>
            <cylinderGeometry args={[0.17, 0.19, 0.1, 40]} />
          </mesh>
          <mesh position={[-1.2, 0.72, 0.58]} rotation={[0.35, 0, 0]} material={m.metal}>
            <cylinderGeometry args={[0.105, 0.11, 0.08, 40]} />
          </mesh>
        </Part>

        <Part {...part("viewfinder")}>
          <mesh geometry={geometry.hump} material={m.body} castShadow />
          <mesh position={[0, 0.84, 0.496]}>
            <planeGeometry args={[0.6, 0.19]} />
            <meshStandardMaterial map={labels.badge} transparent roughness={0.4} polygonOffset polygonOffsetFactor={-1} />
          </mesh>
        </Part>
        <Part {...part("hotshoe")}>
          <mesh position={[0, 1.1, -0.12]} material={m.metal}>
            <boxGeometry args={[0.36, 0.035, 0.34]} />
          </mesh>
          {[-0.16, 0.16].map((x) => (
            <mesh key={x} position={[x, 1.135, -0.12]} material={m.metal}>
              <boxGeometry args={[0.05, 0.03, 0.34]} />
            </mesh>
          ))}
        </Part>
        <Part {...part("eyecup")}>
          <RoundedBox args={[0.72, 0.44, 0.16]} radius={0.07} smoothness={4} position={[0, 0.84, -0.56]} material={m.leather} />
          <mesh position={[0, 0.84, -0.645]} rotation={[0, Math.PI, 0]} material={m.screen}>
            <planeGeometry args={[0.44, 0.24]} />
          </mesh>
        </Part>
        <Part {...part("modeDial")}>
          <mesh position={[0.94, 0.71, 0]} material={m.rubber}>
            <cylinderGeometry args={[0.24, 0.24, 0.14, 48]} />
          </mesh>
          <mesh position={[0.94, 0.782, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.225, 48]} />
            <meshStandardMaterial map={labels.dial} roughness={0.4} />
          </mesh>
        </Part>
        <Part {...part("topLCD")}>
          <mesh position={[-1.0, 0.71, -0.12]} material={m.screen}>
            <boxGeometry args={[0.56, 0.03, 0.34]} />
          </mesh>
          <mesh position={[-1.0, 0.727, -0.12]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.46, 0.24]} />
            <meshStandardMaterial map={labels.lcd} roughness={0.3} />
          </mesh>
        </Part>

        <Part {...part("articulatingLCD")}>
          <RoundedBox args={[1.5, 1.02, 0.09]} radius={0.04} smoothness={4} position={[0.12, -0.2, -0.47]} material={m.body} />
          <mesh position={[0.12, -0.2, -0.517]} rotation={[0, Math.PI, 0]} material={m.screen}>
            <planeGeometry args={[1.34, 0.86]} />
          </mesh>
        </Part>
        <Part {...part("joystick")}>
          <mesh position={[-1.08, 0.3, -0.46]} rotation={[Math.PI / 2, 0, 0]} material={m.button}>
            <cylinderGeometry args={[0.09, 0.11, 0.1, 32]} />
          </mesh>
          <mesh position={[-1.08, -0.25, -0.45]} rotation={[Math.PI / 2, 0, 0]} material={m.rubber}>
            <cylinderGeometry args={[0.26, 0.26, 0.07, 48]} />
          </mesh>
        </Part>

        {explode && (
          <>
            <Part {...part("mirror")}>
              <mesh position={[0, 0, 0.12]} rotation={[-Math.PI / 4, 0, 0]} material={m.mirror}>
                <boxGeometry args={[0.98, 0.78, 0.025]} />
              </mesh>
            </Part>
            <Part {...part("sensor")}>
              <mesh position={[0, 0, -0.18]} material={m.gold}>
                <boxGeometry args={[1.24, 0.94, 0.03]} />
              </mesh>
              <mesh position={[0, 0, -0.15]} material={m.sensor}>
                <boxGeometry args={[1.06, 0.72, 0.05]} />
              </mesh>
            </Part>
            <Part {...part("battery")}>
              <RoundedBox args={[0.36, 0.95, 0.5]} radius={0.04} position={[-1.22, -0.25, 0.35]} material={m.button} />
              {[-0.08, 0, 0.08].map((x) => (
                <mesh key={x} position={[-1.22 + x, 0.23, 0.35]} material={m.gold}>
                  <boxGeometry args={[0.04, 0.02, 0.2]} />
                </mesh>
              ))}
            </Part>
            <Part {...part("memorySlot")}>
              <mesh position={[-1.3, 0.05, 0]} material={m.body}>
                <boxGeometry args={[0.36, 0.46, 0.04]} />
              </mesh>
              <mesh position={[-1.3, 0.08, 0.022]} material={m.red}>
                <planeGeometry args={[0.28, 0.24]} />
              </mesh>
            </Part>
          </>
        )}

        <Part {...part("efMount")}>
          <mesh geometry={geometry.mount} material={m.metal} />
        </Part>
        <Part {...part("lens")}>
          <mesh geometry={geometry.rear} material={m.barrel} castShadow />
          <mesh geometry={geometry.middle} material={m.barrel} />
          <mesh geometry={geometry.front} material={m.barrel} castShadow />
          <mesh position={[0, 0.7815, 1.365]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.95, 0.06]} />
            <meshBasicMaterial map={labels.scale} transparent polygonOffset polygonOffsetFactor={-4} />
          </mesh>
        </Part>
        <Part {...part("zoomRing")}>
          <mesh geometry={geometry.zoom} material={m.rubber} castShadow />
        </Part>
        <Part {...part("focusRing")}>
          <mesh geometry={geometry.focus} material={m.rubber} castShadow />
        </Part>
        <Part {...part("lSeriesRing")}>
          <mesh geometry={geometry.redRing} material={m.red} />
        </Part>
        <Part {...part("afMfSwitch")}>
          <mesh position={[0.785, 0.08, 0.73]} material={m.button}>
            <boxGeometry args={[0.03, 0.2, 0.09]} />
          </mesh>
          <mesh position={[0.805, 0.12, 0.73]} material={m.metal}>
            <boxGeometry args={[0.03, 0.06, 0.05]} />
          </mesh>
        </Part>
      </group>

      {/* Intérieur de l'objectif : c'est lui que la vue traverse */}
      <Part {...part("lens")}>
        <mesh geometry={geometry.inside} material={m.inner} />
        <mesh position={[0, 0, 2.045]}>
          <ringGeometry args={[0.6, 0.78, 96]} />
          <meshBasicMaterial map={labels.ring} transparent toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, 1.4]} material={iris}>
          <circleGeometry args={[0.47, 64]} />
        </mesh>
        <group ref={shell}>
          <mesh geometry={geometry.glassInner} material={m.glass} />
          <mesh geometry={geometry.glassFront} material={m.glass} />
        </group>
      </Part>
    </group>
  )
}
