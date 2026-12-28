"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Edges, Html, Line, OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import type { CourseContent } from "@/lib/course"
import Stage from "./stage"

type P = [number, number]
const SENSOR = 1.15

const paths = {
  reflex: [[-5.2, 0], [0, 0], [0, 1.72], [-0.52, 1.36], [1.95, 1.5]] as P[],
  hybrid: [[-5.2, 0], [SENSOR - 0.55, 0]] as P[],
  shot: [[-5.2, 0], [SENSOR, 0]] as P[],
}

const to3 = (points: P[], z = 0) => points.map(([x, y]) => new THREE.Vector3(x, y, z))

/** Grains de lumière qui suivent le trajet. */
function Pulses({ points }: { points: P[] }) {
  const group = useRef<THREE.Group>(null)
  const curve = useMemo(() => {
    const path = new THREE.CurvePath<THREE.Vector3>()
    const v = to3(points)
    v.slice(1).forEach((p, i) => path.add(new THREE.LineCurve3(v[i], p)))
    return path
  }, [points])
  useFrame(({ clock }) => {
    group.current?.children.forEach((dot, i, all) => {
      curve.getPointAt((clock.elapsedTime * 0.32 + i / all.length) % 1, dot.position)
    })
  })
  return (
    <group ref={group}>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.055, 16, 12]} />
          <meshBasicMaterial color="#fff3cf" toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

function Beam({ points }: { points: P[] }) {
  return (
    <>
      {[-0.16, 0, 0.16].map((z) => (
        <Line key={z} points={to3(points, z)} color="#ffc94d" lineWidth={z ? 1.5 : 3} transparent opacity={z ? 0.45 : 0.95} />
      ))}
      <Pulses points={points} />
    </>
  )
}

function Label({ at, text }: { at: [number, number, number]; text: string }) {
  return (
    <Html center position={at} zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
      <span dir="auto" className="block whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-black sm:text-sm">
        {text}
      </span>
    </Html>
  )
}

const glass = { color: "#bcd8ff", transparent: true, opacity: 0.34, roughness: 0.05, metalness: 0, side: THREE.DoubleSide, depthWrite: false } as const

function Lens() {
  const element = useMemo(() => {
    const arc = Array.from({ length: 13 }, (_, i) => {
      const u = i / 12
      return new THREE.Vector2(u * 0.72, 0.17 * (1 - u * u))
    })
    const back = [...arc].reverse().map((p) => new THREE.Vector2(p.x, -p.y))
    const g = new THREE.LatheGeometry([...arc, ...back], 48)
    g.rotateZ(Math.PI / 2)
    return g
  }, [])
  return (
    <>
      {[-3.4, -2.75, -1.9].map((x, i) => (
        <mesh key={x} geometry={element} position-x={x} scale={[1, 1 - i * 0.12, 1 - i * 0.12]}>
          <meshStandardMaterial {...glass} />
        </mesh>
      ))}
      {/* Demi-fût : l'autre moitié est retirée pour voir l'intérieur. */}
      <mesh position-x={-2.45} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.92, 0.92, 2.5, 48, 1, true, Math.PI / 2, Math.PI]} />
        <meshStandardMaterial color="#2b2b2f" side={THREE.DoubleSide} roughness={0.5} />
        <Edges color="#77777d" threshold={30} />
      </mesh>
    </>
  )
}

function Mirror({ up }: { up: boolean }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z = THREE.MathUtils.damp(ref.current.rotation.z, up ? -Math.PI / 2 : -Math.PI / 4, 16, Math.min(delta, 0.05))
  })
  // Le miroir pivote autour de son bord haut, au fond de la chambre.
  return (
    <group position={[0.62, 0.62, 0]}>
      <group ref={ref} rotation-z={-Math.PI / 4}>
        <mesh position={[0.03, -0.86, 0]}>
          <boxGeometry args={[0.05, 1.7, 1.45]} />
          <meshStandardMaterial color="#e9eef5" metalness={0.9} roughness={0.12} />
        </mesh>
      </group>
    </group>
  )
}

function Prism() {
  const geometry = useMemo(() => {
    const s = new THREE.Shape([
      [-0.52, 1.02], [0.5, 1.02], [0.72, 1.36], [0.36, 1.92], [-0.3, 1.86], [-0.66, 1.3],
    ].map(([x, y]) => new THREE.Vector2(x, y)))
    const g = new THREE.ExtrudeGeometry(s, { depth: 1.1, bevelEnabled: false })
    g.translate(0, 0, -0.55)
    return g
  }, [])
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial {...glass} />
      <Edges color="#cfe2ff" />
    </mesh>
  )
}

