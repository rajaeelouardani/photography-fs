"use client"

import Image from "next/image"
import Tilt from "@/components/tilt"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"

/** Carte qui se remplit pendant que l'on écrit dans le formulaire d'inscription. */
export default function MemberCard({ firstName, lastName, field }: { firstName: string; lastName: string; field: string }) {
  const { t } = useLanguage()
  const name = `${firstName} ${lastName}`.trim()

  return (
    <div aria-hidden="true" className="[perspective:1300px]">
      <div className="mx-auto max-w-sm [transform:rotateY(-13deg)_rotateX(5deg)] rtl:[transform:rotateY(13deg)_rotateX(5deg)]">
        <Tilt amount={16}>
          <div className="relative overflow-hidden rounded-3xl bg-black text-white shadow-[0_40px_80px_-20px_rgba(0,0,0,.55)] ring-1 ring-white/15">
            <div className="relative h-56">
              <Image src="/images/cours/cand-photographer.jpg" alt="" fill sizes="24rem" quality={65} className="object-cover grayscale" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
              <span className="absolute start-1/2 top-4 h-2.5 w-16 -translate-x-1/2 rounded-full bg-white rtl:translate-x-1/2" />
            </div>
            <div className="p-6 pt-3">
              <p className="font-display min-h-[4.4rem] break-words text-3xl font-extrabold leading-[1.15] tracking-tight">
                <span className={cn(!name && "text-gray-500")}>{name || `${t("join.firstName")} ${t("join.lastName")}`}</span>
              </p>
              <p className={cn("mt-2 min-h-6 truncate", field ? "text-gray-200" : "text-gray-500")}>{field || t("join.field")}</p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/20 pt-4">
                <Image src="/images/photography-club-logo.png" alt="" width={46} height={40} className="h-10 w-auto" />
                <span className="font-semibold leading-tight">{t("about.heroTitle")}</span>
              </div>
            </div>
          </div>
        </Tilt>
      </div>
    </div>
  )
}
