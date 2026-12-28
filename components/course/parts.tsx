"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Scène 3D et ses réglages, sur fond noir. */
export function Lab({ scene, children, ratio = "aspect-[4/3] md:aspect-[3/2]" }: { scene: ReactNode; children: ReactNode; ratio?: string }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-black text-white ring-1 ring-black/10 dark:ring-white/15">
      <div className={cn("relative w-full", ratio)}>{scene}</div>
      <div className="border-t border-white/15 p-5 md:p-7">{children}</div>
    </div>
  )
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  display,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  display?: string
  onChange: (value: number) => void
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="font-semibold">{label}</span>
        {display && <bdi className="font-display text-xl font-extrabold tabular-nums">{display}</bdi>}
      </span>
      <input
        type="range"
        className="course-range mt-1"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  )
}

/** Choix exclusif, pour les panneaux noirs. */
export function Choice({ label, options, value, onChange }: { label: string; options: string[]; value: number; onChange: (index: number) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option, i) => (
        <button
          key={option}
          type="button"
          aria-pressed={i === value}
          onClick={() => onChange(i)}
          className={cn(
            "min-h-11 rounded-full border px-4 py-1.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
            i === value ? "border-white bg-white text-black" : "border-white/35 text-white hover:border-white",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export function Switch({ label, on, onChange }: { label: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="inline-flex min-h-11 items-center gap-3 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <span className={cn("relative h-7 w-12 rounded-full border border-white transition-colors", on ? "bg-white" : "bg-transparent")}>
        <span className={cn("absolute top-1 h-[1.125rem] w-[1.125rem] rounded-full transition-all", on ? "start-6 bg-black" : "start-1 bg-white")} />
      </span>
      {label}
    </button>
  )
}

export function Heading({ children }: { children: ReactNode }) {
  return <h3 className="font-display mb-5 mt-12 text-2xl font-extrabold leading-tight tracking-tight md:text-3xl rtl:leading-snug">{children}</h3>
}

/** Liste « nom, explication » sur des lignes. */
export function Rows({ items }: { items: { name: string; text: string }[] }) {
  return (
    <dl className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
      {items.map((item) => (
        <div key={item.name} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[13rem_1fr]">
          <dt className="font-bold">{item.name}</dt>
          <dd className="leading-relaxed text-gray-700 dark:text-gray-300">{item.text}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Dates sur une pellicule que l'on fait défiler. */
export function FilmStrip({ items, label }: { items: { date: string; text: string }[]; label: string }) {
  const holes = <div aria-hidden="true" className="h-3 film-holes" />
  return (
    <div
      tabIndex={0}
      role="group"
      aria-label={label}
      className="-mx-5 overflow-x-auto px-5 pb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-current md:mx-0 md:px-0"
    >
      <div className="w-max min-w-full rounded-lg bg-black py-3 text-white dark:ring-1 dark:ring-white/20">
        {holes}
        <ol className="flex gap-2 px-2 py-3">
          {items.map((item) => (
            <li key={item.date} className="w-60 shrink-0 rounded bg-white p-5 text-black md:w-64">
              <p className="font-display text-2xl font-extrabold tracking-tight">{item.date}</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-gray-800">{item.text}</p>
            </li>
          ))}
        </ol>
        {holes}
      </div>
    </div>
  )
}
