"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/contexts/language-context"

const WHATSAPP_NUMBER = "212652226366"

type CardFields = { firstName: string; lastName: string; field: string }

export default function JoinForm({ onEdit }: { onEdit?: (fields: CardFields) => void }) {
  const { t } = useLanguage()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const lastName = String(formData.get("lastName") || "").trim()
    const firstName = String(formData.get("firstName") || "").trim()
    const field = String(formData.get("field") || "").trim()
    const academicEmail = String(formData.get("academicEmail") || "").trim()
    const massar = String(formData.get("massar") || "").trim()

    const message = [
      t("join.messageTitle"),
      "",
      `${t("join.lastName")} : ${lastName}`,
      `${t("join.firstName")} : ${firstName}`,
      `${t("join.field")} : ${field}`,
      `${t("join.academicEmail")} : ${academicEmail}`,
      `${t("join.massar")} : ${massar}`,
    ].join("\n")

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handleChange = (e: React.FormEvent<HTMLFormElement>) => {
    const data = new FormData(e.currentTarget)
    const read = (name: string) => String(data.get(name) || "").trim()
    onEdit?.({ firstName: read("firstName"), lastName: read("lastName"), field: read("field") })
  }

  return (
    <form onSubmit={handleSubmit} onChange={handleChange} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="lastName" className="text-gray-900 dark:text-white">{t("join.lastName")}</Label>
          <Input
            id="lastName"
            name="lastName"
            required
            autoComplete="family-name"
            placeholder={t("join.lastName")}
            className="h-12 rounded-xl border-gray-300 bg-white text-base text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="firstName" className="text-gray-900 dark:text-white">{t("join.firstName")}</Label>
          <Input
            id="firstName"
            name="firstName"
            required
            autoComplete="given-name"
            placeholder={t("join.firstName")}
            className="h-12 rounded-xl border-gray-300 bg-white text-base text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="field" className="text-gray-900 dark:text-white">{t("join.field")}</Label>
        <Input
          id="field"
          name="field"
          required
          placeholder={t("join.field")}
          className="h-12 rounded-xl border-gray-300 bg-white text-base text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="academicEmail" className="text-gray-900 dark:text-white">{t("join.academicEmail")}</Label>
        <Input
          id="academicEmail"
          name="academicEmail"
          type="email"
          required
          autoComplete="email"
          placeholder="prenom.nom@edu.umi.ac.ma"
          className="h-12 rounded-xl border-gray-300 bg-white text-base text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="massar" className="text-gray-900 dark:text-white">{t("join.massar")}</Label>
        <Input
          id="massar"
          name="massar"
          required
          placeholder="G123456789"
          className="h-12 rounded-xl border-gray-300 bg-white text-base text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
        />
      </div>

      <Button type="submit" className="min-h-12 w-full rounded-full text-base font-semibold">
        {t("join.submit")}
      </Button>
      <p className="text-sm text-gray-600 dark:text-gray-400">{t("join.note")}</p>
    </form>
  )
}
