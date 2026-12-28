"use client"

import Image from "next/image"
import Link from "next/link"
import PageTitle from "@/components/page-title"
import Tilt from "@/components/tilt"
import { pill } from "@/components/ui/button-classes"
import { useLanguage } from "@/contexts/language-context"

const competitions = [
  {
    id: 1,
    title: "Concours des Clubs de l'Université Moulay Ismail",
    date: "10 avril 2025",
    place: "1er Prix",
    category: "Vidéographie",
    description: "Meilleure vidéo créative des clubs, on a eu le premier prix parmi +90 clubs de l'UMI.",
    image: "/images/competition-award.jpeg",
    participants: ["Rajae Elouardani", "Reda Sahli", "Youssef Tissirallah"],
  },
]

export default function CompetitionsPage() {
  const { t } = useLanguage()

  return (
    <div className="bg-white text-gray-950 dark:bg-gray-950 dark:text-white">
      <PageTitle title={t("competitions.title")} subtitle={t("competitions.subtitle")} shape="cup" />
      <div className="mx-auto max-w-7xl space-y-20 px-5 py-12 md:px-8 md:py-20">
        {competitions.map((competition) => (
          <article key={competition.id} className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <Tilt amount={8}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image
                  src={competition.image}
                  alt={competition.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  quality={75}
                  className="object-cover"
                />
                <p className="font-display absolute bottom-4 start-4 rounded-full bg-black px-6 py-3 text-2xl font-extrabold text-white md:bottom-6 md:start-6 md:text-4xl">
                  {competition.place}
                </p>
              </div>
            </Tilt>
            <div>
              <h2 dir="auto" className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{competition.title}</h2>
              <p className="mt-2 text-lg font-medium text-red-600 dark:text-red-400">{competition.date}</p>
              <p dir="auto" className="mt-5 text-lg leading-relaxed text-gray-700 dark:text-gray-300">{competition.description}</p>
              <dl className="mt-8 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-4">
                  <dt className="text-gray-600 dark:text-gray-400">{t("competitions.category")}</dt>
                  <dd className="font-semibold">{competition.category}</dd>
                </div>
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-4">
                  <dt className="text-gray-600 dark:text-gray-400">{t("competitions.participants")}</dt>
                  <dd>
                    <ul className="space-y-1 font-semibold">
                      {competition.participants.map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
              <Link href="/videos" className={`${pill.solid} mt-8`}>{t("nav.videos")}</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
