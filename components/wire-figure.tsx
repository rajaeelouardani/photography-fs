"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { wireShapes, type WireShape } from "@/lib/wire-shapes"

const ASSEMBLY = 1600

/** Dessin de points et de fils qui s'assemble, tourne lentement et suit la souris. Blanc, pour un fond noir. */
export default function WireFigure({ shape, className }: { shape: WireShape; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const lines = wireShapes[shape]().map((points) =>
      points.map((p) => {
        // Point de départ : dispersé sur une sphère autour de la forme.
        const a = Math.random() * Math.PI * 2
        const z = Math.random() * 2 - 1
        const r = Math.sqrt(1 - z * z) * (1.5 + Math.random())
        return { to: p, from: [Math.cos(a) * r, Math.sin(a) * r, z * 1.8], late: Math.random() * 0.45 }
      }),
    )
    const dust = Array.from({ length: 70 }, () => {
      const a = Math.random() * Math.PI * 2
      const r = 1.05 + Math.random() * 0.5
      return [Math.cos(a) * r, (Math.random() * 2 - 1) * 1.2, Math.sin(a) * r]
    })

    let size = 0
    let frame = 0
    let start = 0
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    const draw = (now: number) => {
      if (!start) start = now
      const time = still ? 0 : (now - start) / 1000
      const grow = still ? 1 : Math.min(1, (now - start) / ASSEMBLY)
      mouse.x += (mouse.tx - mouse.x) * 0.06
      mouse.y += (mouse.ty - mouse.y) * 0.06
      const yaw = -0.5 + Math.sin(time * 0.35) * 0.5 + mouse.x * 0.6
      const pitch = 0.22 + Math.sin(time * 0.27) * 0.08 + mouse.y * 0.35
      const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)]
      const scale = size * 0.36
      const project = (x: number, y: number, z: number) => {
        const x1 = x * cy + z * sy
        const z1 = z * cy - x * sy
        const y1 = y * cp - z1 * sp
        const z2 = z1 * cp + y * sp
        const f = 3.6 / (3.6 - z2)
        return [size / 2 + x1 * f * scale, size / 2 - y1 * f * scale, z2] as const
      }
      ctx.clearRect(0, 0, size, size)
      ctx.lineWidth = Math.max(1, size / 620)
      ctx.strokeStyle = "#fff"
      ctx.fillStyle = "#fff"

      for (const line of lines) {
        const points = line.map(({ to, from, late }) => {
          const u = Math.max(0, Math.min(1, (grow - late) / 0.55))
          const e = 1 - (1 - u) ** 3
          return project(from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e, from[2] + (to[2] - from[2]) * e)
        })
        const depth = points.reduce((sum, p) => sum + p[2], 0) / points.length
        const near = Math.max(0, Math.min(1, (depth + 1) / 2))
        ctx.globalAlpha = (0.16 + near * 0.42) * grow ** 3
        ctx.beginPath()
        points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
        ctx.stroke()
        for (const [x, y, z] of points) {
          const light = Math.max(0, Math.min(1, (z + 1) / 2))
          ctx.globalAlpha = 0.25 + light * 0.75
          const r = (size / 560) * (0.7 + light * 1.1)
          ctx.fillRect(x - r, y - r, r * 2, r * 2)
        }
      }
      for (const [x, y, z] of dust) {
        const a = time * 0.08
        const p = project(x * Math.cos(a) + z * Math.sin(a), y, z * Math.cos(a) - x * Math.sin(a))
        ctx.globalAlpha = 0.18 + Math.max(0, p[2]) * 0.4
        ctx.fillRect(p[0], p[1], size / 330, size / 330)
      }
      frame = still ? 0 : requestAnimationFrame(draw)
    }

    const resize = new ResizeObserver(() => {
      size = Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1))
      canvas.width = canvas.height = size
      if (still) draw(0)
    })
    resize.observe(canvas)
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(draw)
    })
    watch.observe(canvas)
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      watch.disconnect()
      window.removeEventListener("pointermove", move)
    }
  }, [shape])

  return <canvas ref={ref} aria-hidden="true" className={cn("aspect-square w-full", className)} />
}
