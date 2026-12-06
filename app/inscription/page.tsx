"use client"

import JoinForm from "@/components/join-form"
import { useLanguage } from "@/contexts/language-context"

export default function InscriptionPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="container mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8 text-center text-gray-900 dark:text-white">{t("join.title")}</h1>
        <p className="text-lg text-center max-w-3xl mx-auto mb-12 text-gray-700 dark:text-gray-300">
          {t("join.subtitle")}
        </p>
        <div className="max-w-2xl mx-auto">
          <JoinForm />
        </div>
      </div>
    </div>
  )
}
