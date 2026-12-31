/** Trajet de la vue dans l'objectif, partagé par la scène 3D et ses légendes. */
export const STEP = 2.7
export const FIRST_Z = -3.2

/** Moments clés du défilement, de 0 à 1. */
export const beats = { face: 0.2, enter: 0.3, through: 0.4, arrive: 0.97 }

export const photoZ = (index: number) => FIRST_Z - index * STEP
export const finalZ = (count: number) => photoZ(count) - 5

/** Position de la vue le long de l'axe, une fois le diaphragme franchi. */
export function tunnelZ(progress: number, count: number) {
  const t = Math.min(1, Math.max(0, (progress - beats.through) / (beats.arrive - beats.through)))
  return 0.2 + (finalZ(count) + 4 - 0.2) * t
}
