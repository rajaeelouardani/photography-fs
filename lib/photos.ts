export type PhotoCategory = "portrait" | "landscape" | "street" | "architecture" | "macro" | "sessions" | "events"

const series = (prefix: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/images/${prefix}-${i + 1}.jpeg`)

/** Photos du club, partagées par la galerie et par la page d'accueil. */
export const photos: Record<PhotoCategory, string[]> = {
  portrait: series("portrait", 9),
  landscape: series("landscape", 7),
  street: series("street", 7),
  architecture: series("architecture", 10),
  macro: series("macro", 2),
  sessions: series("session", 9),
  events: [
    "/images/award-ceremony.jpg",
    "/images/event-official-visit.jpeg",
    "/images/umi-out-of-box-participation.jpeg",
    "/images/exhibition-1.jpg",
    "/images/event-group-photo.jpeg",
  ],
}

export const photoCategories = Object.keys(photos) as PhotoCategory[]
