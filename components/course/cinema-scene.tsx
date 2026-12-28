"use client"

import { useEffect, useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { build, mannequin } from "./photo-engine"
import Stage from "./stage"

/** Hauteur de décor visible (m) et hauteur visée, par échelle de plan. */
const shots = [
  { height: 6.6, y: 2.3 },
  { height: 2.15, y: 0.95 },
  { height: 1.36, y: 1.27 },
  { height: 0.84, y: 1.5 },
  { height: 0.42, y: 1.63 },
  { height: 0.2, y: 1.13 },
]
/** Inclinaison de la caméra au-dessus ou au-dessous du sujet, et bascule de l'horizon. */
const angles = [
  { tilt: 0.02, roll: 0 },
  { tilt: 0.62, roll: 0 },
  { tilt: -0.42, roll: 0 },
  { tilt: 0.02, roll: 0.26 },
]
const FOV = 0.5

function CameraMan({ shot, angle, move }: { shot: number; angle: number; move: number }) {
  const state = useRef({ height: shots[shot].height, y: shots[shot].y, tilt: 0, roll: 0, amount: 0, time: 0 })
  const calm = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, [])
  useEffect(() => {
    state.current.time = 0
  }, [move])

  useFrame(({ camera }, delta) => {
    const s = state.current
    const k = 1 - Math.exp(-3.6 * Math.min(delta, 0.05))
    s.height += (shots[shot].height - s.height) * k
    s.y += (shots[shot].y - s.y) * k
    s.tilt += (angles[angle].tilt - s.tilt) * k
    s.roll += (angles[angle].roll - s.roll) * k
    s.amount += ((move ? 1 : 0) - s.amount) * k
    s.time += Math.min(delta, 0.05)
    // Un aller-retour de neuf secondes ; un seul aller si l'on a demandé moins d'animations.
    const phase = calm ? Math.min(s.time / 4.5, 1) : s.time / 4.5
    const go = -Math.cos(phase * Math.PI) * s.amount

    let distance = s.height / 2 / Math.tan(FOV / 2)
    let fov = FOV
    let [x, pan] = [0, 0]
    if (move === 1) pan = go * 0.24
    if (move === 2) distance *= 1.2 - go * 0.38
    if (move === 3) x = go * Math.max(0.35, s.height * 0.42)
    if (move === 4) {
      distance *= 1.75 - go * 1.15
      fov = 2 * Math.atan(s.height / 2 / distance)
    }

    const cam = camera as THREE.PerspectiveCamera
    cam.position.set(x, Math.max(0.1, s.y + Math.sin(s.tilt) * distance), 0.1 + Math.cos(s.tilt) * distance)
    cam.lookAt(x, s.y, 0)
    cam.rotateY(-pan)
    cam.rotateZ(s.roll)
    cam.fov = THREE.MathUtils.radToDeg(fov)
    cam.near = 0.05
    cam.far = 120
    cam.updateProjectionMatrix()
  })
  return null
}

function Set() {
  const { scene, who } = useMemo(() => {
    const world = build("night")
    for (const m of world.movers) m.object.visible = false
    const scene = new THREE.Group()
    scene.add(...world.scene.children)
    const who = mannequin("#3a4150")
    who.rotation.y = -0.3
    scene.add(who)
    return { scene, who }
  }, [])
  useFrame(({ clock }) => {
    who.rotation.z = Math.sin(clock.elapsedTime * 0.9) * 0.006
    who.rotation.y = -0.3 + Math.sin(clock.elapsedTime * 0.5) * 0.04
  })
  useEffect(
    () => () =>
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return
        o.geometry.dispose()
        ;(o.material as THREE.Material).dispose()
      }),
    [scene],
  )
  return <primitive object={scene} />
}

function Spot({ at, color, power, on }: { at: [number, number, number]; color: string; power: number; on: boolean }) {
  const target = useMemo(() => {
    const o = new THREE.Object3D()
    o.position.set(0, 1.35, 0)
    return o
  }, [])
  return (
    <>
      <primitive object={target} />
      <spotLight position={at} target={target} color={color} intensity={on ? power : 0} angle={0.42} penumbra={0.8} distance={9} />
    </>
  )
}

/** Le plateau : une rue la nuit, un personnage, trois projecteurs. L'image est celle de la caméra. */
export default function CinemaScene(props: { shot: number; angle: number; move: number; lights: boolean[]; label: string; fallback: string }) {
  return (
    <Stage position={[0, 1, 5]} fov={28} label={props.label} fallback={props.fallback}>
      <color attach="background" args={["#090c16"]} />
      <CameraMan shot={props.shot} angle={props.angle} move={props.move} />
      <Set />
      <Spot at={[-2.4, 2.7, 2.4]} color="#ffdcae" power={56} on={props.lights[0]} />
      <Spot at={[2.8, 1.7, 2.6]} color="#a9c4ff" power={17} on={props.lights[1]} />
      <Spot at={[1.5, 2.9, -2.3]} color="#dbe8ff" power={150} on={props.lights[2]} />
    </Stage>
  )
}
