"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import { Line } from "@react-three/drei"
import * as THREE from "three"
import { loadPhoto, photoUrl } from "@/components/three/support"
import { mannequin } from "./photo-engine"
import Stage from "./stage"

const [W, H] = [3, 2]

/** Un photographe sur fond transparent, rendu une fois : c'est le « sujet détouré ». */
function useCutout() {
  const { gl } = useThree()
  const target = useMemo(() => new THREE.WebGLRenderTarget(1200, 800, { samples: 4, type: THREE.HalfFloatType }), [])
  useEffect(() => {
    const scene = new THREE.Scene()
    const who = mannequin("#9c2b22")
    who.rotation.y = 0.45
    who.position.x = 0.62
    const sun = new THREE.DirectionalLight("#ffd9a6", 3.4)
    sun.position.set(-3, 2.4, 2)
    scene.add(who, sun, new THREE.HemisphereLight("#cfdcf0", "#5b4a3a", 1.3))
    const camera = new THREE.PerspectiveCamera(30, W / H, 0.1, 20)
    camera.position.set(0, 1.12, 2.75)
    const [color, alpha] = [gl.getClearColor(new THREE.Color()), gl.getClearAlpha()]
    gl.setRenderTarget(target)
    gl.setClearColor(0x000000, 0)
    gl.clear()
    gl.render(scene, camera)
    gl.setRenderTarget(null)
    gl.setClearColor(color, alpha)
    scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return
      o.geometry.dispose()
      ;(o.material as THREE.Material).dispose()
    })
    return () => target.dispose()
  }, [gl, target])
  return target.texture
}

function useWords() {
  return useMemo(() => {
    const canvas = document.createElement("canvas")
    canvas.width = 1500
    canvas.height = 1000
    const c = canvas.getContext("2d")!
    const font = getComputedStyle(document.body).getPropertyValue("--font-archivo") || "sans-serif"
    c.fillStyle = "#fff"
    c.font = `800 150px ${font}`
    c.fillText("FSM", 90, 250)
    c.font = `600 46px ${font}`
    c.fillText("Photography Club", 96, 330)
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    return texture
  }, [])
}

const edge: [number, number, number][] = [[-W / 2, -H / 2, 0], [W / 2, -H / 2, 0], [W / 2, H / 2, 0], [-W / 2, H / 2, 0], [-W / 2, -H / 2, 0]]

function Stack({ visible, active, opacity, spread }: { visible: boolean[]; active: number; opacity: number[]; spread: number }) {
  const group = useRef<THREE.Group>(null)
  const now = useRef(spread)
  const [photo, setPhoto] = useState<THREE.Texture | null>(null)
  const cutout = useCutout()
  const words = useWords()
  useEffect(() => {
    let alive = true
    loadPhoto(photoUrl("/images/landscape-4.jpeg", 1200)).then((t) => {
      // Recadrage au format du montage, sans déformer.
      const { width, height } = t.image as { width: number; height: number }
      const own = t.clone()
      const cut = width / height / (W / H)
      if (cut > 1) own.repeat.set(1 / cut, 1), own.offset.set((1 - 1 / cut) / 2, 0)
      else own.repeat.set(1, cut), own.offset.set(0, (1 - cut) * 0.3)
      if (alive) setPhoto(own)
    }, () => {})
    return () => {
      alive = false
      words.dispose()
    }
  }, [words])
  useFrame(({ camera, size }, delta) => {
    now.current += (spread - now.current) * (1 - Math.exp(-5 * Math.min(delta, 0.05)))
    const s = now.current
    const g = group.current
    if (!g) return
    g.rotation.set(0.24 * s, -0.72 * s, 0)
    g.children.forEach((child, i) => (child.position.z = (i - 1.5) * (0.004 + 0.95 * s)))
    camera.position.z = Math.max(1, 1.5 / (size.width / size.height)) * (4.05 + 2.5 * s)
  })
  const maps = [photo, cutout, null, words]
  return (
    <group ref={group}>
      {maps.map((map, i) => (
        <group key={i} visible={visible[i]}>
          {(i === 2 || map) && (
            <mesh renderOrder={i}>
              <planeGeometry args={[W, H]} />
              <meshBasicMaterial
                map={map}
                color={i === 2 ? "#ff8a2b" : "#ffffff"}
                transparent
                opacity={opacity[i] * (i === 2 ? 0.3 : 1)}
                premultipliedAlpha={i === 1}
                toneMapped={false}
                depthWrite={false}
                side={THREE.DoubleSide}
              />
            </mesh>
          )}
          {spread > 0.05 && <Line points={edge} color="#ffffff" lineWidth={i === active ? 3 : 1} transparent opacity={i === active ? 1 : 0.45} renderOrder={i} />}
        </group>
      ))}
    </group>
  )
}

export default function LayersScene(props: { visible: boolean[]; active: number; opacity: number[]; spread: number; label: string; fallback: string }) {
  return (
    <Stage position={[0, 0, 5]} fov={30} label={props.label} fallback={props.fallback}>
      <Stack {...props} />
    </Stage>
  )
}
