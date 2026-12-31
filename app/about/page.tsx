"use client"

import Image from "next/image"
import Link from "next/link"
import GlowCard from "@/components/glow-card"
import PageTitle from "@/components/page-title"
import SectionHeading from "@/components/section-heading"
import TeamSection from "@/components/team-section"
import Tilt from "@/components/tilt"
import Timeline from "@/components/timeline"
import { pill } from "@/components/ui/button-classes"
import ValuesIris from "@/components/values-iris"
import { useLanguage } from "@/contexts/language-context"

export default function AboutPage() {
  const { t } = useLanguage()
  const text = "leading-relaxed text-gray-700 dark:text-gray-300"

  const entries = [
    {
      id: "history",
      title: t("about.tabs.history"),
      content: (
        <>
          <Tilt amount={5}>
            <div className="relative aspect-[2/1] overflow-hidden rounded-2xl">
              <Image
                src="/images/workshop-presentation.webp"
                alt="Atelier de formation du Photography Club FSM"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 60vw"
                quality={70}
                className="object-cover"
              />
            </div>
          </Tilt>
          <p className="mt-8 text-xl font-medium leading-relaxed md:text-2xl md:leading-relaxed">{t("about.historyText1")}</p>
          <div className={`mt-6 grid gap-5 lg:grid-cols-3 lg:gap-8 ${text}`}>
            {["2", "3", "4"].map((n) => (
              <p key={n}>{t(`about.historyText${n}`)}</p>
            ))}
          </div>
        </>
      ),
    },
    {
      id: "mission",
      title: t("about.tabs.mission"),
      content: (
        <>
          <p className="text-xl font-medium leading-relaxed md:text-2xl md:leading-relaxed">{t("about.missionText1")}</p>
          <h3 className="mt-8 text-lg font-bold">{t("about.missionMainGoals")}</h3>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {["1", "2", "3", "4"].map((n) => (
              <GlowCard key={n} className="p-6">
                <h4 className="text-lg font-bold leading-snug">{t(`about.missionGoal${n}`)}</h4>
                <p className={`mt-2 ${text}`}>{t(`about.missionGoal${n}Desc`)}</p>
              </GlowCard>
            ))}
          </div>
          <p className={`mt-6 ${text}`}>{t("about.missionText2")}</p>
        </>
      ),
    },
    {
      id: "vision",
      title: t("about.tabs.vision"),
      content: (
        <>
          <blockquote className="font-display text-2xl font-bold leading-snug tracking-tight md:text-[2rem] md:leading-[1.25] rtl:leading-relaxed">
            {t("about.visionQuote")}
          </blockquote>
          <p className={`mt-6 max-w-3xl text-lg ${text}`}>{t("about.visionText1")}</p>
        </>
      ),
    },
    {
      id: "values",
      title: t("about.tabs.values"),
      content: (
        <>
          <p className={`mb-8 max-w-3xl text-lg ${text}`}>{t("about.valuesText1")}</p>
          <ValuesIris />
          <p className={`mt-8 max-w-3xl ${text}`}>{t("about.valuesConclusion")}</p>
        </>
      ),
    },
  ]

  return (
    <div className="overflow-x-clip bg-white text-gray-950 dark:bg-gray-950 dark:text-white">
      <PageTitle title={t("about.title")} subtitle={t("about.heroTagline")} shape="aperture">
        <Link href="#equipe" className={pill.onDark}>{t("nav.ourTeam")}</Link>
      </PageTitle>
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-24">
        <Timeline entries={entries} />
      </div>
      <div id="equipe" className="scroll-mt-20 bg-gray-100 dark:bg-black">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <SectionHeading title={t("about.ourTeam")} subtitle={t("about.teamDescription")} className="mb-10" />
          <TeamSection />
        </div>
      </div>
    </div>
  )
}
