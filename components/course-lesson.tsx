"use client"

import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export type LessonStep = {
  image: string
  titleKey: string
  textKey: string
}

export default function CourseLesson({
  titleKey,
  subtitleKey,
  heroImage,
  steps,
}: {
  titleKey: string
  subtitleKey: string
  heroImage: string
  steps: LessonStep[]
}) {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="relative h-[40vh] overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image src={heroImage} alt={t(titleKey)} fill className="object-cover" priority />
        <div className="relative z-20 container mx-auto h-full flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t(titleKey)}</h1>
          <p className="text-xl text-white/90 max-w-2xl">{t(subtitleKey)}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-5xl space-y-16">
        {steps.map((step, index) => (
          <article key={step.titleKey} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className={`relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg ${index % 2 === 1 ? "md:order-2" : ""}`}>
              <Image src={step.image} alt={t(step.titleKey)} fill className="object-cover" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-red-600 dark:text-red-400 mb-2">
                {t("lessons.step")} {index + 1}
              </p>
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t(step.titleKey)}</h2>
              <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">{t(step.textKey)}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
