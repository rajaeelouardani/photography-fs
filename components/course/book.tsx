"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { courseContent } from "@/lib/course"
import { cn } from "@/lib/utils"

const PAGES = 34
const source = (page: number) => `/images/cours/livre/${page}.webp`

/**
 * Le PDF du cours, à feuilleter en 3D : deux pages de face sur grand écran, une seule sur téléphone.
 * Le livre est en français, il se lit donc de gauche à droite dans toutes les langues.
 */
export default function Book() {
  const { language } = useLanguage()
  const c = courseContent[language]
  const [wide, setWide] = useState(true)
  /** Première page visible. En double page : 1, 2, 4, 6… */
  const [page, setPage] = useState(1)
  const [moving, setMoving] = useState<number | null>(null)
  const swipe = useRef<number | null>(null)

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)")
    const update = () => {
      setWide(query.matches)
      if (query.matches) setPage((p) => (p > 1 ? p - (p % 2) : 1))
    }
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  const perLeaf = wide ? 2 : 1
  const leaves = PAGES / perLeaf
  const turned = wide ? Math.floor(page / 2) : page - 1
  const last = wide ? leaves : leaves - 1

  const go = (step: 1 | -1) => {
    const next = turned + step
    if (next < 0 || next > last) return
    setMoving(step > 0 ? turned : next)
    setPage(wide ? Math.max(1, next * 2) : next + 1)
  }

  const shown = wide && turned > 0 && turned < leaves ? `${page}–${page + 1}` : `${page}`

  return (
    <div
      role="group"
      aria-label={c.bookOpen}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1)
        if (e.key === "ArrowLeft") go(-1)
      }}
    >
      <div
        dir="ltr"
        className="relative mx-auto w-full max-w-[25rem] touch-pan-y select-none [perspective:2200px] md:max-w-[56rem]"
        onPointerDown={(e) => (swipe.current = e.clientX)}
        onPointerUp={(e) => {
          const moved = e.clientX - (swipe.current ?? e.clientX)
          swipe.current = null
          if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1)
          // Un simple clic tourne la page du côté touché.
          else if (wide) go(e.clientX - e.currentTarget.getBoundingClientRect().left > e.currentTarget.clientWidth / 2 ? 1 : -1)
        }}
      >
        <div
          className="relative aspect-[210/297] cursor-pointer transition-transform duration-1000 ease-[cubic-bezier(0.3,0,0.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none md:aspect-[420/297]"
          style={{ transform: `translateX(${!wide ? 0 : turned === 0 ? -25 : turned === leaves ? 25 : 0}%) rotateX(${wide ? 9 : 0}deg)` }}
        >
          {Array.from({ length: leaves }, (_, i) => {
            const open = i < turned
            const near = Math.abs(i - turned) <= 2
            const front = i * perLeaf + 1
            return (
              <div
                key={`${wide}-${i}`}
                aria-hidden="true"
                className={cn(
                  "book-leaf absolute inset-y-0 end-0 w-full origin-left [transform-style:preserve-3d] md:w-1/2",
                  !near && "invisible",
                )}
                style={
                  {
                    // Les feuilles sont empilées en profondeur ; celle qui tourne passe devant.
                    transform: `translateZ(${i === moving ? 3 : (open ? i - turned : turned - i) * 0.6}px) rotateY(${open ? -180 : 0}deg)`,
                    zIndex: i === moving ? 50 : 20 - Math.abs(open ? turned - 1 - i : i - turned),
                  } as CSSProperties
                }
                onTransitionEnd={() => i === moving && setMoving(null)}
              >
                {near && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={source(front)} alt="" draggable={false} className="absolute inset-0 h-full w-full rounded-e-md outline outline-1 -outline-offset-1 outline-white/25 [backface-visibility:hidden]" />
                    {wide ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={source(front + 1)} alt="" draggable={false} className="absolute inset-0 h-full w-full rounded-s-md outline outline-1 -outline-offset-1 outline-white/25 [backface-visibility:hidden] [transform:rotateY(180deg)]" />
                    ) : (
                      <span className="absolute inset-0 rounded-s-md bg-gray-200 [backface-visibility:hidden] [transform:rotateY(180deg)]" />
                    )}
                    <span className="book-shade absolute inset-0 [backface-visibility:hidden]" />
                    <span className="book-shade absolute inset-0 -scale-x-100 [backface-visibility:hidden] [transform:rotateY(180deg)]" />
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
      <div dir="ltr" className="mt-8 flex items-center justify-center gap-5">
        {([-1, 1] as const).map((step) => {
          const Arrow = step < 0 ? ArrowLeft : ArrowRight
          return (
            <button
              key={step}
              type="button"
              aria-label={step < 0 ? c.bookPrevious : c.bookNext}
              disabled={turned + step < 0 || turned + step > last}
              onClick={() => go(step)}
              className={cn(
                "inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/60 text-white transition hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:pointer-events-none disabled:opacity-30",
                step > 0 && "order-3",
              )}
            >
              <Arrow className="h-5 w-5" />
            </button>
          )
        })}
        <p dir="auto" aria-live="polite" className="order-2 min-w-32 text-center font-semibold tabular-nums">
          {c.page} <bdi>{shown}</bdi> / {PAGES}
        </p>
      </div>
    </div>
  )
}
