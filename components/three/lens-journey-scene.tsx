"use client"

import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import ReflexCamera, { type RigState } from "@/components/three/reflex-camera"
import StudioLight from "@/components/three/studio-light"
import { beats, finalZ, photoZ, tunnelZ } from "@/lib/lens-path"
import { loadPhoto, photoUrl } from "@/components/three/support"

const FOV = 35
const FINAL_PHOTO = "/images/img_7754.jpg"

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (v: number) => v * v * (3 - 2 * v)
const between = (p: number, from: number, to: number) => ease(clamp((p - from) / (to - from)))

/** Les photos sortent du noir à mesure que la vue s'en approche. */
const nearness = (distance: number) => clamp((15 - distance) / 7)

function Print({ src, index, portrait }: { src: string; index: number; portrait: boolean }) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null)
  const group = useRef<THREE.Group>(null)
  const material = useRef<THREE.MeshBasicMaterial>(null)
  const paper = useRef<THREE.MeshBasicMaterial>(null)

  useEffect(() => {
    let alive = true
    loadPhoto(photoUrl(src)).then((t) => alive && setTexture(t), () => {})
    return () => {
      alive = false
    }
  }, [src])

  useFrame(({ camera, scene }) => {
    if (!group.current || !material.current || !paper.current) return
    const light = nearness(camera.position.z - photoZ(index))
    group.current.visible = scene.background !== null && light > 0
    material.current.color.setScalar(light)
    paper.current.color.setScalar(light)
  })

  if (!texture) return null
  const image = texture.image as HTMLImageElement
  const ratio = image.width / image.height
  const area = portrait ? 0.62 : 1.75
  const w = Math.sqrt(area * ratio)
  const h = w / ratio
  const side = index % 2 ? 1 : -1
  const drift = [0.35, -0.3, -0.15, 0.4, 0.05, -0.4][index % 6]
  const position: [number, number, number] = portrait
    ? [drift * 0.6, side * (0.42 + h / 2), photoZ(index)]
    : [side * (0.62 + w / 2), drift, photoZ(index)]
  const rotation: [number, number, number] = portrait
    ? [side * 0.3, 0, side * 0.04]
    : [0, -side * 0.38, side * 0.025]

  return (
    <group ref={group} position={position} rotation={rotation} visible={false}>
      <mesh position={[0, 0, -0.012]}>
        <planeGeometry args={[w + 0.08, h + 0.08]} />
        <meshBasicMaterial ref={paper} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial ref={material} map={texture} toneMapped={false} />
      </mesh>
    </group>
  )
}

function FinalPhoto({ z }: { z: number }) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null)
  const { size } = useThree()
  const mesh = useRef<THREE.Mesh>(null)
  useFrame(({ camera }) => {
    if (!mesh.current) return
    const light = nearness(camera.position.z - z)
    mesh.current.visible = light > 0
    ;(mesh.current.material as THREE.MeshBasicMaterial).color.setScalar(light)
  })
  useEffect(() => {
    let alive = true
    loadPhoto(photoUrl(FINAL_PHOTO, 1200)).then((t) => alive && setTexture(t), () => {})
    return () => {
      alive = false
    }
  }, [])
  if (!texture) return null
  const image = texture.image as HTMLImageElement
  const ratio = image.width / image.height
  const visible = 2 * 4 * Math.tan(THREE.MathUtils.degToRad(FOV / 2))
  const height = visible * Math.max(1, size.width / size.height / ratio) * 1.04
  return (
    <mesh ref={mesh} position={[0, 0, z]} visible={false}>
      <planeGeometry args={[height * ratio, height]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  )
}

