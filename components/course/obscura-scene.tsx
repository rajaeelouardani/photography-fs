"use client"

import { useEffect, useMemo, useState } from "react"
import { Edges, Line, OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import { loadPhoto, photoUrl } from "@/components/three/support"
import Stage from "./stage"

const PHOTO = "/images/architecture-3.jpeg"
const HOLE = 0
const OBJECT = -3.2
const SCREEN = 2.5
const TALL = 2.3
const RATIO = 3 / 4
/** Rapport de taille entre l'image et l'objet : celui des deux distances au trou. */
const SCALE = (SCREEN - HOLE) / (HOLE - OBJECT)

/** L'image projetée : retournée, et d'autant plus floue et claire que le trou est grand. */
function useProjection(photo: THREE.Texture | null, hole: number) {
  const projection = useMemo(() => {
    const canvas = document.createElement("canvas")
    canvas.width = 384
    canvas.height = 512
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return { canvas, small: document.createElement("canvas"), texture }
  }, [])
  useEffect(() => () => projection.texture.dispose(), [projection])
  useEffect(() => {
    if (!photo) return
    const { canvas, small, texture } = projection
    const c = canvas.getContext("2d")!
    const s = small.getContext("2d")!
    // Réduire puis agrandir donne le flou, sans dépendre de ctx.filter.
    small.width = Math.round(384 / (1 + hole * 26))
    small.height = Math.round(512 / (1 + hole * 26))
    s.drawImage(photo.image as CanvasImageSource, 0, 0, small.width, small.height)
    c.globalAlpha = 1
    c.fillStyle = "#000"
    c.fillRect(0, 0, 384, 512)
    c.save()
    c.translate(384, 512)
    c.scale(-1, -1)
    c.globalAlpha = 0.45 + 0.55 * hole
    c.imageSmoothingQuality = "high"
    c.drawImage(small, 0, 0, 384, 512)
    c.restore()
    texture.needsUpdate = true
  }, [photo, hole, projection])
  return projection.texture
}

function Rays({ hole }: { hole: number }) {
  const spread = 0.02 + hole * 0.13
  const rays = [
    { from: TALL / 2, color: "#ff4a3d" },
    { from: 0, color: "#ffffff" },
    { from: -TALL / 2, color: "#8fb8ff" },
  ]
  return (
    <>
      {rays.flatMap(({ from, color }) =>
        [-1, 1].map((side) => {
          const y = side * spread
          // Le rayon continue tout droit au-delà du trou.
          const end = y + ((y - from) * (SCREEN - HOLE)) / (HOLE - OBJECT)
          return <Line key={`${from}${side}`} points={[[OBJECT, from, 0], [HOLE, y, 0], [SCREEN - 0.02, end, 0]]} color={color} lineWidth={2} transparent opacity={0.9} />
        }),
      )}
    </>
  )
}

export default function ObscuraScene({ hole, label, fallback }: { hole: number; label: string; fallback: string }) {
  const [photo, setPhoto] = useState<THREE.Texture | null>(null)
  useEffect(() => {
    let alive = true
    loadPhoto(photoUrl(PHOTO)).then((t) => alive && setPhoto(t), () => {})
    return () => {
      alive = false
    }
  }, [])
  const projection = useProjection(photo, hole)
  const wall = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-1.25, -1.35)
    shape.lineTo(1.25, -1.35)
    shape.lineTo(1.25, 1.35)
    shape.lineTo(-1.25, 1.35)
    const opening = new THREE.Path()
    opening.absarc(0, 0, 0.05 + hole * 0.16, 0, Math.PI * 2, true)
    shape.holes.push(opening)
    return new THREE.ShapeGeometry(shape, 40)
  }, [hole])
  useEffect(() => () => wall.dispose(), [wall])

  return (
    <Stage position={[-6.9, 1.7, 6]} fov={32} label={label} fallback={fallback}>
      <ambientLight intensity={1.6} />
      <directionalLight position={[-3, 5, 6]} intensity={1.6} />
      <group position-x={0.2}>
        {/* Tournée vers le visiteur, qui regarde depuis l'arrière de l'objet. */}
        <mesh position={[OBJECT, 0, 0]} rotation-y={-Math.PI / 2}>
          <planeGeometry args={[TALL * RATIO, TALL]} />
          <meshBasicMaterial key={photo ? "photo" : "wait"} map={photo} color={photo ? "#fff" : "#444"} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
        <mesh geometry={wall} position={[HOLE, 0, 0]} rotation-y={Math.PI / 2}>
          <meshStandardMaterial color="#5a5a62" side={THREE.DoubleSide} transparent opacity={0.3} depthWrite={false} />
          <Edges color="#8d8d94" />
        </mesh>
        <mesh position={[SCREEN / 2, 0, 0]}>
          <boxGeometry args={[SCREEN, 2.7, 2.5]} />
          <meshStandardMaterial color="#0c0c0e" side={THREE.BackSide} transparent opacity={0.92} />
          <Edges color="#8d8d94" />
        </mesh>
        <mesh position={[SCREEN - 0.03, 0, 0]} rotation-y={-Math.PI / 2}>
          <planeGeometry args={[TALL * RATIO * SCALE, TALL * SCALE]} />
          <meshBasicMaterial map={projection} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
        <Rays hole={hole} />
      </group>
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={0.9} maxPolarAngle={1.75} minAzimuthAngle={-1.15} maxAzimuthAngle={-0.1} />
    </Stage>
  )
}
