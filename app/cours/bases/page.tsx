"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, Download } from "lucide-react"
import { chapters } from "@/components/course/chapters"
import PageTitle from "@/components/page-title"
import { pill } from "@/components/ui/button-classes"
import { useLanguage } from "@/contexts/language-context"
import { chapterIds, courseContent, COURSE_PDF, type ChapterId } from "@/lib/course"
import { cn } from "@/lib/utils"

export default function BasicsCoursePage() {
  const { language } = useLanguage()
  const c = courseContent[language]
  const [current, setCurrent] = useState<ChapterId>("origins")
  const top = useRef<HTMLDivElement>(null)
  const tabs = useRef<HTMLOListElement>(null)
  const index = chapterIds.indexOf(current)
  const Chapter = chapters[current]

  // Le chapitre est dans l'adresse : on peut le partager, et le bouton Retour fonctionne.
  useEffect(() => {
    const read = () => {
      const id = window.location.hash.slice(1) as ChapterId
      setCurrent(chapterIds.includes(id) ? id : "origins")
    }
    read()
    window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [])

  // Sur téléphone, la rangée de chapitres suit le chapitre ouvert.
  useEffect(() => {
    const row = tabs.current
    const tab = row?.querySelector<HTMLElement>('[aria-current="step"]')
    if (!row || !tab) return
    const [a, b] = [row.getBoundingClientRect(), tab.getBoundingClientRect()]
    row.scrollBy({ left: b.left + b.width / 2 - a.left - a.width / 2, behavior: "smooth" })
  }, [current, language])

  const open = (id: ChapterId) => {
    window.location.hash = id
    top.current?.scrollIntoView({ block: "start", behavior: "instant" })
  }

  return (
    <div className="bg-white text-gray-950 dark:bg-gray-950 dark:text-white">
      <PageTitle title={c.title} subtitle={c.subtitle} shape="camera">
        <button type="button" onClick={() => open(current)} className={pill.onDark}>{c.start}</button>
        <a href={COURSE_PDF} download="Bases-de-la-photographie.pdf" className={pill.outlineOnDark}>
          <Download className="h-4 w-4 shrink-0" />
          {c.download}
        </a>
        <p className="w-full text-gray-300">{c.author}</p>
      </PageTitle>

      <div ref={top} className="mx-auto max-w-7xl scroll-mt-16 px-5 pb-16 md:px-8 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14 lg:pt-14">
        <nav
          aria-label={c.chapters}
          className="sticky top-[4.5rem] z-20 -mx-5 mb-8 border-b border-gray-200 bg-white px-5 dark:border-gray-800 dark:bg-gray-950 md:-mx-8 md:px-8 lg:static lg:mx-0 lg:border-0 lg:px-0"
        >
          <ol ref={tabs} className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] lg:sticky lg:top-28 lg:flex-col lg:gap-1 lg:overflow-visible lg:py-0">
            {chapterIds.map((id, i) => (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  aria-current={id === current ? "step" : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    open(id)
                  }}
                  className={cn(
                    "flex min-h-11 items-center gap-3 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-current lg:whitespace-normal lg:rounded-xl lg:py-2 lg:text-base lg:leading-snug",
                    id === current ? "bg-black text-white dark:bg-white dark:text-black" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-900",
                  )}
                >
                  <span className="w-4 tabular-nums">{i + 1}</span>
                  {c[id].title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article key={current} className="min-w-0">
          <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl rtl:leading-[1.35]">{c[current].title}</h2>
          <p className="mb-8 mt-4 max-w-3xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">{c[current].lead}</p>
          <Chapter c={c} />
          <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-gray-200 pt-6 dark:border-gray-800">
            {index > 0 && (
              <button type="button" onClick={() => open(chapterIds[index - 1])} className={pill.outline}>
                <ArrowLeft className="h-4 w-4 shrink-0 rtl:rotate-180" />
                {c.previous}
              </button>
            )}
            {index < chapterIds.length - 1 && (
              <button type="button" onClick={() => open(chapterIds[index + 1])} className={`${pill.solid} ms-auto`}>
                {c.next} : {c[chapterIds[index + 1]].title}
                <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  )
}
