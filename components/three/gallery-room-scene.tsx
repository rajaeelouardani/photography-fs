"use client"

import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react"
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber"
import * as THREE from "three"
import { loadPhoto, photoUrl } from "@/components/three/support"

export type Turn = { target: number; dragged: boolean }

type Placed = { src: string; texture: THREE.Texture; w: number; h: number; angle: number; y: number }

const GAP = 0.34

/** Accroche les photos sur le mur courbe, en rangées de même hauteur. */
function hang(items: { src: string; texture: THREE.Texture }[]) {
  const rows = items.length > 12 ? 2 : 1
  const height = rows === 2 ? 1.5 : 2.3
  const widthOf = (t: THREE.Texture) => {
    const image = t.image as HTMLImageElement
    return Math.min(height * 1.7, (height * image.width) / image.height)
  }
  const lanes: { items: typeof items; length: number }[] = Array.from({ length: rows }, () => ({ items: [], length: 0 }))
  items.forEach((item) => {
    const lane = lanes.reduce((a, b) => (b.length < a.length ? b : a))
    lane.items.push(item)
    lane.length += widthOf(item.texture) + GAP
  })
  const longest = Math.max(...lanes.map((l) => l.length))
  const radius = Math.max(5.6, longest / (Math.PI * 2))
  const full = longest > radius * Math.PI * 1.7
  const placed: Placed[] = []
  lanes.forEach((lane, row) => {
    const span = full ? Math.PI * 2 : lane.length / radius
    let run = -span / 2
    lane.items.forEach(({ src, texture }) => {
      const w = widthOf(texture)
      const step = ((w + GAP) / lane.length) * span
      placed.push({
        src,
        texture,
        w,
        h: height,
        angle: run + step / 2,
        y: rows === 2 ? (row === 0 ? 0.92 : -0.92) : 0.05,
      })
      run += step
    })
  })
  // Les photos sont planes : le mur recule assez pour ne pas couper leurs bords.
  const widest = Math.max(...placed.map((p) => p.w)) / 2 + 0.07
  const wall = Math.hypot(radius + 0.07, widest) + 0.05
  return { placed, radius, wall, limit: full ? Infinity : Math.max(0, longest / radius / 2 - 0.25) }
}

function Frame({ item, radius, onOpen, turn }: { item: Placed; radius: number; onOpen: (src: string) => void; turn: MutableRefObject<Turn> }) {
  const group = useRef<THREE.Group>(null)
  const hover = useRef(false)
  const map = useMemo(() => {
    const texture = item.texture.clone()
    const image = texture.image as HTMLImageElement
    const crop = item.w / item.h / (image.width / image.height)
    if (crop < 1) {
      texture.repeat.x = crop
      texture.offset.x = (1 - crop) / 2
    }
    texture.needsUpdate = true
    return texture
  }, [item])
  useEffect(() => () => map.dispose(), [map])

  useFrame((_, delta) => {
    if (!group.current) return
    const goal = hover.current ? 0.35 : 0
    group.current.position.z = THREE.MathUtils.damp(group.current.position.z, goal, 9, Math.min(delta, 0.05))
  })

  return (
    <group rotation={[0, -item.angle, 0]}>
      <group position={[0, item.y, -radius]}>
        <group ref={group}>
          <mesh position={[0, 0, -0.04]}>
            <boxGeometry args={[item.w + 0.14, item.h + 0.14, 0.05]} />
            <meshBasicMaterial color="#0a0a0b" toneMapped={false} />
          </mesh>
          <mesh
            onClick={(e: ThreeEvent<MouseEvent>) => {
              e.stopPropagation()
              if (!turn.current.dragged) onOpen(item.src)
            }}
            onPointerOver={() => {
              hover.current = true
              document.body.style.cursor = "pointer"
            }}
            onPointerOut={() => {
              hover.current = false
              document.body.style.cursor = ""
            }}
          >
            <planeGeometry args={[item.w, item.h]} />
            <meshBasicMaterial map={map} toneMapped={false} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

function Room({ sources, turn, onOpen, onReady }: { sources: string[]; turn: MutableRefObject<Turn>; onOpen: (src: string) => void; onReady: () => void }) {
  const [items, setItems] = useState<{ src: string; texture: THREE.Texture }[]>([])
  const { camera, size, pointer } = useThree()
  const angle = useRef(0)

  useEffect(() => {
    let alive = true
    Promise.allSettled(sources.map((src) => loadPhoto(photoUrl(src)))).then((results) => {
      if (!alive) return
      setItems(results.flatMap((r, i) => (r.status === "fulfilled" ? [{ src: sources[i], texture: r.value }] : [])))
      turn.current.target = 0
      angle.current = 0.5
      onReady()
    })
    return () => {
      alive = false
    }
  }, [sources, turn, onReady])

  const layout = useMemo(() => (items.length ? hang(items) : null), [items])

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return
    camera.fov = size.width / size.height < 0.9 ? 62 : 48
    camera.updateProjectionMatrix()
  }, [camera, size])

  useFrame((_, delta) => {
    if (layout) turn.current.target = THREE.MathUtils.clamp(turn.current.target, -layout.limit, layout.limit)
    angle.current = THREE.MathUtils.damp(angle.current, turn.current.target, 6, Math.min(delta, 0.05))
    const radius = layout?.radius ?? 6
    camera.rotation.order = "YXZ"
    camera.rotation.y = -angle.current
    camera.rotation.x = pointer.y * 0.025
    // On reste à la même distance du mur quelle que soit la taille de la salle.
    const back = radius - 5.2
    camera.position.set(Math.sin(angle.current) * back, 0, -Math.cos(angle.current) * back)
  })

  if (!layout) return null
  return (
    <>
      <mesh>
        <cylinderGeometry args={[layout.wall, layout.wall, 5.4, 96, 1, true]} />
        <meshBasicMaterial color="#ececee" side={THREE.BackSide} toneMapped={false} />
      </mesh>
      {[-2.7, 2.7].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[y < 0 ? -Math.PI / 2 : Math.PI / 2, 0, 0]}>
          <circleGeometry args={[layout.wall, 96]} />
          <meshBasicMaterial color={y < 0 ? "#bdbdc1" : "#ffffff"} />
        </mesh>
      ))}
      {layout.placed.map((item) => (
        <Frame key={item.src} item={item} radius={layout.radius} onOpen={onOpen} turn={turn} />
      ))}
    </>
  )
}

export default function GalleryRoomScene({
  sources,
  turn,
  running,
  onOpen,
  onReady,
}: {
  sources: string[]
  turn: MutableRefObject<Turn>
  running: boolean
  onOpen: (src: string) => void
  onReady: () => void
}) {
  return (
    <Canvas dpr={[1, 1.75]} frameloop={running ? "always" : "never"} camera={{ fov: 48, near: 0.1, far: 60, position: [0, 0, 0] }} style={{ touchAction: "pan-y" }}>
      <color attach="background" args={["#ececee"]} />
      <Room sources={sources} turn={turn} onOpen={onOpen} onReady={onReady} />
    </Canvas>
  )
}
