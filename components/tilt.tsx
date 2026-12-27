"use client"

import { useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Incline son contenu vers la souris. Sans effet au toucher. */
export default function Tilt({ children, className, amount = 9 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      className={cn("transition-transform duration-300 ease-out will-change-transform motion-reduce:!transform-none", className)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        ref.current.style.transform = `perspective(1000px) rotateY(${x * amount}deg) rotateX(${-y * amount}deg) translateZ(12px)`
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = ""
      }}
    >
      {children}
    </div>
  )
}
