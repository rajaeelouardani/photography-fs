"use client"

import Image from "next/image"
import CameraModel from "@/components/camera-model"
import GlowCard from "@/components/glow-card"
import PageTitle from "@/components/page-title"
import SectionHeading from "@/components/section-heading"
import { useLanguage } from "@/contexts/language-context"

const parts = [
  { title: "externalComponents", items: ["body", "lens", "viewfinder", "flash", "lcdScreen"] },
  { title: "internalComponents", items: ["sensor", "mirror", "battery", "memoryCard", "modeDial"] },
]

const kinds = [
  {
    title: "hybridTitle",
    items: ["hybridNoMirror", "hybridEVF", "hybridSize", "hybridFocal", "hybridSilent", "hybridPreview"],
    ideal: "hybridIdeal",
  },
  {
    title: "reflexTitle",
    items: ["reflexMirror", "reflexOVF", "reflexSize", "reflexFocal", "reflexNoise", "reflexVision"],
    ideal: "reflexPreferable",
  },
]

export default function CameraPage() {
  const { t } = useLanguage()
  const c = (key: string) => t(`camera3d.${key}`)

  return (
    <div className="bg-white text-gray-950 dark:bg-gray-950 dark:text-white">
      <PageTitle title={c("title")} subtitle={c("subtitle")} shape="camera" />
      <CameraModel />

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <SectionHeading title={c("guideTitle")} subtitle={c("guideDescription")} className="mb-10" />
        {parts.map((group) => (
          <div key={group.title} className="grid gap-4 border-t border-gray-200 py-8 dark:border-gray-800 md:grid-cols-[17rem_1fr]">
            <h3 className="text-xl font-bold">{c(group.title)}</h3>
            <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {group.items.map((item) => (
                <div key={item}>
                  <dt className="font-bold">{c(item)}</dt>
                  <dd className="mt-1 leading-relaxed text-gray-700 dark:text-gray-300">{c(`${item}Desc`)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </section>

      <section className="bg-gray-100 dark:bg-black">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <SectionHeading title={c("differencesTitle")} className="mb-10" />
          <div className="relative mb-6 aspect-[2/1] overflow-hidden rounded-3xl bg-white">
            <Image
              src="/images/schema-visee-reflex-hybride.jpg"
              alt="Schéma comparatif entre appareil hybride et reflex"
              fill
              sizes="(max-width: 1280px) 100vw, 76rem"
              className="object-contain"
            />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {kinds.map((kind) => (
              <GlowCard key={kind.title} className="bg-white p-6 md:p-8">
                <h3 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">{c(kind.title)}</h3>
                <dl className="mt-4 divide-y divide-gray-200 dark:divide-gray-800">
                  {kind.items.map((item) => (
                    <div key={item} className="py-3">
                      <dt className="font-bold">{c(item)}</dt>
                      <dd className="leading-relaxed text-gray-700 dark:text-gray-300">{c(`${item}Desc`)}</dd>
                    </div>
                  ))}
                </dl>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <SectionHeading title={c("chooseTitle")} subtitle={c("chooseDescription")} className="mb-8" />
        <div className="grid gap-10 md:grid-cols-2">
          {kinds.map((kind) => (
            <div key={kind.ideal}>
              <h3 className="text-xl font-bold">{c(kind.ideal)}</h3>
              <ul className="mt-3 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                {[1, 2, 3, 4].map((n) => (
                  <li key={n} className="py-3 text-gray-700 dark:text-gray-300">{c(`${kind.ideal}${n}`)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
