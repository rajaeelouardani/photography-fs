import type { ReactNode } from "react"
import Scramble from "@/components/scramble"
import WireFigure from "@/components/wire-figure"
import type { WireShape } from "@/lib/wire-shapes"

/** Ouverture d'une page : faisceaux de lumière, titre, et une forme 3D propre à la page. */
export default function PageTitle({
  title,
  subtitle,
  shape,
  children,
}: {
  title: string
  subtitle?: string
  shape: WireShape
  children?: ReactNode
}) {
  return (
    <div className="relative isolate overflow-hidden bg-black text-white">
      <div aria-hidden="true" className="page-beams" />
      <div className="mx-auto grid max-w-7xl items-center px-5 pb-12 pt-10 md:min-h-[27rem] md:grid-cols-[1.3fr_1fr] md:gap-10 md:px-8 md:py-10">
        <div>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[1.02] tracking-tight rtl:leading-[1.3]">
            <Scramble text={title} />
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-300 md:text-xl">
              <Scramble text={subtitle} />
            </p>
          )}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        <WireFigure
          shape={shape}
          className="row-start-1 mx-auto -mb-2 -mt-6 max-w-[15rem] md:col-start-2 md:my-0 md:max-w-[27rem]"
        />
      </div>
    </div>
  )
}