function Rig({
  progress,
  count,
  rtl,
  onReady,
}: {
  progress: MutableRefObject<number>
  count: number
  rtl: boolean
  onReady: () => void
}) {
  const { camera, size, pointer, scene } = useThree()
  const holder = useRef<THREE.Group>(null)
  const shadow = useRef<THREE.Mesh>(null)
  const rig = useRef<RigState>({ iris: 0.2, shell: true, visible: true })
  const smooth = useRef<number | null>(null)
  const frames = useRef(0)
  const black = useMemo(() => new THREE.Color("#060607"), [])
  const shadowMap = useMemo(() => {
    const c = document.createElement("canvas")
    c.width = c.height = 128
    const x = c.getContext("2d")!
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, "rgba(0,0,0,.45)")
    g.addColorStop(1, "rgba(0,0,0,0)")
    x.fillStyle = g
    x.fillRect(0, 0, 128, 128)
    return new THREE.CanvasTexture(c)
  }, [])

  useFrame((state, delta) => {
    if (smooth.current === null) smooth.current = progress.current
    smooth.current = THREE.MathUtils.damp(smooth.current, progress.current, 7, Math.min(delta, 0.05))
    const p = smooth.current
    const portrait = size.width / size.height < 0.9
    const face = between(p, 0, beats.face)
    const approach = between(p, 0.04, beats.enter)
    const time = state.clock.elapsedTime

    const start = portrait ? 12.6 : Math.max(7.4, 12.2 / (size.width / size.height))
    const dir = rtl ? -1 : 1
    if (holder.current) {
      const rest = 1 - face
      holder.current.position.set(
        (portrait ? 0.28 : 1.95 * dir) * rest,
        ((portrait ? 1.15 : 0.05) + Math.sin(time * 0.8) * 0.05) * rest,
        0,
      )
      holder.current.rotation.set(
        (0.16 - pointer.y * 0.08) * rest,
        ((portrait ? -0.45 : -0.5 * dir) + pointer.x * 0.16 + Math.sin(time * 0.35) * 0.06) * rest,
        0,
      )
    }

    const entered = p > beats.enter
    if (!entered) {
      camera.position.z = THREE.MathUtils.lerp(start, 2.92, approach)
    } else if (p < beats.through) {
      camera.position.z = THREE.MathUtils.lerp(2.92, 0.2, between(p, beats.enter + 0.02, beats.through))
    } else {
      camera.position.z = tunnelZ(p, count)
    }
    const inside = clamp((p - beats.through) * 12) * (1 - between(p, 0.86, 0.95))
    camera.position.x = pointer.x * 0.12 * inside
    camera.position.y = pointer.y * 0.08 * inside

    rig.current.shell = !entered
    rig.current.visible = camera.position.z > 1.36
    rig.current.iris = 0.22 + Math.sin(time * 0.9) * 0.04 * (1 - face) + between(p, beats.enter - 0.02, 0.365) * 0.76
    scene.background = entered ? black : null

    if (shadow.current) {
      shadow.current.visible = !portrait && p < beats.enter
      shadow.current.position.set(holder.current?.position.x ?? 0, (portrait ? 1.15 : 0) * (1 - face) - 1.55, 0)
      ;(shadow.current.material as THREE.MeshBasicMaterial).opacity = 1 - face
    }
    if (++frames.current === 3) onReady()
  })

  return (
    <>
      <mesh ref={shadow} rotation={[-Math.PI / 2 + 0.12, 0, 0]}>
        <planeGeometry args={[4.6, 3.4]} />
        <meshBasicMaterial map={shadowMap} transparent depthWrite={false} />
      </mesh>
      <group ref={holder}>
        <ReflexCamera rig={rig} />
      </group>
    </>
  )
}

function Prints({ sources, end }: { sources: string[]; end: number }) {
  const { size } = useThree()
  const portrait = size.width / size.height < 0.9
  return (
    <>
      {sources.map((src, i) => (
        <Print key={src} src={src} index={i} portrait={portrait} />
      ))}
      <FinalPhoto z={end} />
    </>
  )
}

export default function LensJourneyScene({
  progress,
  sources,
  running,
  rtl,
  onReady,
}: {
  progress: MutableRefObject<number>
  sources: string[]
  running: boolean
  rtl: boolean
  onReady: () => void
}) {
  const end = finalZ(sources.length)
  return (
    <Canvas
      flat={false}
      dpr={[1, 1.75]}
      frameloop={running ? "always" : "never"}
      camera={{ fov: FOV, near: 0.03, far: 70, position: [0, 0, 8] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <StudioLight />
      <Rig progress={progress} count={sources.length} rtl={rtl} onReady={onReady} />
      <Prints sources={sources} end={end} />
    </Canvas>
  )
}
