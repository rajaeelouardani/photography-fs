"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import Link from "next/link"
import Scramble from "@/components/scramble"
import { cn } from "@/lib/utils"
import { beats, photoZ, tunnelZ } from "@/lib/lens-path"
import { photos, type PhotoCategory } from "@/lib/photos"
import { use3D, useOnScreen } from "@/hooks/use-3d"
import { useLanguage } from "@/contexts/language-context"

const Scene = dynamic(() => import("@/components/three/lens-journey-scene"), { ssr: false })

const pick = (category: PhotoCategory, ...numbers: number[]) => numbers.map((n) => photos[category][n - 1])

/** Les étapes traversées dans l'objectif, deux photos par univers pour un trajet court. */
const stops: { category: PhotoCategory; sources: string[] }[] = [
  { category: "portrait", sources: pick("portrait", 5, 1) },
  { category: "landscape", sources: pick("landscape", 5, 4) },
  { category: "architecture", sources: pick("architecture", 3, 4) },
  { category: "sessions", sources: pick("sessions", 1, 2) },
]
const sources = stops.flatMap((s) => s.sources)

export default function LensJourney() {
  const { t, language } = useLanguage()
  const section = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const [entered, setEntered] = useState(false)
  const [stop, setStop] = useState(-1)
  const [ready, setReady] = useState(false)
  const enabled = use3D({ motion: true })
  const running = useOnScreen(section)
  const onReady = useCallback(() => setReady(true), [])

  useEffect(() => {
    if (!enabled) return
    const update = () => {
      const node = section.current
      if (!node) return
      const travel = node.offsetHeight - window.innerHeight
      const p = Math.min(1, Math.max(0, (window.scrollY - node.offsetTop) / travel))
      progress.current = p
      setEntered(p > 0.07)
      let index = -1
      if (p >= beats.through - 0.02) {
        const z = tunnelZ(p, sources.length)
        const photo = sources.findIndex((_, i) => photoZ(i) < z - 1.4)
        let count = 0
        if (photo >= 0) index = stops.findIndex((s) => photo < (count += s.sources.length))
        else index = stops.length
      }
      setStop(index)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [enabled])

  return (
    <section
      ref={section}
      className={cn("relative bg-gray-100 dark:bg-black", enabled === false ? "h-[calc(100svh-7rem)] min-h-[600px]" : "h-[260vh]")}
    >
      <div className="sticky top-0 h-[100svh] max-h-full overflow-hidden bg-[radial-gradient(circle_at_68%_42%,#ffffff_0%,#f1f1f2_45%,#cfcfd2_100%)] text-black dark:bg-[radial-gradient(circle_at_68%_46%,#77777b_0%,#2b2b2e_42%,#0a0a0b_100%)] dark:text-white">
        {enabled === false && (
          <Image
            src="/images/reflex-club.webp"
            alt=""
            width={1200}
            height={916}
            priority
            className="absolute left-1/2 top-2 w-[min(94vw,560px)] -translate-x-1/2 md:left-auto md:right-[3vw] md:top-1/2 md:w-[50vw] md:max-w-[860px] md:-translate-y-[56%] md:translate-x-0 rtl:md:left-[3vw] rtl:md:right-auto"
          />
        )}
        {enabled && (
          <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")} aria-hidden="true">
            <Scene progress={progress} sources={sources} running={running} rtl={language === "ar"} onReady={onReady} />
          </div>
        )}

        <div
          className={cn(
            "absolute inset-0 mx-auto flex max-w-7xl items-end px-5 pb-28 transition duration-500 md:items-center md:px-8 md:pb-24",
            entered && "pointer-events-none -translate-y-10 opacity-0",
          )}
          inert={entered}
        >
          <div className="max-w-[34rem]">
            <h1 className="font-display text-[clamp(2.6rem,6.4vw,5.4rem)] font-extrabold leading-[0.95] tracking-tight">
              Photography Club FSM
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-gray-800 dark:text-gray-200 md:text-xl"><Scramble text={t("home.hero.tagline")} /></p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/inscription"
                className="inline-flex min-h-12 items-center rounded-full bg-black px-7 font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              >
                {t("home.hero.joinClub")}
              </Link>
              <Link
                href="/gallery"
                className="inline-flex min-h-12 items-center rounded-full border border-black px-7 font-semibold text-black transition hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              >
                {t("home.hero.discoverGallery")}
              </Link>
            </div>
          </div>
        </div>

        {enabled && (
          <>
            <p
              className={cn(
                "pointer-events-none absolute inset-x-0 bottom-8 mx-auto max-w-7xl px-5 text-sm font-medium transition-opacity duration-500 md:px-8 rtl:pr-24 rtl:md:pr-24",
                entered && "opacity-0",
              )}
            >
              {t("home.journey.hint")}
            </p>
            <div className="pointer-events-none absolute inset-x-0 bottom-8 mx-auto flex max-w-7xl items-end justify-between gap-4 px-5 md:px-8 rtl:pr-24 rtl:md:pr-24">
              <div className="relative h-16 flex-1" aria-hidden="true">
                {stops.map((s, i) => (
                  <p
                    key={s.category}
                    className={cn(
                      "font-display absolute bottom-0 text-white start-0 text-3xl font-extrabold tracking-tight [text-shadow:0_2px_24px_rgba(0,0,0,.8)] transition duration-500 md:text-6xl",
                      stop === i ? "translate-y-0 opacity-100" : stop > i ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0",
                    )}
                  >
                    {t(`gallery.categories.${s.category}`)}
                  </p>
                ))}
              </div>
              <a
                href="#about"
                tabIndex={entered ? 0 : -1}
                className={cn(
                  "inline-flex ltr:mr-20 min-h-11 items-center rounded-full bg-black/60 px-5 text-sm font-semibold text-white transition hover:bg-black",
                  entered ? "pointer-events-auto opacity-100" : "opacity-0",
                )}
              >
                {t("home.journey.skip")}
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
