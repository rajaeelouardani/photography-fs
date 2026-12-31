"use client"

import { useEffect, useRef, useState, type ComponentType } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Backpack, Camera, ChevronDown, Eye, EyeOff } from "lucide-react"
import GlowCard from "@/components/glow-card"
import { pill } from "@/components/ui/button-classes"
import { genrePhotos, toolPhotos, type ChapterId, type CourseContent } from "@/lib/course"
import { cameras } from "@/lib/course/cameras"
import { neutral, themes, type Adjustments, type Theme } from "@/lib/course/retouch"
import { cn } from "@/lib/utils"
import { Choice, FilmStrip, Heading, Lab, Notes, Rows, Slider, Steps, Switch } from "./parts"
import RealCameras, { Credit } from "./real-cameras"
import type { PhotoSettings, SceneId } from "./photo-engine"

const ObscuraScene = dynamic(() => import("./obscura-scene"), { ssr: false })
const LightPathScene = dynamic(() => import("./light-path-scene"), { ssr: false })
const ProductScene = dynamic(() => import("./product-scene"), { ssr: false })
const ZoetropeScene = dynamic(() => import("./zoetrope-scene"), { ssr: false })
const CinemaScene = dynamic(() => import("./cinema-scene"), { ssr: false })
const LayersScene = dynamic(() => import("./layers-scene"), { ssr: false })
const RetouchCanvas = dynamic(() => import("./retouch-canvas"), { ssr: false })
const PhotoView = dynamic(() => import("./photo-view"), { ssr: false })

type Props = { c: CourseContent }

function Origins({ c }: Props) {
  const [hole, setHole] = useState(12)
  const o = c.origins
  return (
    <>
      <div className="mb-8 grid gap-4 md:grid-cols-2">
        {o.definitions.map((d) => (
          <GlowCard key={d.name} className="p-6">
            <h3 className="text-xl font-bold">{d.name}</h3>
            <p className="mt-2 leading-relaxed text-gray-700 dark:text-gray-300">{d.text}</p>
          </GlowCard>
        ))}
      </div>
      <Lab scene={<ObscuraScene hole={hole / 100} label={o.obscura.title} fallback={c.no3D} />}>
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:gap-10">
          <div>
            <h3 className="text-xl font-bold">{o.obscura.title}</h3>
            <p className="mt-2 leading-relaxed text-gray-300">{o.obscura.text}</p>
          </div>
          <div>
            <Slider label={o.obscura.hole} min={2} max={100} value={hole} onChange={setHole} />
            <p aria-live="polite" className="font-medium">
              {hole < 25 ? o.obscura.small : hole < 60 ? o.obscura.medium : o.obscura.large}
            </p>
          </div>
        </div>
      </Lab>
      <Heading>{o.timelineTitle}</Heading>
      <FilmStrip items={o.timeline} label={o.timelineTitle} />
    </>
  )
}

