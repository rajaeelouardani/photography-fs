"use client"

import { useRef } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { glitchTransition } from "@/lib/glitch-transition"
import { useLanguage } from "@/contexts/language-context"

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const { t } = useLanguage()
  const button = useRef<HTMLButtonElement>(null)

  const toggle = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark"
    glitchTransition(() => {
      // next-themes pose la classe après le rendu : la transition en a besoin tout de suite.
      document.documentElement.classList.toggle("dark", next === "dark")
      document.documentElement.style.colorScheme = next
      setTheme(next)
    }, button.current)
  }

  return (
    <button
      ref={button}
      type="button"
      onClick={toggle}
      aria-label={t("nav.toggleTheme")}
      className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {/* L'en-tête est toujours sombre : l'icône suit le thème réel, pas le sien. */}
      <span className="theme-icon-light"><Moon className="h-5 w-5" /></span>
      <span className="theme-icon-dark"><Sun className="h-5 w-5" /></span>
    </button>
  )
}
