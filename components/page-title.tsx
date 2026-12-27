import Scramble from "@/components/scramble"

/** Bandeau noir des pages intérieures, avec le diaphragme du logo en relief. */
export default function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  // Six lames identiques : l'hexagone central et les arêtes prolongées jusqu'au bord.
  const r = 34
  const blades = Array.from({ length: 6 }, (_, i) => {
    const at = (radius: number, deg: number) => {
      const a = ((deg + i * 60) * Math.PI) / 180
      return `${(Math.cos(a) * radius).toFixed(2)} ${(Math.sin(a) * radius).toFixed(2)}`
    }
    const edge = 100
    // Point où l'arête prolongée rencontre le bord.
    const reach = 60 + (Math.acos((r * Math.cos(Math.PI / 6)) / edge) * 180) / Math.PI - 30
    return `M${at(r, 0)}L${at(r, 60)}L${at(edge, reach)}A${edge} ${edge} 0 0 0 ${at(edge, reach - 60)}Z`
  })
  return (
    <div className="relative isolate overflow-hidden bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-24">
        <h1 className="font-display max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight md:text-6xl"><Scramble text={title} /></h1>
        {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed md:max-w-xl md:text-xl"><Scramble text={subtitle} /></p>}
      </div>
      <div aria-hidden="true" className="absolute -bottom-24 -end-20 -z-10 h-72 w-72 opacity-60 [perspective:900px] md:-end-6 md:bottom-auto md:top-1/2 md:h-[34rem] md:w-[34rem] md:-translate-y-1/2 md:opacity-100">
        <svg viewBox="-102 -102 204 204" className="iris-spin h-full w-full">
          {blades.map((d, i) => (
            <path key={d} d={d} fill={["#2e2e31", "#28282b", "#212124", "#1b1b1d", "#212124", "#28282b"][i]} stroke="#000000" strokeWidth="1.6" strokeLinejoin="round" />
          ))}
        </svg>
      </div>
    </div>
  )
}
