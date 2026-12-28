"use client"

import PageTitle from "@/components/page-title"
import { pill } from "@/components/ui/button-classes"
import VideoGallery from "@/components/video-gallery"
import { useLanguage } from "@/contexts/language-context"

export default function VideosPage() {
  const { t } = useLanguage()

  return (
    <div className="bg-white text-gray-950 dark:bg-gray-950 dark:text-white">
      <PageTitle title={t("videos.title")} subtitle={t("videos.subtitle")} shape="film">
        <a href="https://www.youtube.com/@PhotographyFSM" target="_blank" rel="noopener noreferrer" className={pill.outlineOnDark}>
          YouTube
        </a>
      </PageTitle>
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-16">
        <VideoGallery />
      </div>
    </div>
  )
}
