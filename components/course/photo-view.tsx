"use client"

import { useEffect, useRef, useState } from "react"
import { PhotoEngine, type PhotoSettings } from "./photo-engine"

/** La photo que donnent ces réglages. Elle se précise en une seconde, puis le calcul s'arrête. */
export default function PhotoView({ settings, label, fallback }: { settings: PhotoSettings; label: string; fallback: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<PhotoEngine | null>(null)
  const latest = useRef(settings)
  const [failed, setFailed] = useState(false)
  latest.current = settings

  useEffect(() => {
    const node = canvas.current
    if (!node) return
    let made: PhotoEngine
    try {
      made = new PhotoEngine(node, latest.current)
    } catch {
      setFailed(true)
      return
    }
    engine.current = made
    const box = node.parentElement!
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(1.5, window.devicePixelRatio || 1)
      made.resize(Math.max(2, Math.round(box.clientWidth * ratio)), Math.max(2, Math.round(box.clientHeight * ratio)))
    })
    resize.observe(box)
    const watch = new IntersectionObserver(([entry]) => made.show(entry.isIntersecting))
    watch.observe(box)
    return () => {
      resize.disconnect()
      watch.disconnect()
      made.dispose()
      engine.current = null
    }
  }, [])

  useEffect(() => engine.current?.set(settings), [settings])

  return (
    <div className="absolute inset-0 bg-black">
      {failed ? (
        <p className="grid h-full place-items-center p-8 text-center text-lg text-gray-300">{fallback}</p>
      ) : (
        <canvas ref={canvas} role="img" aria-label={label} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  )
}
