import { flushSync } from "react-dom"

/**
 * Change la page (thème ou langue) sous une transition « glitch » : l'ancienne
 * vue se décale par bandes pendant que la nouvelle s'ouvre comme le diaphragme
 * du logo, depuis le bouton touché. Sans prise en charge, le changement est direct.
 */
export function glitchTransition(apply: () => void, origin?: Element | null) {
  const root = document.documentElement
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply()
    return
  }
  const box = origin?.getBoundingClientRect()
  const x = box ? box.left + box.width / 2 : window.innerWidth / 2
  const y = box ? box.top + box.height / 2 : window.innerHeight / 2
  // Un hexagone de ce rayon couvre l'écran quel que soit son angle.
  const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) * 1.2
  const hexagon = (radius: number, turn: number) =>
    `polygon(${Array.from({ length: 6 }, (_, i) => {
      const a = turn + (i * Math.PI) / 3
      return `${(x + Math.cos(a) * radius).toFixed(1)}px ${(y + Math.sin(a) * radius).toFixed(1)}px`
    }).join(",")})`

  root.classList.add("glitching")
  const transition = document.startViewTransition(() => flushSync(apply))
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [hexagon(0, 0), hexagon(reach * 0.22, 0.5), hexagon(reach, 1.3)] },
        { duration: 850, easing: "cubic-bezier(.7,0,.2,1)", fill: "both", pseudoElement: "::view-transition-new(root)" },
      )
    })
    .catch(() => {})
  transition.finished.finally(() => root.classList.remove("glitching"))
}
