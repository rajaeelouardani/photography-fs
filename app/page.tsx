"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronDown, Instagram, Linkedin, Mail, MapPin, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import ImageSlider from "@/components/image-slider"
import PartnerLogos from "@/components/partner-logos"
import MapSection from "@/components/map-section"
import Reveal from "@/components/reveal"
import { useLanguage } from "@/contexts/language-context"

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden bg-white dark:bg-gray-950">
      <section className="relative w-full min-h-[88vh] bg-black">
        <ImageSlider />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/70" />
        <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-red-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <div className="hero-rise max-w-5xl">
            <p className="mb-5 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-md">
              Faculté des Sciences · Meknès
            </p>
            <h1 className="text-5xl font-extrabold tracking-tight text-white md:text-7xl lg:text-8xl">
              Photography <span className="text-red-500">Club</span> FSM
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85 md:text-2xl">
              {t("home.hero.tagline")}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-red-600 px-7 text-white shadow-[0_12px_30px_rgba(220,38,38,0.35)] hover:bg-red-700"
              >
                <Link href="/gallery">{t("home.hero.discoverGallery")} →</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="rounded-full bg-white px-7 text-gray-900 shadow-lg hover:bg-gray-100"
              >
                <Link href="/inscription">{t("home.hero.joinClub")} →</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/40 bg-white/10 px-7 text-white backdrop-blur hover:bg-white/20"
              >
                <Link href="/contact">{t("home.hero.contactUs")}</Link>
              </Button>
            </div>
          </div>
          <a
            href="#about"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 transition hover:text-white"
            aria-label="Scroll"
          >
            <ChevronDown className="h-7 w-7 animate-bounce" />
          </a>
        </div>
      </section>

      <section id="about" className="relative px-4 py-24 md:px-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-red-50 to-transparent dark:from-red-950/20" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-red-600">
              {t("home.about.title")}
            </p>
            <h2 className="mb-6 text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white md:text-5xl">
              {t("home.about.title").split(" ").slice(0, -1).join(" ")}{" "}
              <span className="text-red-600">{t("home.about.title").split(" ").slice(-1)}</span>
            </h2>
            <p className="mb-4 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              {t("home.about.description1")}
            </p>
            <p className="mb-8 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              {t("home.about.description2")}
            </p>
            <Button asChild className="rounded-full bg-red-600 px-6 text-white hover:bg-red-700">
              <Link href="/about">{t("home.about.learnMore")} →</Link>
            </Button>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative h-[420px] overflow-hidden rounded-[2rem] shadow-[0_30px_80px_rgba(0,0,0,0.15)] md:h-[520px]">
              <Image
                src="/images/event-official-visit.jpeg"
                alt="Visite officielle à la Faculté des Sciences de Meknès"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={70}
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gray-950 px-4 py-24 md:px-8">
        <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-red-600/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 text-center">
              <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                {t("home.upcoming.title").split(" ").slice(0, -1).join(" ")}{" "}
                <span className="text-red-500">{t("home.upcoming.title").split(" ").slice(-1)}</span>
              </h2>
            </div>
          </Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="relative mx-auto aspect-square w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
                <Image
                  src="/images/seance-premiere.png"
                  alt={t("home.upcoming.posterAlt")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={75}
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-md md:p-10">
                <p className="mb-4 inline-flex rounded-full bg-red-600 px-3 py-1 text-sm font-semibold text-white">
                  {t("home.upcoming.badge")}
                </p>
                <p className="mb-2 font-semibold text-red-400">
                  {t("home.upcoming.date")} · {t("home.upcoming.time")}
                </p>
                <h3 className="mb-3 text-3xl font-extrabold text-white">{t("home.upcoming.eventTitle")}</h3>
                <p className="mb-4 text-gray-300">{t("home.upcoming.place")}</p>
                <p className="mb-6 text-lg text-gray-200">{t("home.upcoming.description")}</p>
                <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-400">
                  {t("home.upcoming.program")}
                </p>
                <ul className="mb-8 grid grid-cols-1 gap-2 text-gray-200 sm:grid-cols-2">
                  {["item1", "item2", "item3", "item4", "item5", "item6", "item7"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                      <span>{t(`home.upcoming.${item}`)}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild size="lg" className="rounded-full bg-red-600 px-7 text-white hover:bg-red-700">
                  <Link href="/inscription">{t("home.upcoming.register")} →</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-4 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 text-center">
              <h2 className="text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white md:text-5xl">
                {t("home.news.title").split(" ").slice(0, -1).join(" ")}{" "}
                <span className="text-red-600">{t("home.news.title").split(" ").slice(-1)}</span>
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                image: "/images/umi-out-of-box-participation.jpeg",
                title: t("home.news.participationUMI"),
                date: t("home.news.participationUMIDate"),
                desc: t("home.news.participationUMIDesc"),
              },
              {
                image: "/images/img-20250410-wa0056.jpg",
                title: t("home.news.firstPrize"),
                date: t("home.news.firstPrizeDate"),
                desc: t("home.news.firstPrizeDesc"),
              },
              {
                image: "/images/img_0560.jpg",
                title: t("home.news.workshopAnimation"),
                date: t("home.news.workshopDate"),
                desc: t("home.news.workshopDesc"),
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 100}>
                <article className="group h-full overflow-hidden rounded-[1.75rem] border border-gray-200/80 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.06)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(0,0,0,0.12)] dark:border-gray-800 dark:bg-gray-900">
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      quality={65}
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 text-xl font-bold text-gray-950 dark:text-white">{item.title}</h3>
                    <p className="mb-3 text-sm font-medium text-red-600">{item.date}</p>
                    <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-24 dark:bg-gray-900/50 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="relative h-[420px] overflow-hidden rounded-[2rem] shadow-[0_30px_80px_rgba(0,0,0,0.12)]">
                <Image
                  src="/images/karting-01.jpg"
                  alt={t("home.karting.posterAlt")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={70}
                  className="object-cover object-top"
                />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <p className="mb-3 font-semibold text-red-600 dark:text-red-400">{t("home.karting.date")}</p>
              <h2 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white md:text-5xl">
                {t("home.karting.title")}
              </h2>
              <p className="mb-4 text-lg text-gray-600 dark:text-gray-300">{t("home.karting.subtitle")}</p>
              <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">{t("home.karting.description")}</p>
              <Button asChild className="rounded-full bg-red-600 px-6 text-white hover:bg-red-700">
                <a href="https://riduge.online/karting#phototheque" target="_blank" rel="noopener noreferrer">
                  {t("home.karting.gallery")} →
                </a>
              </Button>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {["karting-02.jpg", "karting-03.jpg", "karting-04.jpg", "karting-05.jpg", "karting-09.jpg", "karting-06.jpg", "karting-07.jpg", "karting-08.jpg"].map(
              (file, index) => (
                <Reveal key={file} delay={index * 40}>
                  <div className="relative h-56 overflow-hidden rounded-2xl md:h-64">
                    <Image
                      src={`/images/${file}`}
                      alt={t("home.karting.photoAlt")}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      quality={65}
                      className="object-cover transition duration-700 hover:scale-105"
                    />
                  </div>
                </Reveal>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="px-4 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="mb-6 text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white md:text-5xl">
              {t("home.location.title")}
            </h2>
            <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">{t("home.location.description")}</p>
            <div className="mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-red-600" />
              <span className="text-gray-700 dark:text-gray-200">{t("home.location.address")}</span>
            </div>
            <div className="mb-8 flex items-center gap-2">
              <Mail className="h-5 w-5 text-red-600" />
              <a href="mailto:photographyfsm.pro@gmail.com" className="text-gray-700 hover:underline dark:text-gray-200">
                photographyfsm.pro@gmail.com
              </a>
            </div>
            <div className="flex gap-3">
              {[
                { href: "https://instagram.com/photographyfsm.pro", icon: Instagram, label: "Instagram" },
                { href: "https://www.linkedin.com/in/photography-club-fsm-93a716363", icon: Linkedin, label: "LinkedIn" },
                { href: "https://www.youtube.com/@PhotographyFSM", icon: Youtube, label: "YouTube" },
              ].map((social) => (
                <Button
                  key={social.label}
                  asChild
                  size="icon"
                  variant="outline"
                  className="rounded-full border-red-200 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950"
                >
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                    <social.icon className="h-5 w-5 text-red-600" />
                  </a>
                </Button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-[400px] overflow-hidden rounded-[2rem] border border-gray-200 shadow-[0_24px_60px_rgba(0,0,0,0.08)] dark:border-gray-800">
              <MapSection />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-24 dark:bg-gray-900/40 md:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 text-center">
              <h2 className="text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white md:text-5xl">
                {t("home.partners.title").split(" ").slice(0, -1).join(" ")}{" "}
                <span className="text-red-600">{t("home.partners.title").split(" ").slice(-1)}</span>
              </h2>
            </div>
          </Reveal>
          <PartnerLogos />
          <Reveal delay={120}>
            <div className="mt-10 text-center">
              <Button
                asChild
                variant="outline"
                className="rounded-full border-red-600 px-6 text-red-600 hover:bg-red-50 dark:border-red-500 dark:text-red-400 dark:hover:bg-red-950"
              >
                <Link href="/partners">{t("home.partners.seeAll")} →</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