export default function LightPathScene({
  kind,
  shooting,
  labels,
  label,
  fallback,
}: {
  kind: "reflex" | "hybrid"
  shooting: boolean
  labels: CourseContent["bodies"]["labels"]
  label: string
  fallback: string
}) {
  const reflex = kind === "reflex"
  const back = reflex ? 1.5 : 1.35
  const front = reflex ? -1.15 : -0.05
  const path = shooting ? paths.shot : reflex ? paths.reflex : paths.shot

  return (
    <Stage position={[-0.6, 1.5, 9.8]} fov={34} label={label} fallback={fallback}>
      <ambientLight intensity={1.1} />
      <directionalLight position={[-3, 5, 6]} intensity={2.6} />
      <directionalLight position={[5, 1, 4]} intensity={0.9} />
      <group position={[1, -0.35, 0]}>
        <group position-x={reflex ? 0 : 1.05}>
          <Lens />
        </group>
        {/* Le boîtier, ouvert sur le côté. */}
        <mesh position={[(front + back) / 2, 0, -0.85]}>
          <boxGeometry args={[back - front, 2.1, 0.06]} />
          <meshStandardMaterial color="#232327" roughness={0.6} />
          <Edges color="#77777d" />
        </mesh>
        <mesh position={[(front + back) / 2, -1.02, 0]}>
          <boxGeometry args={[back - front, 0.06, 1.7]} />
          <meshStandardMaterial color="#2b2b2f" roughness={0.6} />
          <Edges color="#77777d" />
        </mesh>
        <mesh position={[SENSOR, 0, 0]}>
          <boxGeometry args={[0.07, 1.05, 1.5]} />
          <meshStandardMaterial color="#1f7a5c" emissive="#33e0a4" emissiveIntensity={shooting || !reflex ? 0.65 : 0.08} />
        </mesh>
        <mesh position={[back, 0, 0]}>
          <boxGeometry args={[0.05, 1.1, 1.5]} />
          <meshStandardMaterial color="#101013" emissive="#9db7ff" emissiveIntensity={reflex ? 0 : 0.55} />
        </mesh>
        {reflex ? (
          <>
            <Mirror up={shooting} />
            <Prism />
            <mesh position={[1.45, 1.47, 0]} rotation-z={Math.PI / 2}>
              <cylinderGeometry args={[0.26, 0.26, 0.3, 32, 1, true]} />
              <meshStandardMaterial color="#3a3a40" side={THREE.DoubleSide} />
            </mesh>
          </>
        ) : (
          <>
            <mesh position={[0.95, 1.4, 0]}>
              <boxGeometry args={[0.9, 0.56, 0.9]} />
              <meshStandardMaterial color="#2b2b2f" transparent opacity={0.55} />
              <Edges color="#77777d" />
            </mesh>
            <mesh position={[0.72, 1.4, 0]}>
              <boxGeometry args={[0.05, 0.36, 0.55]} />
              <meshStandardMaterial color="#111" emissive="#9db7ff" emissiveIntensity={1.1} />
            </mesh>
            {!shooting && <Line points={[[SENSOR, 0.52, 0], [SENSOR, 0.95, 0], [0.72, 1.2, 0]]} color="#7fa2ff" lineWidth={2} dashed dashSize={0.1} gapSize={0.07} />}
            {!shooting && <Line points={[[0.76, 1.4, 0], [1.95, 1.4, 0]]} color="#7fa2ff" lineWidth={3} />}
          </>
        )}
        <Beam key={`${kind}${shooting}`} points={path} />

        <Label at={[reflex ? -2.5 : -1.45, 1.25, 0]} text={labels.lens} />
        <Label at={[SENSOR + (reflex ? 0.05 : 0), -1.42, 0]} text={labels.sensor} />
        {reflex ? (
          <>
            <Label at={[-0.75, -1.42, 0]} text={labels.mirror} />
            <Label at={[-0.75, 2.32, 0]} text={labels.prism} />
            <Label at={[1.75, 2.02, 0]} text={labels.viewfinder} />
          </>
        ) : (
          <>
            <Label at={[0.95, 2.02, 0]} text={labels.evf} />
            <Label at={[2.05, 0, 0]} text={labels.screen} />
          </>
        )}
      </group>
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={1.05} maxPolarAngle={1.7} minAzimuthAngle={-0.75} maxAzimuthAngle={0.75} />
    </Stage>
  )
}
