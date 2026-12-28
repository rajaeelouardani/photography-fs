"use client"

import { useEffect, useMemo, useRef } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import { RoundedBox } from "@react-three/drei"
import * as THREE from "three"
import Stage from "./stage"

const spots = [
  { at: [0.15, 3.3, 0.25], aim: [0, 0, 0] },
  { at: [-3, 1.5, 0.7], aim: [0, 0.6, 0] },
  { at: [0, 0.42, -0.75], aim: [0, 1.35, -3] },
] as const

const views = [
  { at: [0, 6.4, 0.9], aim: [0, 0.2, 0] },
  { at: [0, 0.95, 6.4], aim: [0, 0.85, 0] },
  { at: [3.7, 2.5, 5], aim: [0, 0.7, 0] },
] as const

function Rig({ angle }: { angle: number }) {
  const { camera, size } = useThree()
  const aim = useRef(new THREE.Vector3(...views[angle].aim))
  useFrame((_, delta) => {
    const k = 1 - Math.exp(-4.5 * Math.min(delta, 0.05))
    const far = Math.max(1, (1.25 * size.height) / size.width)
    aim.current.lerp(new THREE.Vector3(...views[angle].aim), k)
    camera.position.lerp(new THREE.Vector3(...views[angle].at).multiplyScalar(far), k)
    camera.lookAt(aim.current)
  })
  return null
}

function Lamp({ light, natural, soft }: { light: number; natural: boolean; soft: boolean }) {
  const group = useRef<THREE.Group>(null)
  const lamp = useRef<THREE.SpotLight>(null)
  const target = useMemo(() => new THREE.Object3D(), [])
  const color = natural ? "#ffdcae" : "#f4f7ff"
  useFrame((_, delta) => {
    const k = 1 - Math.exp(-4.5 * Math.min(delta, 0.05))
    const g = group.current
    if (!g) return
    g.position.lerp(new THREE.Vector3(...spots[light].at), k)
    target.position.lerp(new THREE.Vector3(...spots[light].aim), k)
    g.lookAt(target.position)
    if (lamp.current) lamp.current.position.copy(g.position)
  })
  return (
    <>
      <primitive object={target} />
      <spotLight
        key={soft ? "soft" : "hard"}
        ref={lamp}
        target={target}
        castShadow
        color={color}
        intensity={(natural ? 62 : 88) * (soft ? 0.78 : 1) * (light === 2 ? 0.55 : 1)}
        angle={1.02}
        penumbra={soft ? 1 : 0.35}
        shadow-mapSize={[1024, 1024]}
        shadow-radius={soft ? 16 : 1.4}
        shadow-blurSamples={soft ? 22 : 8}
        shadow-bias={-0.0004}
        shadow-camera-near={0.3}
        shadow-camera-far={12}
      />
      <group ref={group} position={[...spots[light].at]} scale={light === 2 ? 0.5 : 1}>
        <RoundedBox args={[1.25, 0.95, 0.28]} radius={0.05} position-z={-0.2}>
          <meshStandardMaterial color="#141416" roughness={0.6} />
        </RoundedBox>
        <mesh position-z={-0.05}>
          <planeGeometry args={[1.15, 0.85]} />
          <meshBasicMaterial color={color} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
        {soft && (
          <mesh position-z={0.12}>
            <planeGeometry args={[1.5, 1.2]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.28} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        )}
      </group>
    </>
  )
}

function Product() {
  const { bottle, label } = useMemo(() => {
    const outline: [number, number][] = [[0, 0], [0.4, 0], [0.44, 0.04], [0.44, 0.98], [0.4, 1.1], [0.2, 1.2], [0.17, 1.24], [0.17, 1.34], [0, 1.34]]
    const canvas = document.createElement("canvas")
    canvas.width = 512
    canvas.height = 256
    const c = canvas.getContext("2d")!
    c.fillStyle = "#f3efe8"
    c.fillRect(0, 0, 512, 256)
    c.fillStyle = "#111"
    c.textAlign = "center"
    c.font = "800 62px system-ui, sans-serif"
    c.fillText("FSM", 256, 120)
    c.font = "500 26px system-ui, sans-serif"
    c.fillText("Photography Club", 256, 168)
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    return { bottle: new THREE.LatheGeometry(outline.map(([x, y]) => new THREE.Vector2(x, y)), 72), label: texture }
  }, [])
  useEffect(
    () => () => {
      bottle.dispose()
      label.dispose()
    },
    [bottle, label],
  )
  return (
    <group>
      <mesh geometry={bottle} castShadow receiveShadow>
        <meshStandardMaterial color="#5d2413" roughness={0.16} metalness={0.15} />
      </mesh>
      <mesh position-y={0.52} castShadow>
        <cylinderGeometry args={[0.446, 0.446, 0.56, 72, 1, true, -0.95, 1.9]} />
        <meshStandardMaterial map={label} roughness={0.75} />
      </mesh>
      <mesh position-y={1.5} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.34, 48]} />
        <meshStandardMaterial color="#141416" roughness={0.35} />
      </mesh>
      <RoundedBox args={[0.62, 0.62, 0.62]} radius={0.03} position={[0.95, 0.31, -0.35]} rotation-y={0.5} castShadow receiveShadow>
        <meshStandardMaterial color="#cdb89a" roughness={0.9} />
      </RoundedBox>
      <mesh position={[-0.85, 0.15, 0.35]} castShadow receiveShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.3, 56]} />
        <meshStandardMaterial color="#e9e4db" roughness={0.6} />
      </mesh>
      <mesh position={[-0.85, 0.36, 0.35]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.13, 56]} />
        <meshStandardMaterial color="#b98d5c" roughness={0.7} />
      </mesh>
    </group>
  )
}

/** Fond de studio : le sol remonte en courbe, sans ligne d'horizon. */
function Backdrop() {
  const geometry = useMemo(() => {
    const profile: [number, number][] = [[7, 0], [-1.6, 0]]
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * (Math.PI / 2)
      profile.push([-1.6 - Math.sin(a) * 1.4, 1.4 - Math.cos(a) * 1.4])
    }
    profile.push([-3, 9])
    const g = new THREE.PlaneGeometry(24, 1, 1, profile.length - 1)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const [z, y] = profile[Math.floor(i / 2)]
      p.setXYZ(i, i % 2 ? 12 : -12, y, z)
    }
    g.computeVertexNormals()
    return g
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial color="#c9c4bc" roughness={1} side={THREE.DoubleSide} />
    </mesh>
  )
}

export default function ProductScene(props: { light: number; angle: number; natural: boolean; soft: boolean; label: string; fallback: string }) {
  return (
    <Stage position={[...views[props.angle].at]} fov={32} shadows="variance" label={props.label} fallback={props.fallback}>
      <color attach="background" args={["#0b0b0c"]} />
      <hemisphereLight args={[props.natural ? "#ffe9cf" : "#dfe6f5", "#2a2622", props.natural ? 1.5 : 1]} />
      <Rig angle={props.angle} />
      <Lamp light={props.light} natural={props.natural} soft={props.soft} />
      <Backdrop />
      <Product />
    </Stage>
  )
}