function Genres({ c }: Props) {
  const g = c.genres
  const [active, setActive] = useState(0)
  // L'angle s'accumule, pour que l'anneau prenne toujours le chemin le plus court.
  const [turn, setTurn] = useState(0)
  const pick = (i: number) => {
    const n = g.items.length
    setTurn(turn + ((((i - active + n / 2) % n) + n) % n) - n / 2)
    setActive(i)
  }
  return (
    <>
      <div className="grid overflow-hidden rounded-3xl bg-black text-white dark:ring-1 dark:ring-white/15 lg:grid-cols-[1fr_17rem]">
        <div dir="ltr" className="relative h-[19rem] overflow-hidden [perspective:1100px] sm:h-[25rem] lg:h-[31rem]">
          <div
            className="absolute left-1/2 top-1/2 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] [--r:15.5rem] [transform-style:preserve-3d] motion-reduce:transition-none sm:[--r:22rem]"
            style={{ transform: `translateZ(calc(var(--r) * -1)) rotateY(${-turn * 45}deg)` }}
          >
            {g.items.map((item, i) => (
              <button
                key={item.name}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => pick(i)}
                style={{ transform: `translate(-50%, -50%) rotateY(${i * 45}deg) translateZ(var(--r))` }}
                className={cn("absolute h-60 w-48 overflow-hidden rounded-2xl transition-opacity duration-700 sm:h-80 sm:w-64", i !== active && "opacity-50")}
              >
                <Image src={genrePhotos[i]} alt="" fill sizes="16rem" quality={75} className="object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="border-t border-white/15 p-5 lg:border-s lg:border-t-0">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {g.items.map((item, i) => (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => pick(i)}
                  className={cn(
                    "min-h-11 w-full rounded-full px-4 text-start text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white lg:text-base",
                    i === active ? "bg-white text-black" : "border border-white/30 hover:border-white lg:border-transparent",
                  )}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div aria-live="polite" className="min-h-28 border-t border-white/15 p-5 md:px-7 lg:col-span-2">
          <p className="font-display text-2xl font-extrabold tracking-tight">{g.items[active].name}</p>
          <p className="mt-1 max-w-3xl text-lg leading-relaxed text-gray-300">{g.items[active].text}</p>
        </div>
      </div>
      <Heading>{g.versusTitle}</Heading>
      <div className="grid gap-4 md:grid-cols-2">
        {g.versus.map((v, i) => (
          <article key={v.name} className="relative flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-black p-6 text-white">
            <Image src={`/images/cours/bases/${i ? "reportage" : "mains"}.jpg`} alt="" fill sizes="(max-width: 768px) 100vw, 40vw" quality={70} className="object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
            <h4 className="relative text-xl font-bold">{v.name}</h4>
            <p className="relative mt-2 leading-relaxed text-gray-200">{v.text}</p>
          </article>
        ))}
      </div>
    </>
  )
}

function ToolCard({ name, text, photo }: { name: string; text: string; photo: string | null }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <button
      type="button"
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
      className="block aspect-[4/5] w-full rounded-2xl text-start [perspective:900px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
    >
      <span className={cn("relative block h-full w-full transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none", flipped && "[transform:rotateY(180deg)]")}>
        <span className="absolute inset-0 flex items-end overflow-hidden rounded-2xl bg-black p-4 text-white [backface-visibility:hidden]">
          {photo ? (
            <Image src={photo} alt="" fill sizes="(max-width: 640px) 50vw, 15rem" quality={65} className="object-cover" />
          ) : (
            <Backpack strokeWidth={1.1} className="absolute left-1/2 top-[42%] h-24 w-24 -translate-x-1/2 -translate-y-1/2" />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
          <span className="relative font-bold leading-tight">{name}</span>
        </span>
        <span className="absolute inset-0 flex flex-col justify-center rounded-2xl bg-black p-5 text-white [backface-visibility:hidden] [transform:rotateY(180deg)] dark:bg-white dark:text-black">
          <span className="font-bold leading-tight">{name}</span>
          <span className="mt-2 leading-relaxed">{text}</span>
        </span>
      </span>
    </button>
  )
}

function Gear({ c }: Props) {
  const g = c.gear
  return (
    <>
      <Rows items={g.questions} />
      <Heading>{g.toolsTitle}</Heading>
      <p className="-mt-3 mb-5 text-gray-600 dark:text-gray-400">{g.toolsHint}</p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {g.tools.map((tool, i) => (
          <li key={tool.name}>
            <ToolCard {...tool} photo={toolPhotos[i]} />
          </li>
        ))}
      </ul>
    </>
  )
}

const apertures = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22]
const shutters = [1 / 4000, 1 / 2000, 1 / 1000, 1 / 500, 1 / 250, 1 / 125, 1 / 60, 1 / 30, 1 / 15, 1 / 8, 1 / 4, 1 / 2, 1, 2, 5, 10]
const isos = [100, 200, 400, 800, 1600, 3200, 6400, 12800]

/** Mêmes valeurs que `cases` du moteur, écrites ici pour ne pas charger three.js avec la page. */
const presets: PhotoSettings[] = [
  { scene: "portrait", aperture: 2.8, shutter: 1 / 250, iso: 100, focal: 135, focus: 3.5, tripod: false },
  { scene: "sport", aperture: 5.6, shutter: 1 / 1000, iso: 200, focal: 70, focus: 6.4, tripod: false },
  { scene: "night", aperture: 16, shutter: 10, iso: 800, focal: 32, focus: 9, tripod: true },
]
const lightOf = (s: PhotoSettings) => Math.log2((s.shutter * s.iso) / 100 / s.aperture ** 2)
const seconds = (t: number) => (t < 1 ? `1/${Math.round(1 / t)} s` : `${t} s`)

/** Le diaphragme à six lames, à l'ouverture choisie. */
function IrisIcon({ aperture }: { aperture: number }) {
  const r = 78 * Math.sqrt(1.4 / aperture)
  const at = (radius: number, deg: number) => `${(Math.cos((deg * Math.PI) / 180) * radius).toFixed(1)} ${(Math.sin((deg * Math.PI) / 180) * radius).toFixed(1)}`
  const reach = 30 + (Math.acos((r * Math.cos(Math.PI / 6)) / 100) * 180) / Math.PI
  return (
    <svg viewBox="-104 -104 208 208" aria-hidden="true" className="h-20 w-20 shrink-0">
      <circle r="100" fill="#fff" />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${at(r, i * 60)}L${at(r, i * 60 + 60)}L${at(100, i * 60 + reach)}A100 100 0 0 0 ${at(100, i * 60 + reach - 60)}Z`} fill="#1d1d20" stroke="#8a8a90" strokeWidth="2" strokeLinejoin="round" />
      ))}
    </svg>
  )
}

function Exposure({ c }: Props) {
  const e = c.exposure
  const [scene, setScene] = useState(0)
  const [settings, setSettings] = useState(presets[0])
  const change = (patch: Partial<PhotoSettings>) => setSettings({ ...settings, ...patch })
  const nearest = (list: number[], v: number) => list.reduce((best, x, i) => (Math.abs(Math.log(x / v)) < Math.abs(Math.log(list[best] / v)) ? i : best), 0)
  const off = Math.round((lightOf(settings) - lightOf(presets[scene])) * 3) / 3
  const f = e.feedback
  const notes = [
    settings.aperture <= 2.8 ? f.wide : settings.aperture >= 11 ? f.narrow : null,
    settings.shutter <= 1 / 500 ? f.fast : settings.shutter >= 1 / 30 ? f.slow : null,
    settings.shutter > 1 / 60 && !settings.tripod ? f.shake : null,
    settings.iso >= 1600 ? f.noise : null,
  ].filter(Boolean)

  return (
    <>
      <Lab scene={<PhotoView settings={settings} label={e.cases[scene].name} fallback={c.no3D} />}>
        <Choice
          label={e.casesTitle}
          options={e.cases.map((x) => x.name)}
          value={scene}
          onChange={(i) => {
            setScene(i)
            setSettings(presets[i])
          }}
        />
        <p className="mt-3 leading-relaxed text-gray-300">{e.cases[scene].text}</p>
        <div className="mt-5 grid gap-x-10 gap-y-2 border-t border-white/15 pt-5 md:grid-cols-3">
          <Slider label={e.aperture} display={`f/${settings.aperture}`} min={0} max={apertures.length - 1} value={nearest(apertures, settings.aperture)} onChange={(i) => change({ aperture: apertures[i] })} />
          <Slider label={e.shutter} display={seconds(settings.shutter)} min={0} max={shutters.length - 1} value={nearest(shutters, settings.shutter)} onChange={(i) => change({ shutter: shutters[i] })} />
          <Slider label={e.iso} display={`${settings.iso}`} min={0} max={isos.length - 1} value={nearest(isos, settings.iso)} onChange={(i) => change({ iso: isos[i] })} />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
          <IrisIcon aperture={settings.aperture} />
          <div>
            <p className="text-sm font-semibold">{e.meter}</p>
            <div dir="ltr" className="relative mt-2 h-9 w-52">
              <div aria-hidden="true" className="flex justify-between text-xs tabular-nums text-gray-300">
                {[-3, -2, -1, 0, 1, 2, 3].map((n) => (
                  <span key={n} className="w-4 text-center">{n > 0 ? `+${n}` : n}</span>
                ))}
              </div>
              <span className="absolute inset-x-2 top-6 h-px bg-white/50" />
              <span
                className={cn("absolute top-[1.1rem] h-3.5 w-1.5 -translate-x-1/2 rounded-full transition-all duration-300", Math.abs(off) <= 1 ? "bg-white" : "bg-red-500")}
                style={{ left: `calc(0.5rem + (100% - 1rem) * ${(Math.max(-3.2, Math.min(3.2, off)) + 3) / 6})` }}
              />
            </div>
          </div>
          <Switch label={e.tripod} on={settings.tripod} onChange={(tripod) => change({ tripod })} />
        </div>
        <ul aria-live="polite" className="mt-5 min-h-[7.5rem] space-y-1.5 border-t border-white/15 pt-4 leading-relaxed text-gray-200">
          <li className="font-semibold text-white">{Math.abs(off) <= 1 ? f.good : off > 0 ? f.over : f.under}</li>
          {notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </Lab>

      <p className="mt-8 text-lg font-medium leading-relaxed">{e.triangle}</p>
      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        {e.settings.map((s) => (
          <GlowCard key={s.name} className="p-6">
            <h3 className="text-xl font-bold leading-snug">{s.name}</h3>
            <p className="mt-2 leading-relaxed text-gray-700 dark:text-gray-300">{s.text}</p>
            {[
              { title: c.effects, list: s.effects },
              { title: c.mistakes, list: s.mistakes },
            ].map((part) => (
              <div key={part.title}>
                <h4 className="mt-4 font-bold">{part.title}</h4>
                <ul className="mt-1 list-disc space-y-1.5 ps-5 leading-relaxed text-gray-700 marker:text-gray-400 dark:text-gray-300">
                  {part.list.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </GlowCard>
        ))}
      </div>
    </>
  )
}

function Bodies({ c }: Props) {
  const b = c.bodies
  const [kind, setKind] = useState<"reflex" | "hybrid">("reflex")
  const [shooting, setShooting] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const shoot = () => {
    clearTimeout(timer.current)
    setShooting(true)
    timer.current = setTimeout(() => setShooting(false), 5200)
  }
  return (
    <>
      <Lab scene={<LightPathScene kind={kind} shooting={shooting} labels={b.labels} label={b.paths[kind]} fallback={c.no3D} />}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Choice
            label={b.title}
            options={[b.reflex, b.hybrid]}
            value={kind === "reflex" ? 0 : 1}
            onChange={(i) => {
              clearTimeout(timer.current)
              setShooting(false)
              setKind(i ? "hybrid" : "reflex")
            }}
          />
          <button type="button" onClick={shoot} className={pill.onDark}>
            <Camera className="h-5 w-5" />
            {b.shoot}
          </button>
        </div>
        <p aria-live="polite" className="mt-5 min-h-[5.5rem] max-w-3xl text-lg leading-relaxed text-gray-200">
          {b.paths[shooting ? (`${kind}Shot` as const) : kind]}
        </p>
      </Lab>
      <Heading>{c.cameras.insideTitle}</Heading>
      <div className="grid gap-5 md:grid-cols-2">
        {[
          { view: cameras[1].views[2], text: c.cameras.insideMirror },
          { view: cameras[2].views[0], text: c.cameras.insideSensor },
        ].map(({ view, text }) => (
          <figure key={view.photo}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-gray-200 bg-white dark:border-gray-800">
              <Image src={view.photo} alt={text} fill sizes="(max-width: 768px) 100vw, 40vw" quality={80} className="object-cover" />
            </div>
            <figcaption>
              <p className="mt-3 leading-relaxed">{text}</p>
              <Credit view={view} c={c} className="mt-1 text-gray-600 dark:text-gray-400" />
            </figcaption>
          </figure>
        ))}
      </div>
      <Heading>{b.compareTitle}</Heading>
      <table className="w-full table-fixed text-start">
        <thead>
          <tr className="border-b-2 border-black text-start dark:border-white">
            <th className="hidden w-[22%] py-3 sm:table-cell">
              <span className="sr-only">{b.compareTitle}</span>
            </th>
            <th className="py-3 pe-4 text-start text-lg font-bold">{b.reflex}</th>
            <th className="py-3 text-start text-lg font-bold">{b.hybrid}</th>
          </tr>
        </thead>
        <tbody>
          {b.compare.map((row) => (
            <tr key={row.name} className="border-b border-gray-200 align-top dark:border-gray-800">
              <th scope="row" className="hidden py-3.5 pe-4 text-start font-bold sm:table-cell">{row.name}</th>
              <td className="py-3.5 pe-4 leading-relaxed text-gray-700 dark:text-gray-300">
                <span className="block font-bold text-black dark:text-white sm:hidden">{row.name}</span>
                {row.reflex}
              </td>
              <td className="py-3.5 leading-relaxed text-gray-700 dark:text-gray-300">
                <span aria-hidden="true" className="invisible block font-bold sm:hidden">{row.name}</span>
                {row.hybrid}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 text-lg font-medium leading-relaxed">{b.conclusion}</p>
    </>
  )
}

const depths = [2, 4.5, 10]

function Controls({ c }: Props) {
  const k = c.controls
  const [focus, setFocus] = useState(1)
  const [focal, setFocal] = useState(50)
  const settings: PhotoSettings = useStable({ scene: "trio" as SceneId, aperture: 2.8, shutter: 1 / 250, iso: 100, focal, focus: depths[focus], tripod: true })
  return (
    <>
      <Lab scene={<PhotoView settings={settings} label={k.planes[focus]} fallback={c.no3D} />}>
        <div className="grid gap-x-10 gap-y-4 md:grid-cols-2">
          <div>
            <Slider label={k.focus} display={`${depths[focus]} m`} min={0} max={2} value={focus} onChange={setFocus} />
            <p aria-live="polite" className="leading-relaxed text-gray-200">{k.planes[focus]}</p>
          </div>
          <div>
            <Slider label={k.zoom} display={`${focal} mm`} min={20} max={200} step={5} value={focal} onChange={setFocal} />
            <p aria-live="polite" className="leading-relaxed text-gray-200">{focal < 40 ? k.wide : focal < 85 ? k.normal : k.tele}</p>
          </div>
        </div>
      </Lab>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {k.groups.map((g) => (
          <GlowCard key={g.name} className="p-6">
            <h3 className="text-xl font-bold">{g.name}</h3>
            <dl className="mt-3 space-y-3">
              {g.items.map((x) => (
                <div key={x.name}>
                  <dt className="font-bold"><bdi>{x.name}</bdi></dt>
                  <dd className="leading-relaxed text-gray-700 dark:text-gray-300">{x.text}</dd>
                </div>
              ))}
            </dl>
          </GlowCard>
        ))}
      </div>
      <Heading>{c.cameras.title}</Heading>
      <RealCameras c={c} />
      <details className="group mt-6 border-y border-gray-200 dark:border-gray-800">
        <summary className="flex min-h-12 cursor-pointer items-center py-3 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-current">
          {c.cameras.allButtons}
          <ChevronDown className="ms-auto h-5 w-5 transition-transform group-open:rotate-180" />
        </summary>
        <div className="pb-5">
      <div className="space-y-5">
            {k.buttons.map((side) => (
              <div key={side.name}>
                <h4 className="font-bold">{side.name}</h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {side.items.map((x) => (
                    <li key={x} className="rounded-full border border-gray-300 px-3.5 py-1.5 text-sm dark:border-gray-700"><bdi>{x}</bdi></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </details>
      <Link href="/3d-camera" className={`${pill.solid} mt-6`}>
        {k.buttonsLink}
        <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
      </Link>
    </>
  )
}

/** Garde le même objet tant que son contenu ne change pas. */
function useStable<T>(value: T) {
  const ref = useRef(value)
  if (JSON.stringify(ref.current) !== JSON.stringify(value)) ref.current = value
  return ref.current
}

const retouchPhotos = ["/images/karting-06.jpg", "/images/landscape-3.jpeg", "/images/architecture-3.jpeg"]

function Editing({ c }: Props) {
  const e = c.editing
  const [photo, setPhoto] = useState(0)
  const [theme, setTheme] = useState<Theme>("vintage")
  const [adjust, setAdjust] = useState<Adjustments>(neutral)
  const [split, setSplit] = useState(50)
  const canvas = "absolute inset-0 h-full w-full object-cover"
  return (
    <>
      <Lab
        ratio="aspect-[3/2]"
        scene={
          <div dir="ltr" className="absolute inset-0 overflow-hidden">
            <RetouchCanvas src={retouchPhotos[photo]} theme={theme} adjust={adjust} label={e.themes[theme].name} className={canvas} />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
              <Image src={retouchPhotos[photo]} alt={e.themes.none.name} fill sizes="(max-width: 1024px) 100vw, 60vw" quality={75} className="object-cover" />
            </div>
            <span className="absolute bottom-3 left-3 rounded-full bg-black px-3 py-1 text-sm font-semibold">{e.before}</span>
            <span className="absolute bottom-3 right-3 rounded-full bg-black px-3 py-1 text-sm font-semibold">{e.after}</span>
            <span aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${split}%` }}>
              <span className="absolute left-1/2 top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-black/50" />
            </span>
            <input type="range" min={0} max={100} value={split} aria-label={e.compare} onChange={(x) => setSplit(Number(x.target.value))} className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
          </div>
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-bold">{e.themesTitle}</h3>
          <Choice label={e.photo} options={retouchPhotos.map((_, i) => `${e.photo} ${i + 1}`)} value={photo} onChange={setPhoto} />
        </div>
        <div className="mt-4">
          <Choice label={e.themesTitle} options={themes.map((x) => e.themes[x].name)} value={themes.indexOf(theme)} onChange={(i) => setTheme(themes[i])} />
        </div>
        <p aria-live="polite" className="mt-4 min-h-14 max-w-3xl leading-relaxed text-gray-200">{e.themes[theme].text}</p>
        <div className="mt-4 grid gap-x-10 gap-y-1 border-t border-white/15 pt-5 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(e.sliders) as (keyof Adjustments)[]).map((key) => (
            <Slider key={key} label={e.sliders[key]} display={`${adjust[key] > 0 ? "+" : ""}${adjust[key]}`} min={key === "vignette" ? 0 : -100} max={100} step={5} value={adjust[key]} onChange={(v) => setAdjust({ ...adjust, [key]: v })} />
          ))}
          <div className="flex items-end pb-2">
            <button
              type="button"
              onClick={() => {
                setAdjust(neutral)
                setTheme("none")
              }}
              className={pill.outlineOnDark}
            >
              {e.reset}
            </button>
          </div>
        </div>
      </Lab>
      <Heading>{e.stepsTitle}</Heading>
      <Steps items={e.steps} />
      <p className="mt-4 leading-relaxed">
        <strong>{e.softwareTitle}</strong> : <bdi>{e.software.join(", ")}</bdi>.
      </p>
    </>
  )
}

