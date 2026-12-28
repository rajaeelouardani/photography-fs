"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Download, ExternalLink } from "lucide-react"
import Book from "@/components/course/book"
import Coverflow from "@/components/coverflow"
import GlowCard from "@/components/glow-card"
import PageTitle from "@/components/page-title"
import SectionHeading from "@/components/section-heading"
import Tilt from "@/components/tilt"
import { pill } from "@/components/ui/button-classes"
import { useLanguage } from "@/contexts/language-context"
import { courseContent, COURSE_PDF } from "@/lib/course"
import { lessons } from "@/lib/lessons"

const COURSE_URL =
  "https://www.linkedin.com/posts/photography-club-fsm-93a716363_bases-de-la-photographie-pr%C3%A9par%C3%A9-par-rajae-activity-7325119398166372352-KGY6"

const classroom = [1, 2, 3, 4].map((n) => `/images/cours-salle-${n}.jpg`)

export default function CoursesPage() {
  const { t, language } = useLanguage()
  const course = courseContent[language]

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

      <section className="overflow-hidden bg-black bg-[radial-gradient(55%_45%_at_50%_58%,#3d3d3d,transparent)] text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <div className="mb-12 grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.1fr_1fr]">
            <SectionHeading title={course.title} />
            <div>
              <p className="text-lg leading-relaxed text-gray-300">{t("courses.courseDescription")}</p>
              <p className="mt-2 text-gray-300">{course.author}</p>
            </div>
          </div>
          <Book />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/cours/bases" className={pill.onDark}>
              {course.bookOpen}
              <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
            </Link>
            <a href={COURSE_PDF} download="Bases-de-la-photographie.pdf" className={pill.outlineOnDark}>
              <Download className="h-4 w-4 shrink-0" />
              {course.download}
            </a>
            <a href={COURSE_URL} target="_blank" rel="noopener noreferrer" className={pill.outlineOnDark}>
              {t("courses.viewFullCourse")}
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-t border-white/15 bg-black py-14 text-white dark:bg-gray-950 md:py-20">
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
