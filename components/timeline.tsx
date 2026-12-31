"use client"

import { useEffect, useRef, type ReactNode } from "react"
import Scramble from "@/components/scramble"

/** Grands titres dans la marge, avec une ligne qui se remplit au fil de la lecture. */
export default function Timeline({ entries }: { entries: { id: string; title: string; content: ReactNode }[] }) {
  const root = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const paint = () => {
      frame = 0
      if (!root.current || !bar.current) return
      const r = root.current.getBoundingClientRect()
      const done = (window.innerHeight * 0.55 - r.top) / r.height
      bar.current.style.transform = `scaleY(${Math.max(0, Math.min(1, done))})`
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    paint()
    window.addEventListener("scroll", queue, { passive: true })
    window.addEventListener("resize", queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", queue)
      window.removeEventListener("resize", queue)
    }
  }, [])

  return (
    <div ref={root} className="relative">
      <div aria-hidden="true" className="absolute inset-y-0 start-0 w-px bg-gray-200 dark:bg-gray-800 md:start-[17rem] lg:start-[21rem]">
        <div ref={bar} className="h-full w-[3px] origin-top scale-y-0 rounded-full bg-black dark:bg-white" />
      </div>
      {entries.map((entry) => (
        <section key={entry.id} className="pb-14 last:pb-0 md:grid md:grid-cols-[17rem_minmax(0,1fr)] md:pb-20 lg:grid-cols-[21rem_minmax(0,1fr)]">
          <div>
            <h2 className="font-display mb-5 ms-6 text-4xl font-extrabold tracking-tight md:sticky md:top-24 md:mb-0 md:ms-0 md:text-5xl lg:text-6xl rtl:leading-[1.35]">
              <Scramble text={entry.title} />
            </h2>
          </div>
          <div className="ps-6 md:ps-12">{entry.content}</div>
        </section>
      ))}
    </div>
  )
}
