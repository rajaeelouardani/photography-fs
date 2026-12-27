"use client"

import VideoGallery from "@/components/video-gallery"
import { useLanguage } from "@/contexts/language-context"
import PageTitle from "@/components/page-title"

export default function VideosPage() {
  const { t } = useLanguage()

  const categories = [
    { id: "all", name: t("videos.all") },
    { id: "events", name: t("videos.events") },
    { id: "workshop", name: t("videos.workshop") },
    { id: "projects", name: t("videos.projects") },
  ]

  return (
    <>
      <PageTitle title={t("videos.title")} subtitle={t("videos.subtitle")} />
      <div className="container mx-auto py-12 px-4 bg-white dark:bg-gray-900">
      <VideoGallery categories={categories} />
      </div>
    </>
  )
}
