"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronDown, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import Scramble from "@/components/scramble"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import { ModeToggle } from "@/components/mode-toggle"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/contexts/language-context"

const navigationKeys = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "gallery", href: "/gallery" },
  { key: "videos", href: "/videos" },
  { key: "competitions", href: "/competitions" },
  { key: "courses", href: "/cours" },
  { key: "camera3d", href: "/3d-camera" },
  { key: "partners", href: "/partners" },
  { key: "join", href: "/inscription" },
  { key: "contact", href: "/contact" },
]

export default function Header() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Fonction pour faire défiler la page vers le haut après la navigation
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  // Effet pour s'assurer que la page commence toujours en haut lors de la navigation
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) {
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      }, 80)
      return
    }
    scrollToTop()
  }, [pathname])

  const navigation = navigationKeys.map((item) => ({
    name: t(`nav.${item.key}`),
    href: item.href,
    key: item.key,
  }))

  const courseLinks = [
    { href: "/cours", label: t("nav.courseOverview") },
    { href: "/cours/bases", label: t("nav.basics") },
    { href: "/cours/photographe", label: t("nav.bePhotographer") },
    { href: "/cours/videographe", label: t("nav.beVideographer") },
    { href: "/cours/montage-cadrage", label: t("nav.editingFraming") },
  ]

  const aboutLinks = [
    { href: "/about", label: t("nav.whoWeAre") },
    { href: "/about#equipe", label: t("nav.ourTeam") },
  ]

  const handleLinkClick = (href?: string) => {
    setMobileMenuOpen(false)
    if (href?.includes("#")) {
      const id = href.split("#")[1]
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      }, 80)
      return
    }
    scrollToTop()
  }

  return (
    <header className="dark sticky top-0 z-50 w-full bg-black/[.985] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-3 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5" onClick={scrollToTop}>
            <span className="sr-only">Photography Club FSM</span>
            <div className="relative h-12 w-12">
              <Image
                src="/images/photography-logo-white.png"
                alt="Photography Club FSM Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>
        </div>
        <div className="hidden lg:flex lg:gap-x-5 lg:items-center xl:gap-x-7">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
            if (item.key === "about" || item.key === "courses") {
              const links = item.key === "about" ? aboutLinks : courseLinks
              return (
                <DropdownMenu key={item.href}>
                  <DropdownMenuTrigger
                    className={cn(
                      "inline-flex items-center gap-1 text-sm font-semibold leading-6 transition-colors outline-none",
                      isActive ? "text-red-600 dark:text-red-400" : "hover:text-red-600 dark:hover:text-red-400 text-gray-900 dark:text-gray-100",
                    )}
                  >
                    <Scramble text={item.name} />
                    <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                    {links.map((link) => (
                      <DropdownMenuItem key={link.href} asChild>
                        <Link
                          href={link.href}
                          onClick={() => handleLinkClick(link.href)}
                          className={cn(
                            "cursor-pointer",
                            pathname === link.href ? "text-red-600 dark:text-red-400" : "text-gray-900 dark:text-gray-100",
                          )}
                        >
                          {link.label}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-semibold leading-6 transition-colors",
                  isActive ? "text-red-600 dark:text-red-400" : "hover:text-red-600 dark:hover:text-red-400 text-gray-900 dark:text-gray-100",
                )}
                onClick={scrollToTop}
              >
                <Scramble text={item.name} />
              </Link>
            )
          })}
          <LanguageSwitcher />
          <ModeToggle />
        </div>
        <div className="flex lg:hidden items-center gap-2">
          <LanguageSwitcher />
          <ModeToggle />
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800 [&_svg]:size-6"
              >
                <span className="sr-only">{t("nav.openMainMenu")}</span>
                <Menu className="text-gray-900 dark:text-white" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex h-full w-[min(100vw,22rem)] flex-col overflow-y-auto bg-white p-4 text-gray-900 dark:bg-gray-900 dark:text-white sm:max-w-sm sm:p-6">
              <SheetHeader>
                <SheetTitle className="text-left text-xl font-bold text-gray-900 dark:text-white">
                  {t("nav.menu")}
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col space-y-2 pb-8">
                {navigation.map((item) => {
                  const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
                  if (item.key === "about" || item.key === "courses") {
                    const links = item.key === "about" ? aboutLinks : courseLinks
                    return (
                      <div key={item.href} className="space-y-1">
                        <p className="px-4 pt-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                          {item.name}
                        </p>
                        {links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => handleLinkClick(link.href)}
                            className={cn(
                              "block rounded-lg px-4 py-3 text-base font-semibold transition-colors",
                              pathname === link.href
                                ? "bg-black text-white dark:bg-white dark:text-black"
                                : "text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800",
                            )}
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    )
                  }
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => handleLinkClick(item.href)}
                      className={cn(
                        "block rounded-lg px-4 py-3 text-base font-semibold transition-colors",
                        isActive
                          ? "bg-black text-white dark:bg-white dark:text-black"
                          : "text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800",
                      )}
                    >
                      {item.name}
                    </Link>
                  )
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

    </header>
  )
}
