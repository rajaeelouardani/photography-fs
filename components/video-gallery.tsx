"use client"

import { useRef, useState } from "react"
import { Play } from "lucide-react"
import FilterTabs from "@/components/filter-tabs"
import Tilt from "@/components/tilt"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"

type Category = "events" | "workshop" | "projects"
type Video = { id: number; title: string; category: Category; videoId: string; description: string }

// Vidéos organisées par catégorie
const videoItems: Video[] = [
  // Catégorie Événements
  {
    id: 1,
    title: "Compétition Innovation Camp",
    category: "events",
    videoId: "6hwWWU-Q-ls",
    description: "Récapitulatif de la compétition Innovation Camp organisée à l'Université Moulay Ismail.",
  },
  {
    id: 2,
    title: "Lancement du centre TBH",
    category: "events",
    videoId: "HmsQeTKVMko",
    description: "Cérémonie de lancement du Tech Business Hub (TBH) à l'Université Moulay Ismail.",
  },
  {
    id: 3,
    title: "UMI Out of the Box",
    category: "events",
    videoId: "I03KZyK81kI",
    description: "Participation à l'événement UMI Out of the Box organisé par l'Université Moulay Ismail.",
  },

  // Catégorie Workshop
  {
    id: 4,
    title: "Présentation du Photography Club FSM",
    category: "workshop",
    videoId: "7554SFaoO8M",
    description:
      "Vidéo de présentation des activités et des membres du Photography Club de la Faculté des Sciences de Meknès.",
  },

  // Catégorie Projets
  {
    id: 5,
    title: "Laboratoire de recherche scientifique de FSM",
    category: "projects",
    videoId: "QOfQlD78U6M",
    description: "Présentation du laboratoire de recherche scientifique de la Faculté des Sciences de Meknès.",
  },
  {
    id: 6,
    title: "Culture et Art de Meknès",
    category: "projects",
    videoId: "-RxAVBTV9bY",
    description: "Découverte de la culture et de l'art dans la ville historique de Meknès.",
  },
]

const filters = ["all", "events", "workshop", "projects"] as const

/** YouTube répond par une vignette de 120 px quand la grande taille n'existe pas. */
function Thumbnail({ videoId, large }: { videoId: string; large?: boolean }) {
  const small = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
  return (
    <img
      src={large ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : small}
      alt=""
      onLoad={(e) => {
        if (large && e.currentTarget.naturalWidth <= 120) e.currentTarget.src = small
      }}
      className="absolute inset-0 h-full w-full object-cover"
    />
  )
}

/** Un grand écran, et la liste des vidéos à côté. */
export default function VideoGallery() {
  const { t } = useLanguage()
  const [category, setCategory] = useState<(typeof filters)[number]>("all")
  const [current, setCurrent] = useState(videoItems[0])
  const [playing, setPlaying] = useState(false)
  const screen = useRef<HTMLDivElement>(null)
  const of = (key: (typeof filters)[number]) => videoItems.filter((v) => key === "all" || v.category === key)

  const play = (video: Video) => {
    setCurrent(video)
    setPlaying(true)
    // Sur téléphone, la liste est sous l'écran : il faut y remonter.
    const top = screen.current?.getBoundingClientRect().top ?? 0
    if (top < 80) screen.current?.scrollIntoView({ block: "start" })
  }

  return (
    <div>
      <FilterTabs
        label={t("videos.title")}
        active={category}
        onChange={(key) => {
          setCategory(key)
          if (!playing) setCurrent(of(key)[0])
        }}
        tabs={filters.map((key) => ({ key, label: t(`videos.${key}`), count: of(key).length }))}
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.75fr_1fr] lg:gap-10">
        <div ref={screen} className="scroll-mt-24">
          <Tilt amount={playing ? 0 : 6}>
            <div key={current.id} className="flip-in relative aspect-video overflow-hidden rounded-2xl bg-black ring-1 ring-white/10">
              {playing ? (
                <iframe
                  src={`https://www.youtube.com/embed/${current.videoId}?autoplay=1`}
                  title={current.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  aria-label={`${t("videos.watchVideo")} : ${current.title}`}
                  onClick={() => setPlaying(true)}
                  className="group absolute inset-0 grid place-items-center focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
                >
                  <Thumbnail videoId={current.videoId} large />
                  <span className="absolute inset-0 bg-black/25 transition group-hover:bg-black/10" />
                  <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white text-black transition duration-300 group-hover:scale-110 md:h-24 md:w-24">
                    <Play className="ms-1 h-8 w-8 fill-current rtl:me-1 rtl:ms-0" />
                  </span>
                </button>
              )}
            </div>
          </Tilt>
          <h2 dir="auto" className="font-display mt-6 text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">{current.title}</h2>
          <p dir="auto" className="mt-3 max-w-2xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">{current.description}</p>
        </div>

        <ul className="space-y-2">
          {of(category).map((video) => {
            const on = video.id === current.id
            return (
              <li key={video.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => play(video)}
                  className={cn(
                    "group flex w-full items-center gap-4 rounded-xl p-2 text-start transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-current",
                    on ? "bg-black text-white dark:bg-white dark:text-black" : "hover:bg-gray-100 dark:hover:bg-gray-900",
                  )}
                >
                  <span className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-lg bg-gray-800">
                    <Thumbnail videoId={video.videoId} />
                    <span className="absolute inset-0 grid place-items-center bg-black/25 text-white">
                      <Play className="h-5 w-5 fill-current" />
                    </span>
                  </span>
                  <span>
                    <span className="block font-bold leading-snug"><bdi>{video.title}</bdi></span>
                    <span className={cn("mt-1 block text-sm", on ? "opacity-80" : "text-gray-600 dark:text-gray-400")}>
                      {t(`videos.${video.category}`)}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
