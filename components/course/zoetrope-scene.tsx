"use client"

import { useEffect, useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import Stage from "./stage"

const FRAMES = 12
const RADIUS = 2.1
const WIDTH = 2 * RADIUS * Math.tan(Math.PI / FRAMES)

/** Un coureur en silhouette, à la phase donnée de sa foulée (0 à 1). */
function drawRunner(c: CanvasRenderingContext2D, phase: number) {
  const p = phase * Math.PI * 2
  c.fillStyle = "#f4f1ea"
  c.fillRect(0, 0, 256, 300)
  c.strokeStyle = c.fillStyle = "#0b0b0c"
  c.lineCap = c.lineJoin = "round"
  const hip = [118, 158 + Math.cos(p * 2) * 7]
  const neck = [140, hip[1] - 70]
  const limb = (from: number[], a: number, b: number, long: number, width: number) => {
    const mid = [from[0] + Math.sin(a) * long, from[1] + Math.cos(a) * long]
    const end = [mid[0] + Math.sin(b) * long, mid[1] + Math.cos(b) * long]
    c.lineWidth = width
    c.beginPath()
    c.moveTo(from[0], from[1])
    c.lineTo(mid[0], mid[1])
    c.lineTo(end[0], end[1])
    c.stroke()
    return end
  }
  for (const side of [0, Math.PI]) {
    const q = p + side
    const thigh = 0.18 + Math.sin(q) * 0.85
    const knee = 0.25 + Math.max(0, Math.cos(q)) * 1.35
    const foot = limb(hip, thigh, thigh - knee, 50, 17)
    c.lineWidth = 12
    c.beginPath()
    c.moveTo(foot[0], foot[1])
    c.lineTo(foot[0] + 15, foot[1] + 1 - Math.sin(thigh - knee) * 8)
    c.stroke()
    const arm = -Math.sin(q) * 0.85
    limb([neck[0] - 2, neck[1] + 12], arm, arm + 1.35, 31, 11)
  }
  c.lineWidth = 27
  c.beginPath()
  c.moveTo(hip[0], hip[1])
  c.lineTo(neck[0] - 3, neck[1] + 12)
  c.stroke()
  c.beginPath()
  c.arc(neck[0] + 11, neck[1] - 19, 19, 0, 7)
  c.fill()
  c.lineWidth = 3
  c.beginPath()
  c.moveTo(20, 268)
  c.lineTo(236, 268)
  c.stroke()
}

function Drum({ fps }: { fps: number }) {
  const ref = useRef<THREE.Group>(null)
  const clock = useRef(0)
  const textures = useMemo(
    () =>
      Array.from({ length: FRAMES }, (_, i) => {
        const canvas = document.createElement("canvas")
        canvas.width = 256
        canvas.height = 300
        drawRunner(canvas.getContext("2d")!, i / FRAMES)
        const texture = new THREE.CanvasTexture(canvas)
        texture.colorSpace = THREE.SRGBColorSpace
        texture.anisotropy = 4
        return texture
      }),
    [],
  )
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures])
  useFrame((_, delta) => {
    clock.current += Math.min(delta, 0.1) * fps
    // Un cran par image : c'est l'arrêt sur chaque image qui crée l'illusion.
    if (ref.current) ref.current.rotation.y = -Math.floor(clock.current) * ((Math.PI * 2) / FRAMES)
  })
  return (
    <group ref={ref}>
      {textures.map((texture, i) => (
        <group key={i} rotation-y={(i / FRAMES) * Math.PI * 2}>
          <mesh position-z={RADIUS}>
            <planeGeometry args={[WIDTH * 0.985, WIDTH * 1.17]} />
            <meshStandardMaterial map={texture} roughness={0.9} />
          </mesh>
          <mesh position-z={RADIUS} rotation-y={Math.PI}>
            <planeGeometry args={[WIDTH, WIDTH * 1.17]} />
            <meshStandardMaterial color="#26262a" />
          </mesh>
          {/* Fentes du tambour, au-dessus des images. */}
          {[-0.29, 0.29].map((x) => (
            <mesh key={x} position={[x * WIDTH * 1.23, WIDTH * 0.8, RADIUS]}>
              <boxGeometry args={[WIDTH * 0.4, WIDTH * 0.42, 0.03]} />
              <meshStandardMaterial color="#1b1b1e" roughness={0.5} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position-y={-WIDTH * 0.61}>
        <cylinderGeometry args={[RADIUS * 1.04, RADIUS * 1.04, 0.07, 12]} />
        <meshStandardMaterial color="#2f2f34" roughness={0.45} metalness={0.4} />
      </mesh>
    </group>
  )
}

export default function ZoetropeScene({ fps, label, fallback }: { fps: number; label: string; fallback: string }) {
  return (
    <Stage position={[0, 1.5, 7.6]} fov={34} label={label} fallback={fallback}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 4, 7]} intensity={2.7} />
      <Drum fps={fps} />
      <mesh position-y={-1.05}>
        <cylinderGeometry args={[0.13, 0.5, 0.75, 40]} />
        <meshStandardMaterial color="#3a3a40" roughness={0.35} metalness={0.6} />
      </mesh>
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={0.8} maxPolarAngle={1.6} minAzimuthAngle={-0.5} maxAzimuthAngle={0.5} />
    </Stage>
  )
}
