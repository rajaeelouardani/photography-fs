"use client"

import { useEffect, useRef, useState } from "react"
import Scramble from "@/components/scramble"
import { cn } from "@/lib/utils"

/** Titre de section qui bascule en place quand il arrive à l'écran. */
export default function SectionHeading({ title, subtitle, className }: { title: string; subtitle?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [waiting, setWaiting] = useState(false)

  useEffect(() => {
    const node = ref.current
    // Le titre reste visible sans script, ou s'il est déjà à l'écran.
    if (!node || node.getBoundingClientRect().top < window.innerHeight) return
    setWaiting(true)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setWaiting(false)
      observer.disconnect()
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={cn("max-w-3xl", className)}>
      <div
        className={cn(
          "origin-bottom transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:!transform-none",
          waiting && "[transform:perspective(800px)_translateY(40px)_rotateX(-50deg)]",
        )}
      >
        <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl rtl:leading-[1.35]">
          <Scramble text={title} />
        </h2>
        {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">{subtitle}</p>}
      </div>
    </div>
  )
}
