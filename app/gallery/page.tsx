"use client"

import GalleryGrid from "@/components/gallery-grid"
import PageTitle from "@/components/page-title"
import { useLanguage } from "@/contexts/language-context"

export default function GalleryPage() {
  const { t } = useLanguage()

  return (
    <div className="bg-white pb-16 dark:bg-gray-950">
      <PageTitle title={t("gallery.title")} subtitle={t("gallery.subtitle")} shape="frames" />
      <GalleryGrid />
    </div>
  )
}
