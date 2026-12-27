"use client"

import JoinForm from "@/components/join-form"
import { useLanguage } from "@/contexts/language-context"
import PageTitle from "@/components/page-title"

export default function InscriptionPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <PageTitle title={t("join.title")} subtitle={t("join.subtitle")} />
      <div className="container mx-auto py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <JoinForm />
        </div>
      </div>
    </div>
  )
}
