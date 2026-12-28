"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import Coverflow from "@/components/coverflow"
import GlowCard from "@/components/glow-card"
import PageTitle from "@/components/page-title"
import PDFViewer from "@/components/pdf-viewer"
import SectionHeading from "@/components/section-heading"
import Tilt from "@/components/tilt"
import { pill } from "@/components/ui/button-classes"
import { useLanguage } from "@/contexts/language-context"
import { lessons } from "@/lib/lessons"

const COURSE_URL =
  "https://www.linkedin.com/posts/photography-club-fsm-93a716363_bases-de-la-photographie-pr%C3%A9par%C3%A9-par-rajae-activity-7325119398166372352-KGY6"

const classroom = [1, 2, 3, 4].map((n) => `/images/cours-salle-${n}.jpg`)

export default function CoursesPage() {
  const { t, language } = useLanguage()

  return (
    <div className="bg-white text-gray-950 dark:bg-gray-950 dark:text-white">
      <PageTitle title={t("courses.title")} subtitle={t("courses.subtitle")} shape="book" />

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <SectionHeading title={t("lessons.pathsTitle")} subtitle={t("lessons.pathsSubtitle")} className="mb-10" />
        <div className="grid gap-6 md:grid-cols-3">
          {lessons.map((lesson) => (
            <Tilt key={lesson.href} amount={10}>
              <Link
                href={lesson.href}
                className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-3xl bg-black p-6 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current md:aspect-[3/4] lg:p-8"
              >
                <Image
                  src={lesson.heroImage}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  quality={70}
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black via-black/55 via-45% to-transparent" />
                <span className="relative">
                  <span className="font-display block text-2xl font-extrabold leading-tight tracking-tight lg:text-3xl">{t(lesson.titleKey)}</span>
                  <span className="mt-2 block leading-relaxed text-gray-200">{t(lesson.subtitleKey)}</span>
                  <ArrowRight className="mt-4 h-6 w-6 transition-transform group-hover:translate-x-2 rtl:rotate-180 rtl:group-hover:-translate-x-2" />
                </span>
              </Link>
            </Tilt>
          ))}
        </div>
      </section>

      <section className="bg-gray-100 dark:bg-black">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <SectionHeading title={t("courses.featured")} className="mb-10" />
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
            <div>
              <h3 className="font-display text-3xl font-extrabold leading-tight tracking-tight">{t("courses.courseTitle")}</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                {t("courses.courseAuthor")}, 31 {t("courses.coursePages")}
              </p>
              <p className="mt-5 text-lg leading-relaxed text-gray-700 dark:text-gray-300">{t("courses.courseDescription")}</p>
              <dl className="mt-6 divide-y divide-gray-300 border-y border-gray-300 dark:divide-gray-800 dark:border-gray-800">
                {["techniques", "composition", "practice"].map((key) => (
                  <div key={key} className="grid gap-x-4 py-3 sm:grid-cols-[9rem_1fr]">
                    <dt className="font-bold">{t(`courses.${key}`)}</dt>
                    <dd className="text-gray-700 dark:text-gray-300">{t(`courses.${key}Desc`)}</dd>
                  </div>
                ))}
              </dl>
              <h4 className="mt-6 font-bold">{t("courses.whatYouWillLearn")}</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {["manualSettings", "compositionFraming", "lightManagement", "retouchingTechniques", "photographicStyles", "practicalExercises"].map((key) => (
                  <li key={key} className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium dark:border-gray-700 dark:bg-gray-900">
                    {t(`courses.${key}`)}
                  </li>
                ))}
              </ul>
              <a href={COURSE_URL} target="_blank" rel="noopener noreferrer" className={`${pill.solid} mt-8 py-2`}>
                {t("courses.viewFullCourse")}
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            </div>
            <div className="h-[34rem] overflow-hidden rounded-3xl border border-gray-300 dark:border-gray-800 lg:h-auto lg:min-h-[42rem]">
              <PDFViewer pdfUrl="/Partie1.pdf" title={t("courses.pdfTitle")} showControls currentLang={language || "fr"} className="!rounded-none" />
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-black py-14 text-white dark:bg-gray-950 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[1fr_1.15fr] md:gap-16 md:px-8">
          <SectionHeading title={t("courses.workshopsInImages")} />
          <div className="space-y-4 text-lg leading-relaxed text-gray-300">
            <h3 className="text-xl font-bold text-white">{t("courses.practicalTraining")}</h3>
            <p>{t("courses.practicalTrainingDesc1")}</p>
            <p>{t("courses.practicalTrainingDesc2")}</p>
            <Link href="/contact" className={`${pill.onDark} !mt-6`}>{t("courses.registerWorkshops")}</Link>
          </div>
        </div>
        <div className="mt-6">
          <Coverflow sources={classroom} alt={t("courses.workshopDesc")} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <GlowCard className="grid items-center gap-8 p-6 md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{t("courses.wantMoreResources")}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">{t("courses.moreResourcesDesc")}</p>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/contact" className={pill.solid}>{t("courses.contactForSuggestions")}</Link>
            <a href="https://instagram.com/photographyfsm.pro" target="_blank" rel="noopener noreferrer" className={pill.outline}>
              {t("courses.followInstagram")}
            </a>
          </div>
        </GlowCard>
      </section>
    </div>
  )
}
