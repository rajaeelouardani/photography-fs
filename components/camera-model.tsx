"use client"

import { useRef, useState, type MutableRefObject, type ReactNode } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { ContactShadows, Html, OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import { X } from "lucide-react"
import ReflexCamera, { partLayout } from "@/components/three/reflex-camera"
import StudioLight from "@/components/three/studio-light"
import { use3D, useOnScreen } from "@/hooks/use-3d"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/contexts/language-context"

const partNames = Object.keys(partLayout)

/** Écarte les pièces, et réduit l'ensemble pour qu'il tienne toujours dans le cadre. */
function Stage({ open, amount, children }: { open: boolean; amount: MutableRefObject<number>; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  const { size } = useThree()
  useFrame((_, delta) => {
    amount.current = THREE.MathUtils.damp(amount.current, open ? 1 : 0, 4, Math.min(delta, 0.05))
    const e = amount.current
    const fit = Math.min(1, (size.width / size.height) * 0.92)
    const scale = fit * (1 - 0.3 * e)
    ref.current?.scale.setScalar(scale)
    ref.current?.position.set(0, 0, -(0.75 + 0.7 * e) * scale)
  })
  return <group ref={ref}>{children}</group>
}

function Marker({ part, amount }: { part: string; amount: MutableRefObject<number> }) {
  const ref = useRef<THREE.Group>(null)
  const { at, away } = partLayout[part]
  useFrame(() => {
    const e = amount.current
    ref.current?.position.set(at[0] + away[0] * e, at[1] + away[1] * e, at[2] + away[2] * e)
  })
  return (
    <group ref={ref}>
      <Html center zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
        <span className="relative block h-5 w-5">
          <span className="absolute inset-0 rounded-full bg-white/70 motion-safe:animate-ping" />
          <span className="absolute inset-0 rounded-full border-[3px] border-white bg-black" />
        </span>
      </Html>
    </group>
  )
}

export default function CameraModel() {
  const { t } = useLanguage()
  const box = useRef<HTMLDivElement>(null)
  const amount = useRef(0)
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const can3D = use3D()
  const running = useOnScreen(box)

  return (
    <div ref={box} className="grid bg-gray-100 text-white lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="relative h-[62svh] min-h-[400px] bg-[radial-gradient(circle_at_50%_42%,#ffffff_0%,#f1f1f2_45%,#cfcfd2_100%)] dark:bg-[radial-gradient(circle_at_50%_46%,#77777b_0%,#2b2b2e_45%,#0a0a0b_100%)] lg:h-[min(78svh,760px)]">
        {can3D && (
          <Canvas dpr={[1, 1.75]} frameloop={running ? "always" : "never"} camera={{ fov: 35, position: [-4.6, 2.2, 7.4] }} style={{ touchAction: "pan-y" }}>
            <StudioLight />
            <Stage open={open} amount={amount}>
              <ReflexCamera explode={amount} onSelect={setSelected} />
              {selected && <Marker part={selected} amount={amount} />}
            </Stage>
            <ContactShadows position={[0, -1.7, 0]} opacity={0.5} scale={12} blur={2.4} far={3} color="#000000" />
            <OrbitControls enablePan={false} enableZoom={false} autoRotate={!selected && !open} autoRotateSpeed={0.5} minPolarAngle={0.5} maxPolarAngle={2} />
          </Canvas>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center px-4">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="pointer-events-auto min-h-12 rounded-full bg-black px-7 font-semibold text-white transition hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            {open ? t("camera3d.putBack") : t("camera3d.takeApart")}
          </button>
        </div>
      </div>

      <div className="flex flex-col bg-black p-5 lg:h-[min(78svh,760px)] lg:overflow-y-auto lg:p-6">
        <div aria-live="polite" className="shrink-0 bg-black pb-3 lg:sticky lg:-top-6 lg:z-10 lg:-mt-6 lg:min-h-[13rem] lg:pt-6">
          {selected ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-display text-2xl font-extrabold leading-tight">{t(`camera3d.components.${selected}.name`)}</h2>
                <button
                  type="button"
                  aria-label={t("gallery.close")}
                  onClick={() => setSelected(null)}
                  className="-me-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 leading-relaxed text-gray-300">{t(`camera3d.components.${selected}.description`)}</p>
            </>
          ) : (
            <p className="text-lg leading-relaxed text-gray-200">{t("camera3d.orbitHint")}</p>
          )}
        </div>
        <h3 className="mb-3 mt-6 font-semibold">{t("camera3d.chooseParts")}</h3>
        <div className="flex flex-wrap gap-2">
          {partNames.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={selected === name}
              onClick={() => setSelected(name)}
              className={cn(
                "min-h-10 rounded-full border px-3.5 py-1.5 text-start text-sm transition",
                selected === name ? "border-white bg-white text-black" : "border-white/30 text-gray-200 hover:border-white",
              )}
            >
              {t(`camera3d.components.${name}.name`)}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
