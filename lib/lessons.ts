import type { WireShape } from "@/lib/wire-shapes"

export type Lesson = {
  id: "photographer" | "videographer" | "editing"
  href: string
  shape: WireShape
  titleKey: string
  subtitleKey: string
  heroImage: string
  /** Une photo par étape, dans /images/cours ; les textes sont lessons.<id>.s1title, s1text, etc. */
  images: string[]
}

export const lessons: Lesson[] = [
  {
    id: "photographer",
    href: "/cours/photographe",
    shape: "camera",
    titleKey: "lessons.photographer.title",
    subtitleKey: "lessons.photographer.subtitle",
    heroImage: "/images/cours/cand-photographer.jpg",
    images: ["photo-camera", "photo-light", "cand-portrait", "photo-thirds", "video-frame", "photo-practice"],
  },
  {
    id: "videographer",
    href: "/cours/videographe",
    shape: "film",
    titleKey: "lessons.videographer.title",
    subtitleKey: "lessons.videographer.subtitle",
    heroImage: "/images/cours/video-plan.jpg",
    images: ["video-plan", "cand-gimbal", "video-mic", "edit-place", "video-shots", "video-edit"],
  },
  {
    id: "editing",
    href: "/cours/montage-cadrage",
    shape: "frames",
    titleKey: "lessons.editing.title",
    subtitleKey: "lessons.editing.subtitle",
    heroImage: "/images/cours/video-edit.jpg",
    images: ["edit-place", "edit-angle", "cand-portrait", "video-edit", "photo-camera", "video-shots"],
  },
]
