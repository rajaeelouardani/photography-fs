"use client"

import { useState } from "react"
import { Gem, Handshake, HeartHandshake, Palette, Scale, Trophy } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"

const values = [
  { key: "Creativity", icon: Palette },
  { key: "Collaboration", icon: Handshake },
  { key: "Inclusion", icon: HeartHandshake },
  { key: "Ethics", icon: Scale },
  { key: "Excellence", icon: Gem },
  { key: "Engagement", icon: Trophy },
]

const INNER = 38
const OUTER = 100

const at = (radius: number, degrees: number) => {
  const a = (degrees * Math.PI) / 180
  return [Math.cos(a) * radius, Math.sin(a) * radius]
}
const xy = (radius: number, degrees: number) => at(radius, degrees).map((v) => v.toFixed(2)).join(" ")

// Angle où l'arête de l'hexagone, prolongée, rencontre le bord.
const reach = 30 + (Math.acos((INNER * Math.cos(Math.PI / 6)) / OUTER) * 180) / Math.PI

const blades = values.map((value, i) => {
  const turn = i * 60 - 120
  return {
    ...value,
    path: `M${xy(INNER, turn)}L${xy(INNER, turn + 60)}L${xy(OUTER, turn + reach)}A${OUTER} ${OUTER} 0 0 0 ${xy(OUTER, turn + reach - 60)}Z`,
    middle: at(69, turn + 52),
    out: at(7, turn + 45),
  }
})

/** Les six valeurs du club sur les six lames d'un diaphragme. */
export default function ValuesIris() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)

  return (
    <div className="grid items-center gap-8 xl:grid-cols-[1fr_1.05fr] xl:gap-12">
      <div aria-hidden="true" className="mx-auto w-full max-w-[25rem] [perspective:1100px]">
        <div className="relative [transform-style:preserve-3d] [transform:rotateX(44deg)_rotateZ(-8deg)]">
          <svg viewBox="-112 -112 224 224" className="absolute inset-0 h-full w-full [transform:translateZ(-20px)]">
            <circle r={OUTER} fill="none" stroke="#525252" strokeWidth="9" />
          </svg>
          <svg viewBox="-112 -112 224 224" className="relative h-auto w-full overflow-visible">
            {blades.map((blade, i) => (
              <g
                key={blade.key}
                onClick={() => setActive(i)}
                className="cursor-pointer transition-transform duration-500 ease-out motion-reduce:transition-none"
                style={{ transform: i === active ? `translate(${blade.out[0]}px, ${blade.out[1]}px)` : undefined }}
              >
                <path
                  d={blade.path}
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                  className={cn(
                    "transition-colors duration-500",
                    i === active
                      ? "fill-white stroke-black dark:stroke-white"
                      : "fill-[#1c1c1e] stroke-[#5b5b60] hover:fill-[#343438]",
                  )}
                />
                <blade.icon
                  x={blade.middle[0] - 9}
                  y={blade.middle[1] - 9}
                  width={18}
                  height={18}
                  strokeWidth={1.6}
                  className={i === active ? "text-black" : "text-white"}
                />
              </g>
            ))}
          </svg>
        </div>
      </div>

      <ul className="border-t border-gray-200 dark:border-gray-800">
        {values.map((value, i) => {
          const open = i === active
          return (
            <li key={value.key} className="border-b border-gray-200 dark:border-gray-800">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`value-${value.key}`}
                  onClick={() => setActive(i)}
                  className="flex min-h-14 w-full items-center gap-4 text-start text-lg font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                >
                  <value.icon className="h-5 w-5 shrink-0" />
                  {t(`about.value${value.key}`)}
                </button>
              </h3>
              <div
                id={`value-${value.key}`}
                className={cn(
                  "grid transition-[grid-template-rows,visibility] duration-300 motion-reduce:transition-none",
                  open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
                )}
              >
                <p className="overflow-hidden ps-9 leading-relaxed text-gray-700 dark:text-gray-300">
                  <span className="block pb-4">{t(`about.value${value.key}Desc`)}</span>
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
