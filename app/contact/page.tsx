"use client"

import Link from "next/link"
import { ArrowUpRight, Instagram, Linkedin, Mail, Phone, Youtube } from "lucide-react"
import ContactForm from "@/components/contact-form"
import GlowCard from "@/components/glow-card"
import MapSection from "@/components/map-section"
import PageTitle from "@/components/page-title"
import { pill } from "@/components/ui/button-classes"
import { useLanguage } from "@/contexts/language-context"

export default function ContactPage() {
  const { t } = useLanguage()

  const links = [
    { icon: Mail, label: t("contact.email"), value: "photographyfsm.pro@gmail.com", href: "mailto:photographyfsm.pro@gmail.com" },
    { icon: Phone, label: t("contact.phone"), value: "0652226366", href: "tel:0652226366" },
    { icon: Instagram, label: "Instagram", value: "@photographyfsm.pro", href: "https://instagram.com/photographyfsm.pro" },
    { icon: Linkedin, label: "LinkedIn", value: "Photography Club FSM", href: "https://www.linkedin.com/in/photography-club-fsm-93a716363" },
    { icon: Youtube, label: "YouTube", value: "@PhotographyFSM", href: "https://www.youtube.com/@PhotographyFSM" },
  ]

  return (
    <div className="bg-white text-gray-950 dark:bg-gray-950 dark:text-white">
      <PageTitle title={t("contact.title")} subtitle={t("contact.subtitle")} shape="plane">
        <Link href="/inscription" className={pill.onDark}>{t("home.hero.joinClub")}</Link>
      </PageTitle>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <GlowCard className="p-5 md:p-10">
          <h2 className="font-display mb-8 text-3xl font-extrabold tracking-tight">{t("contact.sendMessage")}</h2>
          <ContactForm />
        </GlowCard>

        <div className="flex flex-col">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">{t("contact.contactInfo")}</h2>
          <ul className="mt-5 border-t border-gray-200 dark:border-gray-800">
            {links.map(({ icon: Icon, label, value, href }) => {
              const external = href.startsWith("http")
              return (
                <li key={href} className="border-b border-gray-200 dark:border-gray-800">
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex min-h-16 items-center gap-4 py-3 transition-[padding] duration-300 hover:ps-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-current"
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="min-w-0">
                      <span className="block text-sm text-gray-600 dark:text-gray-400">{label}</span>
                      <bdi className="block break-words font-semibold">{value}</bdi>
                    </span>
                    <ArrowUpRight className="ms-auto h-5 w-5 shrink-0 text-gray-500 transition group-hover:text-current rtl:-scale-x-100" />
                  </a>
                </li>
              )
            })}
          </ul>
          <h2 className="mb-4 mt-8 text-xl font-bold">{t("contact.ourLocation")}</h2>
          <div className="min-h-64 flex-1 overflow-hidden rounded-3xl bg-gray-200 dark:bg-gray-900 [&>iframe]:block [&>iframe]:h-full [&>iframe]:min-h-64">
            <MapSection />
          </div>
        </div>
      </div>
    </div>
  )
}
