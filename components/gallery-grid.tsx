"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { Box, LayoutGrid } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import GalleryRoom from "@/components/gallery-room"
import { use3D } from "@/hooks/use-3d"
import { cn } from "@/lib/utils"
import { photoCategories, photos, type PhotoCategory } from "@/lib/photos"
import { useLanguage } from "@/contexts/language-context"

/** Photos cadrées sur le haut pour garder les visages dans la vignette. */
const topAligned = new Set(["/images/portrait-4.jpeg"])

export default function GalleryGrid() {
  const { t } = useLanguage()
  const [category, setCategory] = useState<PhotoCategory | "all">("all")
  const [view, setView] = useState<"room" | "grid">("room")
  const [selected, setSelected] = useState<string | null>(null)
  const can3D = use3D()
  const sources = useMemo(
    () => (category === "all" ? photoCategories.flatMap((c) => photos[c]) : photos[category]),
    [category],
  )
  const showRoom = view === "room" && can3D !== false

  return (
    <div>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 md:px-8">
        <div className="flex flex-wrap gap-2">
          {(["all", ...photoCategories] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm font-semibold transition",
                category === id
                  ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                  : "border-gray-300 text-gray-800 hover:border-gray-900 dark:border-gray-700 dark:text-gray-200 dark:hover:border-white",
              )}
            >
              {id === "all" ? t("videos.all") : t(`gallery.categories.${id}`)}
            </button>
          ))}
        </div>
        {can3D && (
          <div className="flex rounded-full bg-gray-100 p-1 dark:bg-gray-800">
            {[
              { id: "room" as const, icon: Box, label: t("gallery.room") },
              { id: "grid" as const, icon: LayoutGrid, label: t("gallery.grid") },
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={view === v.id}
                onClick={() => setView(v.id)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition",
                  view === v.id ? "bg-black text-white dark:bg-white dark:text-black" : "text-gray-700 dark:text-gray-300",
                )}
              >
                <v.icon className="h-4 w-4" />
                {v.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {showRoom ? (
        can3D && <GalleryRoom sources={sources} onOpen={setSelected} />
      ) : (
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 md:grid-cols-3 md:px-8 lg:grid-cols-4">
          {sources.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => setSelected(src)}
              className="group relative aspect-square overflow-hidden rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              <Image
                src={src}
                alt="Photo de galerie"
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                quality={65}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                style={{ objectPosition: topAligned.has(src) ? "top" : "center" }}
              />
            </button>
          ))}
        </div>
      )}

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-5xl border-none bg-black p-0" aria-describedby={undefined}>
          <DialogTitle className="sr-only">{t("gallery.title")}</DialogTitle>
          <div className="relative h-[82svh] w-full overflow-hidden rounded-lg bg-black">
            {selected && (
              <Image src={selected} alt="Photo agrandie" fill sizes="100vw" quality={75} className="object-contain" />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
