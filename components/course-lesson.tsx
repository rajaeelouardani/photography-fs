"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import PageTitle from "@/components/page-title"
import { useLanguage } from "@/contexts/language-context"
import { lessons, type Lesson } from "@/lib/lessons"
import { cn } from "@/lib/utils"

/** Les étapes défilent ; sur ordinateur, une photo reste en place et change avec l'étape lue. */
export default function CourseLesson({ id }: { id: Lesson["id"] }) {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const list = useRef<HTMLOListElement>(null)
  const lesson = lessons.find((l) => l.id === id)!
  const steps = lesson.images.map((image, i) => ({
    image: `/images/cours/${image}.jpg`,
    title: t(`lessons.${id}.s${i + 1}title`),
    text: t(`lessons.${id}.s${i + 1}text`),
  }))

  useEffect(() => {
    const items = Array.from(list.current?.children ?? [])
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(items.indexOf(entry.target))
      },
      { rootMargin: "-42% 0px -57% 0px" },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="bg-white text-gray-950 dark:bg-gray-950 dark:text-white">
      <PageTitle title={t(lesson.titleKey)} subtitle={t(lesson.subtitleKey)} shape={lesson.shape} />

      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-2">
        <div className="hidden lg:block">
          <div className="sticky top-28 [perspective:1400px]">
            <div className="relative aspect-[4/3] [transform-style:preserve-3d]">
              {steps.map((step, i) => (
                <div
                  key={step.image}
                  className={cn(
                    "absolute inset-0 overflow-hidden rounded-3xl bg-black transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                    i === active && "opacity-100",
                    i < active && "opacity-0 [transform:rotateX(38deg)_translateY(-22%)]",
                    i > active && "opacity-0 [transform:rotateX(-38deg)_translateY(22%)]",
                  )}
                >
                  <Image src={step.image} alt={step.title} fill sizes="50vw" quality={75} className="object-cover" />
                </div>
              ))}
            </div>
            <div aria-hidden="true" className="mt-6 flex gap-2">
              {steps.map((step, i) => (
                <span
                  key={step.image}
                  className={cn("h-1 flex-1 rounded-full transition-colors duration-500", i <= active ? "bg-black dark:bg-white" : "bg-gray-200 dark:bg-gray-800")}
                />
              ))}
            </div>
          </div>
        </div>

        <ol ref={list} className="space-y-12 lg:space-y-0">
          {steps.map((step, i) => (
            <li
              key={step.image}
              className={cn("transition-opacity duration-500 lg:flex lg:min-h-[19rem] lg:flex-col lg:justify-center lg:py-6", i !== active && "lg:opacity-75")}
            >
              <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl lg:hidden">
                <Image src={step.image} alt="" fill sizes="100vw" quality={70} className="object-cover" />
              </div>
              <p className="font-semibold text-gray-600 dark:text-gray-400">
                {t("lessons.step")} {i + 1}
              </p>
              <h2 className="font-display mt-1 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{step.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-gray-700 dark:text-gray-300">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <nav className="grid bg-black text-white md:grid-cols-2">
        {lessons
          .filter((other) => other.id !== id)
          .map((other) => (
            <Link
              key={other.id}
              href={other.href}
              className="group relative isolate flex min-h-44 items-center justify-between gap-6 overflow-hidden px-5 py-8 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white md:min-h-64 md:px-10"
            >
              <Image
                src={other.heroImage}
                alt=""
                fill
                sizes="50vw"
                quality={60}
                className="-z-10 object-cover opacity-45 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-60"
              />
              <span className="font-display text-2xl font-extrabold tracking-tight md:text-4xl">{t(other.titleKey)}</span>
              <ArrowRight className="h-8 w-8 shrink-0 transition-transform group-hover:translate-x-2 rtl:rotate-180 rtl:group-hover:-translate-x-2" />
            </Link>
          ))}
      </nav>
    </div>
  )
}
