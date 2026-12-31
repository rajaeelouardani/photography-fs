"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Instagram } from "lucide-react"
import Tilt from "@/components/tilt"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"

// Données de l'équipe
const teamMembers: { id: number; name: string; key: string; image: string; instagram?: string }[] = [
  {
    id: 1,
    name: "Rajae Elouardani",
    key: "rajae",
    image: "/images/president photography.jpg",
    instagram: "https://www.instagram.com/rajaeelouardani/",
  },
  {
    id: 2,
    name: "Reda Sahli",
    key: "reda",
    image: "/images/Sahli reda .jpg",
    instagram: "https://www.instagram.com/sahli_reda_/",
  },
  {
    id: 3,
    name: "Hamza Zouhri",
    key: "hamza",
    image: "/images/hamza-zouhri.jpeg",
    instagram: "https://www.instagram.com/ajax4222/",
  },
  {
    id: 4,
    name: "Aya Challou",
    key: "aya",
    image: "/images/aya-challou.jpeg",
    instagram: "https://www.instagram.com/ch_ayaa/",
  },
  {
    id: 6,
    name: "Adam Jabal",
    key: "adam",
    image: "/images/Adam Jabal.jpg",
    instagram: "https://www.instagram.com/adem_j1b1l?igsh=MW9qbHE0c3B6M210bQ==",
  },
  {
    id: 11,
    name: "Adam Hassain",
    key: "adamHassain",
    image: "/images/adam-hassain.jpg",
  },
  {
    id: 7,
    name: "Karim Charrou",
    key: "karim",
    image: "/images/kARIM Charrou.jpg",
  },
  {
    id: 8,
    name: "Ichrak Laassiri",
    key: "ichrak",
    image: "/images/Ichrak.jpg",
  },
  {
    id: 9,
    name: "Adnan Sadiki",
    key: "adnan",
    image: "/images/adnan sadiki.jpg",
  },
  {
    id: 10,
    name: "Ammali Roqia",
    key: "roqia",
    image: "/images/ammali roqia.JPG",
  },
]

/** Photos en pied : le visage est en haut du cadre. */
const topAligned = new Set(["aya", "adamHassain"])

/** Une fiche à la fois, et toute l'équipe en vignettes à côté. */
export default function TeamSection() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const member = teamMembers[active]
  const move = (step: number) => setActive((active + step + teamMembers.length) % teamMembers.length)
  const face = (key: string) => (topAligned.has(key) ? "object-top" : "object-center")

  return (
    <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
      <Tilt amount={5}>
        <article
          key={member.id}
          aria-live="polite"
          className="flip-in grid h-full overflow-hidden rounded-3xl bg-black text-white dark:bg-gray-900 sm:grid-cols-[1fr_1.05fr]"
        >
          <div className="relative min-h-[21rem] sm:min-h-[30rem]">
            <Image
              src={member.image}
              alt={member.name}
              fill
              sizes="(max-width: 640px) 100vw, 30vw"
              quality={70}
              className={cn("object-cover", face(member.key))}
            />
          </div>
          <div className="flex min-h-[19rem] flex-col p-6 md:p-8">
            <h3 className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{member.name}</h3>
            <p className="mt-2 font-semibold text-gray-300">{t(`about.teamMembers.${member.key}.role`)}</p>
            <p className="mt-5 leading-relaxed text-gray-300">{t(`about.teamMembers.${member.key}.bio`)}</p>
            <div className="mt-auto flex items-center gap-3 pt-6">
              <button
                type="button"
                aria-label={t("about.previousMember")}
                onClick={() => move(-1)}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/40 transition hover:bg-white hover:text-black"
              >
                <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                aria-label={t("about.nextMember")}
                onClick={() => move(1)}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/40 transition hover:bg-white hover:text-black"
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-180" />
              </button>
              {member.instagram && (
                <a
                  href={member.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${member.name}`}
                  className="ms-auto grid h-12 w-12 place-items-center rounded-full bg-white text-black transition hover:bg-gray-200"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </article>
      </Tilt>

      <ul className="grid grid-cols-4 content-center gap-x-3 gap-y-4 sm:grid-cols-5 lg:grid-cols-3 xl:grid-cols-4">
        {teamMembers.map((m, i) => (
          <li key={m.id}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className="group block w-full text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              <span
                className={cn(
                  "relative block aspect-square overflow-hidden rounded-xl transition duration-300",
                  i === active
                    ? "ring-[3px] ring-black ring-offset-2 ring-offset-gray-100 dark:ring-white dark:ring-offset-black"
                    : "grayscale group-hover:grayscale-0",
                )}
              >
                <Image src={m.image} alt="" fill sizes="120px" quality={65} className={cn("object-cover", face(m.key))} />
              </span>
              <span className={cn("mt-2 block text-sm leading-tight", i === active ? "font-bold" : "text-gray-700 dark:text-gray-400")}>
                {m.name}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
