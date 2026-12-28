"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Carte dont le contour s'éclaire à l'endroit de la souris. */
export default function GlowCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("glow-card relative rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900", className)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`)
      }}
    >
      {children}
    </div>
  )
}