const series = [6, 3, 5, 4].map((n) => `/images/karting-0${n}.jpg`)

function Software({ c }: Props) {
  const s = c.software
  const [adjust, setAdjust] = useState<Adjustments>({ ...neutral, contrast: 15, warmth: 40, exposure: -15 })
  const [sync, setSync] = useState(false)
  const [visible, setVisible] = useState([true, true, true, true])
  const [opacity, setOpacity] = useState([1, 1, 1, 1])
  const [active, setActive] = useState(1)
  const [spread, setSpread] = useState(80)
  return (
    <>
      <div className="mb-10 grid gap-4 md:grid-cols-2">
        {s.which.map((x) => (
          <GlowCard key={x.name} className="p-6">
            <h3 className="font-display text-2xl font-extrabold tracking-tight"><bdi>{x.name}</bdi></h3>
            <p className="mt-2 leading-relaxed text-gray-700 dark:text-gray-300">{x.text}</p>
          </GlowCard>
        ))}
      </div>

      <Lab
        ratio="aspect-[3/2]"
        scene={
          <div className="absolute inset-0 grid grid-cols-2 gap-1 bg-black">
            {series.map((src, i) => (
              <div key={src} className="relative overflow-hidden">
                <RetouchCanvas src={src} theme="none" adjust={i === 0 || sync ? adjust : neutral} width={600} height={400} label={`${c.editing.photo} ${i + 1}`} className="absolute inset-0 h-full w-full object-cover" />
                {i === 0 && <span className="absolute bottom-3 start-3 rounded-full bg-white px-3 py-1 text-sm font-semibold text-black">{s.reference}</span>}
              </div>
            ))}
          </div>
        }
      >
        <div className="grid gap-x-10 gap-y-5 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold">{s.lrTitle}</h3>
            <p className="mb-4 mt-2 leading-relaxed text-gray-300">{s.lrText}</p>
            <Switch label={s.sync} on={sync} onChange={setSync} />
          </div>
          <div>
            {(["exposure", "contrast", "warmth", "saturation"] as const).map((key) => (
              <Slider key={key} label={c.editing.sliders[key]} display={`${adjust[key] > 0 ? "+" : ""}${adjust[key]}`} min={-100} max={100} step={5} value={adjust[key]} onChange={(v) => setAdjust({ ...adjust, [key]: v })} />
            ))}
          </div>
        </div>
      </Lab>
      <Heading>{s.lrPanels}</Heading>
      <Notes items={s.panels} />

      <h3 className="font-display mb-5 mt-14 text-2xl font-extrabold leading-tight tracking-tight md:text-3xl rtl:leading-snug">{s.psTitle}</h3>
      <Lab scene={<LayersScene visible={visible} active={active} opacity={opacity} spread={spread / 100} label={s.psTitle} fallback={c.no3D} />}>
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          <div>
            <p className="mb-4 leading-relaxed text-gray-300">{s.psText}</p>
            <Slider label={s.spread} min={0} max={100} value={spread} onChange={setSpread} />
            <Slider label={s.opacity} display={`${Math.round(opacity[active] * 100)} %`} min={0} max={100} step={5} value={Math.round(opacity[active] * 100)} onChange={(v) => setOpacity(opacity.map((o, i) => (i === active ? v / 100 : o)))} />
            <p aria-live="polite" className="min-h-12 leading-relaxed text-gray-200">{s.layers[active].text}</p>
          </div>
          {/* Comme dans Photoshop, le calque du dessus est en haut de la liste. */}
          <ul className="flex flex-col-reverse justify-end gap-2">
            {s.layers.map((layer, i) => (
              <li key={layer.name} className={cn("flex items-center rounded-xl border", i === active ? "border-white" : "border-white/25")}>
                <button
                  type="button"
                  aria-label={`${visible[i] ? s.hide : s.show} : ${layer.name}`}
                  aria-pressed={visible[i]}
                  onClick={() => setVisible(visible.map((v, k) => (k === i ? !v : v)))}
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-s-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  {visible[i] ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5 text-gray-400" />}
                </button>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={cn("min-h-12 flex-1 rounded-e-xl px-3 text-start font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-white", i === active && "bg-white text-black", !visible[i] && i !== active && "text-gray-400")}
                >
                  {layer.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Lab>
      <Heading>{s.psTools}</Heading>
      <p className="-mt-3 mb-5 text-gray-600 dark:text-gray-400">{s.macNote}</p>
      <Notes items={s.tools} shortcut={s.shortcut} />
      <Heading>{s.flowTitle}</Heading>
      <Steps items={s.flow} />
      <Heading>{s.formatsTitle}</Heading>
      <Notes items={s.formats} />
    </>
  )
}

function Product({ c }: Props) {
  const p = c.product
  const [light, setLight] = useState(1)
  const [angle, setAngle] = useState(2)
  const [source, setSource] = useState(0)
  const [soft, setSoft] = useState(true)
  const groups = [
    { title: p.lightTitle, list: p.lights, value: light, set: setLight },
    { title: p.angleTitle, list: p.angles, value: angle, set: setAngle },
    { title: p.sourceTitle, list: p.sources, value: source, set: setSource },
  ]
  return (
    <>
      <Lab scene={<ProductScene light={light} angle={angle} natural={source === 0} soft={soft} label={`${p.lights[light].name}, ${p.angles[angle].name}`} fallback={c.no3D} />}>
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="mb-2 font-semibold">{g.title}</h3>
              <Choice label={g.title} options={g.list.map((x) => x.name)} value={g.value} onChange={g.set} />
              <p aria-live="polite" className="mt-2.5 leading-relaxed text-gray-300">{g.list[g.value].text}</p>
            </div>
          ))}
          <div>
            <Switch label={p.diffuser} on={soft} onChange={setSoft} />
            <p aria-live="polite" className="mt-2.5 leading-relaxed text-gray-300">{soft ? p.diffuserOn : p.diffuserOff}</p>
          </div>
        </div>
      </Lab>
      <Heading>{p.materialsTitle}</Heading>
      <Rows items={p.materials} />
    </>
  )
}

function Cinema({ c }: Props) {
  const k = c.cinema
  const [fps, setFps] = useState(4)
  const [shot, setShot] = useState(1)
  const [angle, setAngle] = useState(0)
  const [move, setMove] = useState(0)
  const [lights, setLights] = useState([true, true, true])
  const [grid, setGrid] = useState(false)
  const groups = [
    { title: k.shotTitle, list: k.shots, value: shot, set: setShot },
    { title: k.moveTitle, list: k.moves, value: move, set: setMove },
    { title: k.angleTitle, list: k.angles, value: angle, set: setAngle },
  ]
  return (
    <>
      <Lab
        ratio="aspect-[3/2] md:aspect-[2/1]"
        scene={
          <>
            <CinemaScene shot={shot} angle={angle} move={move} lights={lights} label={`${k.shots[shot].name}, ${k.angles[angle].name}, ${k.moves[move].name}`} fallback={c.no3D} />
            {grid && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <span className="absolute inset-x-0 top-1/3 h-1/3 border-y border-white/60" />
                <span className="absolute inset-y-0 left-1/3 w-1/3 border-x border-white/60" />
              </div>
            )}
          </>
        }
      >
        <h3 className="text-xl font-bold">{k.setTitle}</h3>
        <p className="mb-6 mt-2 max-w-3xl leading-relaxed text-gray-300">{k.setText}</p>
        <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="mb-2 font-semibold">{g.title}</h4>
              <Choice label={g.title} options={g.list.map((x) => x.name)} value={g.value} onChange={g.set} />
              <p aria-live="polite" className="mt-2.5 min-h-12 leading-relaxed text-gray-300">{g.list[g.value].text}</p>
            </div>
          ))}
          <div>
            <h4 className="mb-2 font-semibold">{k.lightTitle}</h4>
            <ul className="space-y-2">
              {k.lights.map((x, i) => (
                <li key={x.name}>
                  <Switch label={x.name} on={lights[i]} onChange={(on) => setLights(lights.map((l, n) => (n === i ? on : l)))} />
                  <p className="leading-relaxed text-gray-300">{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-6 border-t border-white/15 pt-4">
          <Switch label={k.grid} on={grid} onChange={setGrid} />
        </div>
      </Lab>
      <Heading>{k.filmingTitle}</Heading>
      <Notes items={k.filming} />
      <Heading>{k.workTitle}</Heading>
      <Steps items={k.work} />
      <div className="mt-12">
        <Lab scene={<ZoetropeScene fps={fps} label={k.title} fallback={c.no3D} />}>
          <div className="grid items-center gap-x-10 gap-y-3 md:grid-cols-2">
            <Slider label={k.speed} display={`${fps}`} min={1} max={30} value={fps} onChange={setFps} />
            <p aria-live="polite" className="min-h-14 text-lg leading-relaxed text-gray-200">{fps < 9 ? k.slow : fps < 21 ? k.fluid : k.film}</p>
          </div>
        </Lab>
      </div>
      <Heading>{k.timelineTitle}</Heading>
      <FilmStrip items={k.timeline} label={k.timelineTitle} />
      <GlowCard className="mt-12 grid items-center gap-6 p-6 md:grid-cols-[1fr_auto] md:p-10">
        <div>
          <h3 className="font-display text-3xl font-extrabold tracking-tight">{k.endTitle}</h3>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">{k.end}</p>
        </div>
        <Link href="/inscription" className={pill.solid}>{k.join}</Link>
      </GlowCard>
    </>
  )
}

export const chapters: Record<ChapterId, ComponentType<Props>> = {
  origins: Origins,
  genres: Genres,
  gear: Gear,
  exposure: Exposure,
  bodies: Bodies,
  controls: Controls,
  editing: Editing,
  software: Software,
  product: Product,
  cinema: Cinema,
}
