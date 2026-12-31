"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

const STEP_PX = 190

/** Les logos sur un anneau qui tourne ; on peut le faire glisser. Décoratif : la liste complète suit sur la page. */
export default function LogoRing({ logos }: { logos: { name: string; logo: string; dark?: boolean }[] }) {
  const ring = useRef<HTMLDivElement>(null)
  const area = useRef<HTMLDivElement>(null)
  // Deux fois la liste : l'anneau est assez large pour remplir la bande.
  const tiles = [...logos, ...logos]
  const step = 360 / tiles.length
  const radius = Math.round(STEP_PX / 2 / Math.tan(Math.PI / tiles.length))

  useEffect(() => {
    const node = area.current
    if (!node) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let [angle, speed, frame, last, held] = [0, 0, 0, 0, null as number | null]
    const cruise = still ? 0 : -6

    const paint = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (held === null) {
        speed += (cruise - speed) * Math.min(1, dt * 1.6)
        angle += speed * dt
      }
      if (ring.current) ring.current.style.transform = `translateZ(${-radius}px) rotateX(-7deg) rotateY(${angle}deg)`
      frame = requestAnimationFrame(paint)
    }
    const down = (e: PointerEvent) => {
      held = e.clientX
    }
    const move = (e: PointerEvent) => {
      if (held === null) return
      const turn = (e.clientX - held) * 0.1
      held = e.clientX
      angle += turn
      speed = Math.max(-160, Math.min(160, turn * 45))
    }
    const up = () => {
      held = null
    }
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(paint)
    })
    watch.observe(node)
    node.addEventListener("pointerdown", down)
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", up)
    return () => {
      cancelAnimationFrame(frame)
      watch.disconnect()
      node.removeEventListener("pointerdown", down)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", up)
    }
  }, [radius])

  return (
    <div
      ref={area}
      aria-hidden="true"
      dir="ltr"
      className="relative h-60 cursor-grab touch-pan-y select-none overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [perspective:1500px] active:cursor-grabbing md:h-72"
    >
      <div ref={ring} className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]" style={{ transform: `translateZ(${-radius}px) rotateX(-7deg)` }}>
        {tiles.map((logo, i) => (
          <div
            key={i}
            style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
            className={cn("absolute -ms-[82px] -mt-[58px] h-[116px] w-[164px] rounded-2xl border border-white/20", logo.dark ? "bg-black" : "bg-white")}
          >
            <Image src={logo.logo} alt="" fill sizes="180px" draggable={false} className="object-contain p-4" />
          </div>
        ))}
      </div>
    </div>
  )
}
