"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Linkedin, Mail, MapPin, Youtube } from "lucide-react"
import Coverflow from "@/components/coverflow"
import LensJourney from "@/components/lens-journey"
import MapSection from "@/components/map-section"
import PartnerLogos from "@/components/partner-logos"
import Reveal from "@/components/reveal"
import Tilt from "@/components/tilt"
import { useLanguage } from "@/contexts/language-context"

/** Après cette date, l'affiche de la séance n'est plus présentée comme à venir. */
const SESSION_END = Date.parse("2026-12-08T23:59:00+01:00")

const heading = "font-display text-4xl font-extrabold leading-[1.03] tracking-tight md:text-6xl"
const button =
  "inline-flex min-h-12 items-center rounded-full px-7 font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"

const kartingPhotos = ["03", "06", "09", "04", "08", "05", "02", "07"].map((n) => `/images/karting-${n}.jpg`)

const socials = [
  { href: "https://instagram.com/photographyfsm.pro", icon: Instagram, label: "Instagram" },
  { href: "https://www.linkedin.com/in/photography-club-fsm-93a716363", icon: Linkedin, label: "LinkedIn" },
  { href: "https://www.youtube.com/@PhotographyFSM", icon: Youtube, label: "YouTube" },
]

export default function HomePage() {
  const { t } = useLanguage()
  const past = Date.now() > SESSION_END

  const news = [
    { key: "firstPrize", date: "firstPrizeDate", desc: "firstPrizeDesc", image: "/images/img-20250410-wa0056.jpg" },
    { key: "participationUMI", date: "participationUMIDate", desc: "participationUMIDesc", image: "/images/umi-out-of-box-participation.jpeg" },
    { key: "workshopAnimation", date: "workshopDate", desc: "workshopDesc", image: "/images/img_0560.jpg" },
  ]

  return (
    <div className="bg-white text-gray-950 dark:bg-gray-950 dark:text-white">
      <LensJourney />

      <section id="about" className="scroll-mt-16 px-5 py-20 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_1.15fr] md:gap-16">
          <h2 className={heading}>{t("home.about.title")}</h2>
          <div className="space-y-6 text-lg leading-relaxed text-gray-700 dark:text-gray-300 md:text-xl md:leading-relaxed">
            <p>{t("home.about.description1")}</p>
            <p>{t("home.about.description2")}</p>
            <Link href="/about" className={`${button} bg-black text-white hover:bg-red-600 dark:bg-white dark:text-black dark:hover:bg-red-600 dark:hover:text-white`}>
              {t("home.about.learnMore")}
            </Link>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-black py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[1fr_1.15fr] md:gap-16 md:px-8">
          <div>
            <h2 className={heading}>{t("home.karting.title")}</h2>
            <p className="mt-4 text-lg font-semibold text-red-400">{t("home.karting.date")}</p>
          </div>
          <div className="text-lg leading-relaxed text-gray-300">
            <p>{t("home.karting.description")}</p>
            <a
              href="https://riduge.online/karting#phototheque"
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} mt-6 bg-red-600 text-white hover:bg-red-700`}
            >
              {t("home.karting.gallery")}
            </a>
          </div>
        </div>
        <div className="mt-6">
          <Coverflow sources={kartingPhotos} alt={t("home.karting.photoAlt")} />
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>{t("home.news.title")}</h2>
          <div className="mt-12 grid gap-x-8 gap-y-12 lg:grid-cols-2">
            {news.map((item, index) => (
              <article key={item.key} className={index === 0 ? "lg:row-span-2" : "grid gap-5 sm:grid-cols-2 sm:items-center"}>
                <Tilt>
                  <div className={`relative overflow-hidden rounded-sm ${index === 0 ? "aspect-[4/3]" : "aspect-[3/2]"}`}>
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes={index === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, 25vw"}
                      quality={70}
                      className="object-cover"
                    />
                  </div>
                </Tilt>
                <div className={index === 0 ? "mt-6" : ""}>
                  <p className="font-medium text-red-600 dark:text-red-400">{t(`home.news.${item.date}`)}</p>
                  <h3 className={`mt-2 font-bold leading-tight ${index === 0 ? "text-2xl md:text-3xl" : "text-xl"}`}>{t(`home.news.${item.key}`)}</h3>
                  <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300">{t(`home.news.${item.desc}`)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-red-600 px-5 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div className="[perspective:1400px]">
            <div className="mx-auto max-w-lg [transform:rotateY(14deg)_rotateX(4deg)] rtl:[transform:rotateY(-14deg)_rotateX(4deg)]">
              <Tilt amount={14}>
                <Image
                  src="/images/seance-premiere.png"
                  alt={t("home.upcoming.posterAlt")}
                  width={1080}
                  height={1080}
                  sizes="(max-width: 1024px) 90vw, 32rem"
                  quality={75}
                  className="h-auto w-full shadow-[0_40px_80px_rgba(60,0,0,.5)]"
                />
              </Tilt>
            </div>
          </div>
          <div>
            <h2 className={heading}>{past ? t("home.upcoming.pastTitle") : t("home.upcoming.eventTitle")}</h2>
            <p className="mt-5 text-lg font-semibold">
              {past ? t("home.upcoming.pastBadge") : t("home.upcoming.badge")} · {t("home.upcoming.date")}
              {!past && ` · ${t("home.upcoming.time")} · ${t("home.upcoming.place")}`}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed">{t("home.upcoming.description")}</p>
            <ul className="mt-6 grid max-w-xl gap-x-8 sm:grid-cols-2">
              {["item1", "item2", "item3", "item4", "item5", "item6"].map((item) => (
                <li key={item} className="border-t border-white/40 py-3 font-medium">
                  {t(`home.upcoming.${item}`)}
                </li>
              ))}
            </ul>
            <Link href="/inscription" className={`${button} mt-6 bg-black text-white hover:bg-gray-800`}>
              {past ? t("home.hero.joinClub") : t("home.upcoming.register")}
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className={heading}>{t("home.partners.title")}</h2>
            <Link href="/partners" className={`${button} border border-current hover:border-red-600 hover:bg-red-600 hover:text-white`}>
              {t("home.partners.seeAll")}
            </Link>
          </div>
          <PartnerLogos />
        </div>
      </section>

      <section className="grid bg-gray-100 dark:bg-gray-900 lg:grid-cols-2">
        <div className="px-5 py-16 md:px-8 md:py-24 lg:ps-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <Reveal>
            <h2 className={heading}>{t("home.location.title")}</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-700 dark:text-gray-300">{t("home.location.description")}</p>
            <p className="mt-8 flex items-center gap-3 text-lg">
              <MapPin className="h-5 w-5 shrink-0 text-red-600" />
              {t("home.location.address")}
            </p>
            <a href="mailto:photographyfsm.pro@gmail.com" className="mt-3 flex items-center gap-3 text-lg hover:underline">
              <Mail className="h-5 w-5 shrink-0 text-red-600" />
              photographyfsm.pro@gmail.com
            </a>
            <div className="mt-8 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid h-12 w-12 place-items-center rounded-full bg-black text-white transition hover:bg-red-600"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="h-[360px] lg:h-auto">
          <MapSection />
        </div>
      </section>
    </div>
  )
}
