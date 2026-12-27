"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useOnScreen } from "@/hooks/use-3d"
import { useLanguage } from "@/contexts/language-context"
import type { Turn } from "@/components/three/gallery-room-scene"

const Scene = dynamic(() => import("@/components/three/gallery-room-scene"), { ssr: false })

/** Salle d'exposition : un mur courbe que l'on parcourt en glissant. */
export default function GalleryRoom({ sources, onOpen }: { sources: string[]; onOpen: (src: string) => void }) {
  const { t } = useLanguage()
  const box = useRef<HTMLDivElement>(null)
  const turn = useRef<Turn>({ target: 0, dragged: false })
  const from = useRef<{ x: number; target: number } | null>(null)
  const [ready, setReady] = useState(false)
  const running = useOnScreen(box)
  const onReady = useCallback(() => setReady(true), [])

  useEffect(() => setReady(false), [sources])

  const rotate = (by: number) => {
    turn.current.target += by
  }

  return (
    <div>
      <div
        ref={box}
        role="group"
        aria-label={t("gallery.room")}
        tabIndex={0}
        className="relative h-[min(76svh,760px)] min-h-[420px] cursor-grab touch-pan-y select-none overflow-hidden bg-[#0a0a0b] active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") rotate(-0.35)
          if (e.key === "ArrowRight") rotate(0.35)
        }}
        onPointerDown={(e) => {
          from.current = { x: e.clientX, target: turn.current.target }
          turn.current.dragged = false
        }}
        onPointerMove={(e) => {
          if (!from.current) return
          const dx = e.clientX - from.current.x
          if (Math.abs(dx) > 6) turn.current.dragged = true
          turn.current.target = from.current.target - dx * 0.0032
        }}
        onPointerUp={() => (from.current = null)}
        onPointerCancel={() => (from.current = null)}
        onPointerLeave={() => (from.current = null)}
      >
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <Scene sources={sources} turn={turn} running={running} onOpen={onOpen} onReady={onReady} />
        </div>
        {!ready && (
          <div className="absolute inset-0 grid place-items-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-red-600" />
          </div>
        )}
        {[
          { by: -0.55, label: t("gallery.turnLeft"), icon: ChevronLeft, side: "left-3 md:left-6" },
          { by: 0.55, label: t("gallery.turnRight"), icon: ChevronRight, side: "right-3 md:right-6" },
        ].map((b) => (
          <button
            key={b.side}
            type="button"
            aria-label={b.label}
            onClick={() => rotate(b.by)}
            className={`absolute bottom-4 grid h-12 w-12 place-items-center rounded-full bg-black/75 text-white transition hover:bg-black md:bottom-6 ${b.side}`}
          >
            <b.icon className="h-6 w-6" />
          </button>
        ))}
      </div>
      <p className="px-4 pt-4 text-center text-gray-600 dark:text-gray-400">{t("gallery.dragHint")}</p>
    </div>
  )
}
