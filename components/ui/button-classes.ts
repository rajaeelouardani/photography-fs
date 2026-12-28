const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-2 text-center font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"

/** Boutons en pilule des pages. `onDark` : pour les bandes noires, quel que soit le thème. */
export const pill = {
  solid: `${base} bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200`,
  outline: `${base} border border-current hover:border-black hover:bg-black hover:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-black`,
  onDark: `${base} bg-white text-black hover:bg-gray-200`,
  outlineOnDark: `${base} border border-white/60 text-white hover:bg-white hover:text-black`,
}
