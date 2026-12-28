"use client"

import { useState } from "react"
import GlowCard from "@/components/glow-card"
import JoinForm from "@/components/join-form"
import MemberCard from "@/components/member-card"
import PageTitle from "@/components/page-title"
import { useLanguage } from "@/contexts/language-context"

export default function InscriptionPage() {
  const { t } = useLanguage()
  const [card, setCard] = useState({ firstName: "", lastName: "", field: "" })

  return (
    <div className="overflow-hidden bg-white text-gray-950 dark:bg-gray-950 dark:text-white">
      <PageTitle title={t("join.title")} subtitle={t("join.subtitle")} shape="badge" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-[1.2fr_1fr]">
        <GlowCard className="p-5 md:p-10">
          <JoinForm onEdit={setCard} />
        </GlowCard>
        <MemberCard {...card} />
      </div>
    </div>
  )
}
