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

/** Étapes numérotées, sur deux colonnes. */
export function Steps({ items }: { items: { name: string; text: string }[] }) {
  return (
    <ol className="grid gap-x-10 md:grid-cols-2">
      {items.map((s, i) => (
        <li key={s.name} className="grid grid-cols-[2.5rem_1fr] border-t border-gray-200 py-5 dark:border-gray-800">
          <span className="font-display text-2xl font-extrabold leading-none">{i + 1}</span>
          <div>
            <h4 className="font-bold">{s.name}</h4>
            <p className="mt-1 leading-relaxed text-gray-700 dark:text-gray-300">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/** Notions courtes sur deux colonnes, avec un raccourci clavier éventuel. */
export function Notes({ items, shortcut }: { items: { name: string; text: string; key?: string }[]; shortcut?: string }) {
  return (
    <dl className="grid gap-x-10 border-t border-gray-200 dark:border-gray-800 md:grid-cols-2">
      {items.map((x) => (
        <div key={x.name} className="border-b border-gray-200 py-4 dark:border-gray-800">
          <dt className="flex items-center justify-between gap-3 font-bold">
            {x.name}
            {x.key && (
              <kbd dir="ltr" className="shrink-0 rounded-md border border-gray-400 px-2 py-0.5 font-sans text-sm font-semibold dark:border-gray-600">
                <span className="sr-only">{shortcut} </span>
                {x.key}
              </kbd>
            )}
          </dt>
          <dd className="mt-1 leading-relaxed text-gray-700 dark:text-gray-300">{x.text}</dd>
        </div>
      ))}
    </dl>
  )
}
