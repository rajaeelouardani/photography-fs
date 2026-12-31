"use client"

import { useRef, type ReactNode } from "react"
import { Canvas } from "@react-three/fiber"
import { use3D, useOnScreen } from "@/hooks/use-3d"

/** Cadre commun des scènes 3D du cours : elles s'arrêtent dès qu'elles quittent l'écran. */
export default function Stage({
  children,
  position,
  fov = 35,
  label,
  fallback,
  shadows,
}: {
  children: ReactNode
  position: [number, number, number]
  fov?: number
  label: string
  fallback: string
  shadows?: "variance"
}) {
  const box = useRef<HTMLDivElement>(null)
  const can3D = use3D()
  const running = useOnScreen(box)
  return (
    <div ref={box} role="img" aria-label={label} dir="ltr" className="absolute inset-0">
      {can3D === false && <p className="grid h-full place-items-center p-8 text-center text-lg text-gray-300">{fallback}</p>}
      {can3D && (
        <Canvas shadows={shadows} dpr={[1, 1.75]} frameloop={running ? "always" : "never"} camera={{ position, fov }} style={{ touchAction: "pan-y" }}>
          {children}
        </Canvas>
      )}
    </div>
  )
}
