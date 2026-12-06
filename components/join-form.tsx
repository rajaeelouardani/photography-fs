"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/contexts/language-context"

const WHATSAPP_NUMBER = "212652226366"

export default function JoinForm() {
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

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="lastName" className="text-gray-900 dark:text-white">{t("join.lastName")}</Label>
          <Input
            id="lastName"
            name="lastName"
            required
            autoComplete="family-name"
            placeholder={t("join.lastName")}
            className="bg-background dark:bg-gray-900 text-gray-900 dark:text-white border-gray-300 dark:border-gray-700"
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
            className="bg-background dark:bg-gray-900 text-gray-900 dark:text-white border-gray-300 dark:border-gray-700"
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
          className="bg-background dark:bg-gray-900 text-gray-900 dark:text-white border-gray-300 dark:border-gray-700"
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
          className="bg-background dark:bg-gray-900 text-gray-900 dark:text-white border-gray-300 dark:border-gray-700"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="massar" className="text-gray-900 dark:text-white">{t("join.massar")}</Label>
        <Input
          id="massar"
          name="massar"
          required
          placeholder="G123456789"
          className="bg-background dark:bg-gray-900 text-gray-900 dark:text-white border-gray-300 dark:border-gray-700"
        />
      </div>

      <Button type="submit" className="w-full bg-red-600 dark:bg-red-700 hover:bg-red-700 dark:hover:bg-red-600 text-white">
        {t("join.submit")}
      </Button>
      <p className="text-sm text-gray-600 dark:text-gray-400">{t("join.note")}</p>
    </form>
  )
}
