"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/** Rangée de filtres ; une pastille glisse vers le filtre choisi. */
export default function FilterTabs<Key extends string>({
  tabs,
  active,
  onChange,
  label,
}: {
  tabs: { key: Key; label: string; count?: number }[]
  active: Key
  onChange: (key: Key) => void
  label: string
}) {
  const row = useRef<HTMLDivElement>(null)
  const [pill, setPill] = useState<{ left: number; top: number; width: number; height: number } | null>(null)

  useLayoutEffect(() => {
    const node = row.current
    if (!node) return
    const place = () => {
      const b = node.querySelector<HTMLElement>('[aria-pressed="true"]')
      if (b) setPill({ left: b.offsetLeft, top: b.offsetTop, width: b.offsetWidth, height: b.offsetHeight })
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(node)
    for (const child of node.children) observer.observe(child)
    return () => observer.disconnect()
  }, [active])

  return (
    <div ref={row} role="group" aria-label={label} className="relative isolate flex flex-wrap gap-2">
      {pill && (
        <span
          aria-hidden="true"
          style={pill}
          className="absolute -z-10 rounded-full bg-black transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none dark:bg-white"
        />
      )}
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          aria-pressed={tab.key === active}
          onClick={() => onChange(tab.key)}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-300",
            tab.key === active
              ? "border-transparent text-white dark:text-black"
              : "border-gray-300 text-gray-800 hover:border-black dark:border-gray-700 dark:text-gray-200 dark:hover:border-white",
          )}
        >
          {tab.label}
          {tab.count !== undefined && <span className="tabular-nums opacity-70">{tab.count}</span>}
        </button>
      ))}
    </div>
  )
}
