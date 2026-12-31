"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

/** Défilement horizontal natif dont les photos pivotent en perspective. */
export default function Coverflow({ sources, alt }: { sources: string[]; alt: string }) {
  const { t, language } = useLanguage()
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = track.current
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const paint = () => {
      frame = 0
      const middle = node.getBoundingClientRect().left + node.clientWidth / 2
      // Mesurer avant d'écrire évite de recalculer la page à chaque photo.
      const slides = Array.from(node.children) as HTMLElement[]
      const offsets = slides.map((s) => {
        const r = s.getBoundingClientRect()
        return Math.max(-1.6, Math.min(1.6, (r.left + r.width / 2 - middle) / r.width))
      })
      slides.forEach((s, i) => {
        const o = offsets[i]
        const inner = s.firstElementChild as HTMLElement
        inner.style.transform = `perspective(1100px) translateZ(${-Math.abs(o) * 150}px) rotateY(${-o * 34}deg)`
        s.style.zIndex = String(10 - Math.round(Math.abs(o) * 4))
      })
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const slide = node.children[2] as HTMLElement | undefined
    if (slide) node.scrollLeft = slide.offsetLeft - (node.clientWidth - slide.offsetWidth) / 2
    paint()
    node.addEventListener("scroll", queue, { passive: true })
    window.addEventListener("resize", queue)
    return () => {
      cancelAnimationFrame(frame)
      node.removeEventListener("scroll", queue)
      window.removeEventListener("resize", queue)
    }
  }, [language])

  const move = (direction: 1 | -1) => {
    const node = track.current
    const slide = node?.firstElementChild as HTMLElement | null
    node?.scrollBy({ left: direction * (slide?.offsetWidth ?? 300), behavior: "smooth" })
  }

  return (
    <div>
      <div
        ref={track}
        tabIndex={0}
        role="group"
        aria-label={alt}
        className="relative flex snap-x snap-mandatory overflow-x-auto py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
      >
        {sources.map((src) => (
          <div key={src} className="relative w-[74vw] shrink-0 snap-center first:ms-[13vw] last:me-[13vw] md:w-[42vw] md:first:ms-[29vw] md:last:me-[29vw] xl:w-[34rem] xl:first:ms-[calc(50vw-17rem)] xl:last:me-[calc(50vw-17rem)]">
            <div className="relative aspect-[3/2] overflow-hidden rounded-sm border-[6px] border-white bg-black shadow-[0_30px_60px_rgba(0,0,0,.55)]">
              <Image src={src} alt={alt} fill sizes="(max-width: 768px) 74vw, 42vw" quality={70} className="object-cover" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-center gap-3" dir="ltr">
        <button type="button" aria-label={t("home.journey.previousPhoto")} onClick={() => move(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-white/40 text-white transition hover:bg-white hover:text-black">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button type="button" aria-label={t("home.journey.nextPhoto")} onClick={() => move(1)} className="grid h-12 w-12 place-items-center rounded-full border border-white/40 text-white transition hover:bg-white hover:text-black">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  )
}
