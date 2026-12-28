import type { Language } from "@/lib/i18n"
import ar from "./ar"
import en from "./en"
import fr, { type CourseContent } from "./fr"

export const courseContent: Record<Language, CourseContent> = { fr, ar, en }
export type { CourseContent }

export const COURSE_PDF = "/Partie1.pdf"

/** Ordre des chapitres ; la clé sert aussi d'ancre dans l'adresse de la page. */
export const chapterIds = ["origins", "genres", "gear", "exposure", "bodies", "controls", "editing", "software", "product", "cinema"] as const
export type ChapterId = (typeof chapterIds)[number]

const base = (name: string) => `/images/cours/bases/${name}.jpg`

/** Une photo par genre, dans l'ordre de `genres.items`. */
export const genrePhotos = [
  "/images/portrait-5.jpeg",
  base("commercial"),
  base("faune"),
  "/images/landscape-4.jpeg",
  "/images/street-7.jpeg",
  "/images/karting-06.jpg",
  "/images/session-6.jpeg",
  base("nuit"),
]

/** Une photo par outil, dans l'ordre de `gear.tools` ; null : un pictogramme la remplace. */
export const toolPhotos = [
  base("stabilisateur"),
  base("objectifs"),
  null,
  base("ring-light"),
  base("trepied"),
  base("flash"),
  base("filtre"),
  base("micro"),
  base("logiciels"),
  base("cartes"),
  base("fonds"),
  base("action-cam"),
  base("poste"),
]
