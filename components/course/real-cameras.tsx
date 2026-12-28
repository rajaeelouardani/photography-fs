"use client"

import { useState } from "react"
import Image from "next/image"
import type { CourseContent } from "@/lib/course"
import { cameras, type CameraView } from "@/lib/course/cameras"
import { cn } from "@/lib/utils"
import { Choice } from "./parts"

/** Auteur et licence, obligatoires pour ces photos. */
export function Credit({ view, c, className }: { view: CameraView; c: CourseContent; className?: string }) {
  const { author, license, licenseUrl, source } = view.credit
  return (
    <p className={cn("text-sm", className)}>
      {c.cameras.credits} : <bdi>{author}</bdi>,{" "}
      <a href={source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{c.cameras.source}</a>,{" "}
      <a href={licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2"><bdi>{license}</bdi></a>
    </p>
  )
}

/** De vrais boîtiers à explorer : un repère touché rapproche la photo et explique la pièce. */
export default function RealCameras({ c }: { c: CourseContent }) {
  const t = c.cameras
  const [brand, setBrand] = useState(0)
  const [index, setIndex] = useState(0)
  const [part, setPart] = useState<number | null>(null)
  const views = cameras[brand].views
  const view = views[index]
  const picked = part === null ? null : view.parts[part]
  const zoom = picked ? 1.8 : 1

  return (
    <div className="overflow-hidden rounded-3xl bg-black text-white dark:ring-1 dark:ring-white/15">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5 md:px-7">
        <Choice
          label={t.brand}
          options={cameras.map((x) => x.brand)}
          value={brand}
          onChange={(i) => {
            setBrand(i)
            setIndex(0)
            setPart(null)
          }}
        />
        <Choice
          label={t.view}
          options={views.map((x) => t[x.view])}
          value={index}
          onChange={(i) => {
            setIndex(i)
            setPart(null)
          }}
        />
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <div dir="ltr" className="relative aspect-[4/3] self-start overflow-hidden bg-white [perspective:1400px]">
          <div key={view.photo} className="flip-in absolute inset-0">
            <div
              className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              style={{ transform: `scale(${zoom})`, transformOrigin: picked ? `${picked.x}% ${picked.y}%` : "50% 50%" }}
            >
              <Image src={view.photo} alt={`${view.model}, ${t[view.view]}`} fill sizes="(max-width: 1024px) 100vw, 60vw" quality={80} className="object-cover" />
              {view.parts.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={t.parts[p.id].name}
                  aria-pressed={i === part}
                  onClick={() => setPart(i === part ? null : i)}
                  style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `translate(-50%, -50%) scale(${1 / zoom})` }}
                  className={cn(
                    "absolute grid h-7 w-7 place-items-center rounded-full border-2 text-xs font-bold tabular-nums shadow-md transition-transform duration-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:h-9 md:w-9 md:text-sm",
                    i === part ? "z-10 !h-14 !w-14 border-4 border-red-600 text-transparent" : "border-black bg-white text-black hover:bg-black hover:text-white",
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col p-5 md:p-7">
          <p className="font-display text-2xl font-extrabold tracking-tight"><bdi>{view.model}</bdi></p>
          <div aria-live="polite" className="mt-3 min-h-32">
            {picked ? (
              <>
                <p className="text-lg font-bold">{t.parts[picked.id].name}</p>
                <p className="mt-1 leading-relaxed text-gray-200">{t.parts[picked.id].text}</p>
              </>
            ) : (
              <p className="leading-relaxed text-gray-300">{t.text}</p>
            )}
          </div>
          <ol className="mt-3 flex flex-wrap gap-2">
            {view.parts.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  aria-pressed={i === part}
                  onClick={() => setPart(i === part ? null : i)}
                  className={cn(
                    "min-h-11 rounded-full border px-3 py-1 text-start text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:min-h-9",
                    i === part ? "border-white bg-white text-black" : "border-white/30 hover:border-white",
                  )}
                >
                  <span className="me-1.5 font-bold tabular-nums">{i + 1}</span>
                  {t.parts[p.id].name}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Credit view={view} c={c} className="border-t border-white/15 px-5 py-3 text-gray-300 md:px-7" />
    </div>
  )
}
