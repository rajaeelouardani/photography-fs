"use client"

import { useRef } from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { languages, type Language } from "@/lib/i18n"
import { glitchTransition } from "@/lib/glitch-transition"
import { useLanguage } from "@/contexts/language-context"

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()
  const button = useRef<HTMLButtonElement>(null)

  const change = (next: Language) => {
    if (next === language) return
    // Laisser le menu se fermer avant de photographier l'ancienne vue.
    window.setTimeout(() => glitchTransition(() => setLanguage(next), button.current), 160)
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button
          ref={button}
          type="button"
          aria-label={`${t("nav.changeLanguage")} (${language.toUpperCase()})`}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-sm font-bold text-white transition hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {language.toUpperCase()}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-white text-black dark:border-gray-700 dark:bg-gray-900 dark:text-white">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => change(lang.code)}
            className={`min-h-11 cursor-pointer gap-3 focus:bg-gray-100 focus:text-black dark:focus:bg-gray-800 dark:focus:text-white ${language === lang.code ? "font-bold" : ""}`}
          >
            <span className="w-6 text-sm opacity-60">{lang.code.toUpperCase()}</span>
            {lang.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
