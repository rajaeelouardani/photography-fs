/**
 * Fabrique le PDF du cours et les pages du livre 3D, à partir du même texte que le site.
 * Usage : node scripts/course-pdf/build.mjs
 * Il faut Playwright, un accès à Google Fonts, et pdftoppm (poppler) pour les pages du livre.
 */
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"
import { cameras } from "../../lib/course/cameras.ts"
import fr from "../../lib/course/fr.ts"

const { chromium } = createRequire(import.meta.url)("playwright")
const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(here, "../..")
const work = path.join(root, "node_modules/.cache/course-pdf")
fs.mkdirSync(work, { recursive: true })

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0")
const pending = []
let count = 0

/** Une image recadrée et réduite à sa taille d'impression (150 à 200 points par pouce). */
function image(file, width, height, { position = "attention", className = "" } = {}) {
  const target = path.join(work, `${++count}.jpg`)
  const scale = 7.2 // pixels par millimètre
  pending.push(
    sharp(path.join(root, file))
      .rotate()
      .resize(Math.round(width * scale), Math.round(height * scale), { fit: "cover", position })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(target),
  )
  return `<img class="${className}" src="file://${target}" style="width:${width}mm;height:${height}mm" alt="">`
}
const photo = (name, w, h, o) => image(`public/images/cours/bases/${name}.jpg`, w, h, o)
const shot = (name, w, h, o) => image(`scripts/course-pdf/captures/${name}.jpg`, w, h, { position: "centre", ...o })
const club = (name, w, h, o) => image(`public/images/${name}`, w, h, o)

const pages = []
const starts = {}
function page(html, { dark = false, plain = false, chapter } = {}) {
  if (chapter) starts[chapter] = pages.length + 1
  const n = pages.length + 1
  pages.push(`<section class="page ${dark ? "dark" : ""}">${html}${plain ? "" : `<footer><span>${fr.title}</span><b>${n}</b></footer>`}</section>`)
}
const figure = (img, title, text = "") => `<figure>${img}<figcaption>${title ? `<b>${esc(title)}</b>` : ""}${text ? `<span>${esc(text)}</span>` : ""}</figcaption></figure>`
const rows = (items) => `<dl class="rows">${items.map((x) => `<div><dt>${esc(x.name)}</dt><dd>${esc(x.text)}</dd></div>`).join("")}</dl>`
const head = (title, lead) => `<h1>${esc(title)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ""}`
const points = (title, list) => `<h4>${title}</h4><ul>${list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`

function iris(aperture, size = 24) {
  const r = 78 * Math.sqrt(1.4 / aperture)
  const at = (radius, deg) => `${(Math.cos((deg * Math.PI) / 180) * radius).toFixed(1)} ${(Math.sin((deg * Math.PI) / 180) * radius).toFixed(1)}`
  const reach = 30 + (Math.acos((r * Math.cos(Math.PI / 6)) / 100) * 180) / Math.PI
  const blades = Array.from({ length: 6 }, (_, i) => `<path d="M${at(r, i * 60)}L${at(r, i * 60 + 60)}L${at(100, i * 60 + reach)}A100 100 0 0 0 ${at(100, i * 60 + reach - 60)}Z" fill="#111" stroke="#999" stroke-width="2"/>`).join("")
  return `<svg viewBox="-104 -104 208 208" style="width:${size}mm;height:${size}mm"><circle r="101" fill="#fff" stroke="#111" stroke-width="3"/>${blades}</svg>`
}

const real = (view, w, h) => image(`public${view.photo}`, w, h, { position: "centre" })
const credit = (view) => `<span class="credit">Photo : ${view.credit.author}, Wikimedia Commons, ${view.credit.license}</span>`

// ————— Pages —————

page(
  `<div class="cover-photo">${photo("boitier", 210, 297, { position: "centre" })}</div>
   <div class="cover"><img src="file://${root}/public/images/photography-club-logo.png" style="height:26mm;width:auto" alt="">
   <div><h1>Bases<br>de la<br>photographie</h1><p>${fr.author}</p><p>Photography Club FSM, Faculté des Sciences de Meknès</p></div></div>`,
  { dark: true, plain: true },
)

page("@SOMMAIRE@", { dark: true, plain: true })

const o = fr.origins
page(
  `${head(o.title, o.lead)}
   <div class="two">${o.definitions.map((d) => `<div><h3>${d.name}</h3><p>${esc(d.text)}</p></div>`).join("")}</div>
   <h2>${o.obscura.title}</h2><p class="wide">${esc(o.obscura.text)}</p>
   <div class="bottom">${[["obscura-petit", o.obscura.small], ["obscura-grand", o.obscura.large]].map(([f, t]) => `<div class="case">${shot(f, 104, 64)}<p class="mid">${esc(t)}</p></div>`).join("")}</div>`,
  { chapter: "origins" },
)
page(
  `<h1>${o.timelineTitle}</h1>
   <ol class="time">${o.timeline.map((x) => `<li><b>${x.date}</b><p>${esc(x.text)}</p></li>`).join("")}</ol>`,
  { dark: true },
)

const genreImages = [
  club("portrait-5.jpeg", 42, 56), photo("commercial", 42, 56), photo("faune", 42, 56), club("landscape-4.jpeg", 42, 56),
  club("street-7.jpeg", 42, 56), club("karting-06.jpg", 42, 56), club("session-6.jpeg", 42, 56), photo("nuit", 42, 56, { position: "centre" }),
]
page(
  `${head(fr.genres.title, "Huit genres, huit façons de regarder : à chacun sa lumière, sa distance et son moment.")}
   <div class="four genres">${fr.genres.items.map((g, i) => figure(genreImages[i], g.name, g.text)).join("")}</div>`,
  { chapter: "genres" },
)
page(
  `<h1 class="small">${esc(fr.genres.versusTitle)}</h1>
   ${fr.genres.versus.map((v, i) => `<div class="versus">${photo(i ? "reportage" : "photographe", 178, 78)}<h3>${v.name}</h3><p>${esc(v.text)}</p></div>`).join("")}`,
)

const g = fr.gear
page(`${head(g.title, g.lead)}${rows(g.questions)}<div class="bottom">${photo("objectifs", 178, 62)}</div>`, { chapter: "gear" })
const bag = `<div class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1"><path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 10h8M8 18h8M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg></div>`
const tools = ["stabilisateur", "objectifs", null, "ring-light", "trepied", "flash", "filtre", "micro", "logiciels", "cartes", "fonds", "action-cam", "poste"]
page(
  `<h1 class="small">${g.toolsTitle}</h1>
   <div class="tools">${g.tools.map((t, i) => `<div>${tools[i] ? photo(tools[i], 30, 30) : bag}<p><b>${t.name}</b>${esc(t.text)}</p></div>`).join("")}</div>`,
)

const e = fr.exposure
page(
  `${head(e.title, "Une photo réussie commence par l'observation de la lumière, puis par trois réglages : l'ouverture, la vitesse et la sensibilité ISO.")}
   <svg class="triangle" viewBox="0 0 178 142"><path d="M89 12 L166 128 L12 128 Z" fill="none" stroke="#fff" stroke-width="1.2"/>
     <g fill="#000"><circle cx="89" cy="16" r="15"/><circle cx="24" cy="122" r="15"/><circle cx="154" cy="122" r="15"/></g>
     <g transform="translate(89 16) scale(.125)">${iris(2.8).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>
     <g transform="translate(24 122)" fill="none" stroke="#fff" stroke-width="1.2"><circle r="12"/><path d="M0 -7V0L5 4M0 -15v3M-3 -15h6" stroke-linecap="round"/></g>
     <g transform="translate(154 122)"><rect x="-12" y="-12" width="24" height="24" rx="2" fill="none" stroke="#fff" stroke-width="1.2"/>
       ${Array.from({ length: 49 }, (_, i) => `<circle cx="${(i % 7) * 3 - 9}" cy="${Math.floor(i / 7) * 3 - 9}" r="${0.35 + ((i * 37) % 11) / 13}" fill="#fff"/>`).join("")}</g>
     <g class="tri-text" text-anchor="middle" fill="#fff"><text x="89" y="70" class="big">Exposition</text><text x="89" y="79">la même lumière,</text><text x="89" y="85.5">trois façons de l'obtenir</text></g>
     <g class="tri-name" fill="#fff"><text x="109" y="15">Ouverture</text><text x="109" y="21.5" class="sub">zone nette</text>
       <text x="44" y="114">Vitesse</text><text x="44" y="120.5" class="sub">mouvement</text><text x="134" y="114" text-anchor="end">ISO</text><text x="134" y="120.5" class="sub" text-anchor="end">grain</text></g></svg>
   <p class="big">${esc(e.triangle)}</p>`,
  { dark: true, chapter: "exposure" },
)

const pairs = [
  [["ouverture-grande", "f/1,4, 1/1000 s, ISO 100"], ["ouverture-petite", "f/16, 1/60 s, ISO 800"]],
  [["vitesse-rapide", "1/1000 s, f/5,6, ISO 200"], ["vitesse-lente", "1/30 s, f/22, ISO 100"]],
  [["iso-bas", "ISO 100, 1/250 s, f/2,8"], ["iso-haut", "ISO 12800, 1/4000 s, f/8"]],
]
const captions = e.settings.map((s) => s.effects)
captions[2] = ["ISO bas : une image propre, mais il faut plus de lumière.", "ISO élevés : on photographie en faible lumière, avec plus de grain."]
e.settings.forEach((s, i) => {
  const scale = [
    [1.4, 2.8, 5.6, 11, 22].map((f) => `<div>${iris(f)}<b>f/${String(f).replace(".", ",")}</b></div>`).join(""),
    ["1/4000", "1/1000", "1/125", "1/30", "1 s", "10 s"].map((t, k) => `<div><i style="width:${[0.6, 1.2, 3, 6, 14, 27][k]}mm"></i><b>${t}</b></div>`).join(""),
    [100, 400, 1600, 6400, 12800].map((n, k) => `<div>${grain(k)}<b>${n}</b></div>`).join(""),
  ][i]
  page(
    `${head(s.name, s.text)}
     <div class="two shots">${pairs[i].map(([file, title], k) => figure(shot(file, 86, 68), title, captions[i][k])).join("")}</div>
     <p class="note">Les deux photos reçoivent la même quantité de lumière : seul l'équilibre des réglages change.</p>
     <div class="scale s${i}">${scale}</div>
     <div class="bottom">${points(fr.mistakes, s.mistakes)}</div>`,
  )
})
function grain(k) {
  let seed = 7
  const next = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const dots = Array.from({ length: 260 }, () => `<circle cx="${(next() * 24).toFixed(1)}" cy="${(next() * 24).toFixed(1)}" r="${(0.08 + k * 0.11 * next() + k * 0.03).toFixed(2)}" fill="${next() > 0.5 ? "#fff" : "#111"}"/>`).join("")
  return `<svg viewBox="0 0 24 24" style="width:24mm;height:24mm;border-radius:2mm"><rect width="24" height="24" fill="#8a8a8a"/>${dots}</svg>`
}

page(
  `<h1 class="small">${e.casesTitle}</h1>
   ${["iso-bas", "vitesse-rapide", "nuit"].map((f, i) => `<div class="case">${shot(f, 104, 72)}<div><h3>${e.cases[i].name}</h3><p>${esc(e.cases[i].text)}</p></div></div>`).join("")}`,
)

const b = fr.bodies
page(
  `${head(b.title, "La différence tient à un miroir. Suivez le trajet de la lumière dans chaque appareil.")}
   ${[["reflex", "reflex", "Reflex, pendant la visée"], ["reflex-photo", "reflexShot", "Reflex, au déclenchement"], ["hybride", "hybrid", "Hybride"]]
     .map(([f, key, title]) => `<div class="case">${shot(f, 98, 62)}<div><h3>${title}</h3><p>${esc(b.paths[key])}</p></div></div>`)
     .join("")}`,
  { chapter: "bodies" },
)
page(
  `<h1 class="small">${b.compareTitle}</h1>
   <table><thead><tr><th></th><th>${b.reflex}</th><th>${b.hybrid}</th></tr></thead><tbody>
   ${b.compare.map((r) => `<tr><th>${r.name}</th><td>${esc(r.reflex)}</td><td>${esc(r.hybrid)}</td></tr>`).join("")}</tbody></table>
   <p class="big">${esc(b.conclusion)}</p><div class="two shots bottom">${[[cameras[1].views[2], fr.cameras.insideMirror], [cameras[2].views[0], fr.cameras.insideSensor]].map(([v, t]) => `<figure>${real(v, 86, 64.5)}<figcaption><span>${esc(t)}</span>${credit(v)}</figcaption></figure>`).join("")}</div>`,
)

const k = fr.controls
page(
  `${head(k.title, k.lead)}
   <h2>${k.focus}</h2><div class="three shots">${["point-devant", "point-milieu", "point-fond"].map((f, i) => figure(shot(f, 56, 40), "", k.planes[i])).join("")}</div>
   <h2>${k.zoom}</h2><div class="three shots">${[["zoom-large", "20 mm", k.wide], ["point-milieu", "50 mm", k.normal], ["zoom-long", "135 mm", k.tele]].map(([f, n, t]) => figure(shot(f, 56, 40), n, t)).join("")}</div>`,
  { chapter: "controls" },
)
page(`<div class="groups">${k.groups.map((x) => `<div><h2>${x.name}</h2>${rows(x.items)}</div>`).join("")}</div>`)
page(
  `<h1 class="small">${k.buttonsTitle}</h1><div class="buttons">
   ${k.buttons.map((x) => `<div><h3>${x.name}</h3><ul>${x.items.map((y) => `<li>${esc(y)}</li>`).join("")}</ul></div>`).join("")}</div>
   <div class="bottom">${club("reflex-club.webp", 178, 92, { position: "centre" })}</div>`,
)

for (const { brand, views } of cameras) {
  page(
    `<h1 class="small">${brand}</h1><div class="cameras">${views
      .map(
        (v) => `<div class="camera"><div class="pins">${real(v, 92, 69)}${v.parts.map((x, i) => `<i style="left:${x.x}%;top:${x.y}%">${i + 1}</i>`).join("")}</div>
      <div><h3>${v.model}, ${fr.cameras[v.view].toLowerCase()}</h3><ol>${v.parts.map((x) => `<li>${esc(fr.cameras.parts[x.id].name)}</li>`).join("")}</ol></div>${credit(v)}</div>`,
      )
      .join("")}</div>`,
  )
}
page(
  `<h1 class="small">À quoi sert chaque pièce</h1>
   <dl class="glossary">${Object.values(fr.cameras.parts).map((x) => `<div><dt>${esc(x.name)}</dt><dd>${esc(x.text)}</dd></div>`).join("")}</dl>`,
)

const d = fr.editing
page(
  `${head(d.title, "L'édition améliore, corrige et transforme une image après la prise de vue. Six étapes, toujours dans le même ordre.")}
   <ol class="steps">${d.steps.map((s) => `<li><div><h3>${s.name}</h3><p>${esc(s.text)}</p></div></li>`).join("")}</ol>
   <p class="wide"><b>${d.softwareTitle}</b> : ${d.software.join(", ")}.</p>`,
  { chapter: "editing" },
)
page(
  `<h1 class="small">${esc(d.themesTitle)}</h1><p class="lead">La même photo, douze façons de la traiter.</p>
   <div class="three themes">${Object.values(d.themes).map((t, i) => figure(shot(`theme-${i}`, 56, 31), t.name, t.text)).join("")}</div>`,
)

const w = fr.software
page(
  `${head(w.title, w.lead)}
   <div class="two">${w.which.map((x) => `<div><h3>${x.name}</h3><p>${esc(x.text)}</p></div>`).join("")}</div>
   <h2>${esc(w.lrTitle)}</h2>
   <div class="case">${shot("serie", 80, 53)}<p>${esc(w.lrText)}</p></div>
   <div class="notes">${w.panels.map((x) => `<div><b>${esc(x.name)}</b><p>${esc(x.text)}</p></div>`).join("")}</div>`,
  { chapter: "software" },
)
page(
  `<h1 class="small">${esc(w.psTitle)}</h1>
   <div class="two shots">${figure(shot("calques-ecartes", 86, 52), "", "Les quatre calques, écartés.")}${figure(shot("calques-reunis", 86, 52), "", "Le résultat, vu de face.")}</div>
   <div class="notes">${w.layers.map((x) => `<div><b>${esc(x.name)}</b><p>${esc(x.text)}</p></div>`).join("")}</div>
   <h2>${w.psTools}</h2>
   <div class="notes">${w.tools.map((x) => `<div><b>${esc(x.name)}${x.key ? `<kbd>${x.key}</kbd>` : ""}</b><p>${esc(x.text)}</p></div>`).join("")}</div>
   <p class="note">${w.macNote}</p>`,
)
page(
  `<h1 class="small">${w.flowTitle}</h1>
   <ol class="steps">${w.flow.map((x) => `<li><div><h3>${x.name}</h3><p>${esc(x.text)}</p></div></li>`).join("")}</ol>
   <h2>${w.formatsTitle}</h2>${rows(w.formats)}`,
)

const p = fr.product
page(
  `${head(p.title, "En photo de produit, la lumière change l'apparence, l'émotion et même l'envie d'acheter.")}
   <h2>${p.lightTitle}</h2><div class="three shots">${["lumiere-dessus", "lumiere-laterale", "lumiere-fond"].map((f, i) => figure(shot(f, 56, 44), p.lights[i].name, p.lights[i].text)).join("")}</div>
   <h2>${p.diffuser}</h2><div class="two shots">${figure(shot("lumiere-laterale", 86, 58), "", p.diffuserOn)}${figure(shot("sans-diffuseur", 86, 58), "", p.diffuserOff)}</div>`,
  { chapter: "product" },
)
page(
  `<h2 class="first">${p.angleTitle}</h2><div class="three shots">${["angle-dessus", "angle-face", "lumiere-laterale"].map((f, i) => figure(shot(f, 56, 44), p.angles[i].name, p.angles[i].text)).join("")}</div>
   <h2>${p.sourceTitle}</h2><div class="two">${p.sources.map((s) => `<div><h3>${s.name}</h3><p>${esc(s.text)}</p></div>`).join("")}</div>
   <h2>${p.materialsTitle}</h2>${rows(p.materials)}<div class="bottom">${photo("studio", 178, 56, { position: "centre" })}</div>`,
)

const c = fr.cinema
page(
  `${head(c.title, "Des images fixes, montrées assez vite, deviennent un mouvement. Le zootrope en fait la preuve : un tambour, des fentes, une suite de dessins.")}
   ${shot("zootrope", 178, 70)}
   <div class="three rates">${[["4", c.slow], ["12", c.fluid], ["24", c.film.replace(/^24 images par seconde, l/, "L")]].map(([n, t]) => `<div><b>${n} <small>images/s</small></b><p>${esc(t)}</p></div>`).join("")}</div>
   <ol class="time short">${c.timeline.map((x) => `<li><b>${x.date}</b><p>${esc(x.text)}</p></li>`).join("")}</ol>`,
  { dark: true, chapter: "cinema" },
)
page(
  `<h1 class="small">${c.shotTitle}</h1><p class="lead">Du décor au détail : plus la caméra est proche, plus on entre dans l'émotion.</p>
   <div class="two plans">${c.shots.map((x, i) => figure(shot(`plan-${i}`, 86, 43), x.name, x.text)).join("")}</div>`,
)
page(
  `<h1 class="small">${c.angleTitle} et mouvement</h1>
   <div class="four plans">${c.angles.map((x, i) => figure(shot(`angle-${i}`, 42, 32), x.name, x.text)).join("")}</div>
   <h2>${c.moveTitle}</h2>${rows(c.moves)}
   <h2>${c.lightTitle}</h2>
   <div class="three plans">${["Principale seule", "Principale et débouchage", "Les trois ensemble"].map((n, i) => figure(shot(`lumiere-${i + 1}`, 56, 31), n, c.lights[i].text)).join("")}</div>`,
)
page(
  `<h1 class="small">${c.filmingTitle}</h1>${rows(c.filming)}
   <h1 class="small second">${c.workTitle}</h1>
   <ol class="steps">${c.work.map((x) => `<li><div><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></div></li>`).join("")}</ol>`,
)
page(
  `<div class="end"><div><h1>À vous de photographier</h1><p class="big">${esc(c.end)}</p></div>
   <div class="card"><div class="qr">${fs.readFileSync(path.join(here, "qr.svg"), "utf8")}</div>
   <div><h3>Photography Club FSM</h3><p>Scannez pour enregistrer le contact du club.</p><p>photographyfsm.pro@gmail.com<br>instagram.com/photographyfsm.pro</p><p>Faculté des Sciences de Meknès</p></div></div></div>`,
  { dark: true, plain: true },
)

const contents = `<div class="contents"><h1>Sommaire</h1><ol>${Object.entries(starts)
  .map(([id, n]) => `<li><a href="#p${n}"><span>${fr[id].title}</span><b>${n}</b></a></li>`)
  .join("")}</ol><p>${"Le même cours existe en version interactive sur le site du club, avec les réglages à manipuler en 3D."}</p></div>`

const css = `
@import url("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Inter:wght@400..700&display=block");
@page { size: 210mm 297mm; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
html { -webkit-print-color-adjust: exact }
body { font: 400 11pt/1.5 Inter, sans-serif; color: #111; background: #fff }
.page { position: relative; width: 210mm; height: 297mm; padding: 18mm 16mm 20mm; overflow: hidden; break-after: page; display: flex; flex-direction: column; background: #fff }
.page:last-child { break-after: auto }
.dark { background: #000; color: #fff }
footer { position: absolute; left: 16mm; right: 16mm; bottom: 9mm; display: flex; justify-content: space-between; font-size: 9pt; color: #555 }
.dark footer { color: #bbb }
h1, h2, h3, .scale b, .time b, .rates b, .contents li b { font-family: Archivo, sans-serif; font-stretch: 125%; font-weight: 800; letter-spacing: -.02em; line-height: 1.08; text-wrap: balance }
h1 { font-size: 38pt; margin-bottom: 6mm }
h1.small { font-size: 28pt }
h2 { font-size: 18pt; margin: 9mm 0 4mm }
h2.first { margin-top: 0 }
h3 { font-size: 13pt; margin-bottom: 2mm }
h4 { font-size: 11pt; margin-bottom: 1.5mm }
.lead { font-size: 14pt; line-height: 1.45; max-width: 165mm; margin-bottom: 8mm }
.big { font-size: 15pt; line-height: 1.4; font-weight: 500; max-width: 165mm }
.wide { max-width: 165mm }
img { display: block; object-fit: cover; border-radius: 3mm }
ul { padding-left: 5mm } li { margin-bottom: 1mm }
.bottom { margin-top: auto }
.two, .three, .four { display: grid; gap: 6mm }
.two { grid-template-columns: 1fr 1fr } .three { grid-template-columns: repeat(3, 1fr); gap: 5mm } .four { grid-template-columns: repeat(4, 1fr); gap: 3.33mm }
.shots { margin-top: 2mm }
figcaption { margin-top: 2.5mm; font-size: 10.5pt; line-height: 1.42 } figcaption b { display: block; margin-bottom: .5mm; font-size: 11pt }
.genres { row-gap: 8mm } .themes { row-gap: 4mm } .themes figcaption { margin-top: 2mm; font-size: 9.5pt; line-height: 1.35 }
.rows { border-top: .3mm solid #ccc } .rows > div { display: grid; grid-template-columns: 46mm 1fr; gap: 6mm; padding: 3.2mm 0; border-bottom: .3mm solid #ccc } dt { font-weight: 700 }
.cover-photo { position: absolute; inset: 0 } .cover-photo img { border-radius: 0; filter: grayscale(1) contrast(1.1) brightness(.72) }
.cover-photo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, #000 8%, #000c 34%, transparent 66%) }
.cover { position: relative; flex: 1; display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start } .cover img { border-radius: 0 }
.cover h1 { font-size: 61pt; line-height: .98; margin-bottom: 8mm } .cover p { font-size: 13pt }
.contents { display: flex; flex-direction: column; flex: 1 } .contents h1 { font-size: 46pt; margin-bottom: 14mm } .contents ol { list-style: none; border-top: .3mm solid #555 } .contents li { margin: 0; border-bottom: .3mm solid #555 }
.contents a { display: flex; justify-content: space-between; align-items: baseline; padding: 5mm 0; color: #fff; text-decoration: none; font-size: 16pt; font-weight: 500 } .contents li b { font-size: 18pt } .contents > p { margin-top: auto; max-width: 120mm; font-size: 12pt; color: #ccc }
.time { list-style: none; flex: 1; display: flex; flex-direction: column; justify-content: space-between; margin-top: 4mm } .time li { display: grid; grid-template-columns: 56mm 1fr; gap: 6mm; padding-top: 4mm; border-top: .3mm solid #555; margin: 0 } .time b { font-size: 18pt } .time p { font-size: 12pt }
.time.short { margin-top: 9mm } .time.short li { padding-top: 2.6mm } .time.short b { font-size: 13pt } .time.short p { font-size: 10.5pt; line-height: 1.4 }
.versus { margin-bottom: 9mm } .versus h3 { font-size: 16pt; margin-top: 4mm } .versus p { font-size: 12pt }
.tools { display: grid; grid-template-columns: 1fr 1fr; gap: 3.4mm 8mm } .tools > div { display: grid; grid-template-columns: 30mm 1fr; gap: 5mm; align-items: center } .tools b { display: block; line-height: 1.3; margin-bottom: 1mm } .tools p { font-size: 10.5pt; line-height: 1.42 }
.icon { width: 30mm; height: 30mm; border-radius: 3mm; background: #000; display: grid; place-items: center } .icon svg { width: 15mm }
.triangle { width: 178mm; margin: auto 0 } .tri-text { font: 400 4.4px Inter } .tri-text .big { font: 800 8.5px Archivo; font-stretch: 125% } .tri-name { font: 700 5.6px Inter } .tri-name .sub { font: 400 4.4px Inter }
.note { margin-top: 4mm; font-size: 10pt; color: #555 } .dark .note { color: #bbb }
.scale { display: flex; justify-content: space-between; align-items: flex-end; margin: auto 0; padding: 7mm 0; border-block: .3mm solid #ccc; text-align: center } .scale b { display: block; margin-top: 2.5mm; font-size: 11pt } .scale svg { display: block } .scale i { display: block; height: 9mm; margin: auto; background: #111; border-radius: .6mm }
.case { display: grid; grid-template-columns: auto 1fr; gap: 8mm; align-items: center; margin-bottom: 6mm } .case .mid { font-size: 13pt } .bottom .case:last-child { margin-bottom: 0 } .case h3 { font-size: 16pt }
table { width: 100%; border-collapse: collapse; margin-bottom: 9mm } th, td { text-align: left; vertical-align: top; padding: 3.6mm 4mm 3.6mm 0; border-bottom: .3mm solid #ccc } thead th { font: 800 15pt Archivo; font-stretch: 125%; border-bottom: .6mm solid #111 } tbody th { width: 38mm }
.groups { flex: 1; display: flex; flex-direction: column; justify-content: space-between } .groups h2 { margin-top: 0 }
.buttons { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7mm } .buttons ul { list-style: none; padding: 0 } .buttons li { font-size: 10.5pt; line-height: 1.4; margin-bottom: 1.7mm }
.steps { list-style: none; counter-reset: s; flex: 1; display: flex; flex-direction: column; justify-content: space-between; margin-bottom: 9mm } .steps li { counter-increment: s; display: grid; grid-template-columns: 22mm 1fr; border-top: .3mm solid #ccc; padding-top: 5mm } .steps li::before { content: counter(s); font: 800 34pt/1 Archivo; font-stretch: 125% } .steps p { font-size: 12pt }
.rates { margin-top: 6mm } .rates b { font-size: 28pt } .rates small { font: 500 10.5pt Inter; letter-spacing: 0 }
.end { flex: 1; display: flex; flex-direction: column; justify-content: space-between } .end h1 { font-size: 46pt }
.card { display: grid; grid-template-columns: 52mm 1fr; gap: 9mm; align-items: center; padding-top: 10mm; border-top: .3mm solid #555 } .qr svg { display: block; width: 52mm; border-radius: 2mm } .card p { margin-top: 2.5mm } .card h3 { font-size: 18pt }
.credit { display: block; margin-top: 1mm; font-size: 8pt; color: #555 }
.cameras { flex: 1; display: flex; flex-direction: column; justify-content: space-between } .camera { display: grid; grid-template-columns: 92mm 1fr; gap: 0 8mm } .camera .credit { grid-column: 1 / -1 } .camera ol { padding-left: 6mm; font-size: 10pt; line-height: 1.32 } .camera li { margin-bottom: .6mm; padding-left: 1mm } .camera li::marker { font-weight: 700 }
.pins { position: relative } .pins img { border: .3mm solid #ccc } .pins i { position: absolute; transform: translate(-50%, -50%); width: 5mm; height: 5mm; border: .4mm solid #000; border-radius: 50%; background: #fff; font: 700 7.5pt/4.2mm Inter; text-align: center }
.glossary { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 1.2mm 9mm; align-content: space-between } .glossary dt { font-size: 9.5pt; line-height: 1.3 } .glossary dd { font-size: 8.6pt; line-height: 1.3; color: #333 }
.notes { display: grid; grid-template-columns: 1fr 1fr; gap: 0 8mm; margin-top: 4mm } .notes > div { padding: 2.2mm 0; border-top: .3mm solid #ccc } .notes b { display: flex; justify-content: space-between } .notes p { font-size: 10pt; line-height: 1.4 } kbd { font: 600 8.5pt Inter; border: .25mm solid #888; border-radius: 1mm; padding: .2mm 1.6mm }
.plans { row-gap: 6mm } h1.second { margin-top: 12mm }
`

const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${fr.title}</title><style>${css}</style></head><body>${pages
  .map((x, i) => x.replace("<section ", `<section id="p${i + 1}" `))
  .join("")
  .replace("@SOMMAIRE@", contents)}</body></html>`

await Promise.all(pending)
const source = path.join(work, "cours.html")
fs.writeFileSync(source, html)

const browser = await chromium.launch()
const tab = await browser.newPage()
await tab.goto(`file://${source}`, { waitUntil: "networkidle" })
await tab.evaluate(() => document.fonts.ready)
const overflow = await tab.evaluate(() =>
  [...document.querySelectorAll(".page")].flatMap((p, i) => {
    const bottom = p.getBoundingClientRect().bottom - 58
    const low = [...p.children].filter((x) => x.tagName !== "FOOTER" && !x.matches("[class^=cover]")).some((x) => x.getBoundingClientRect().bottom > bottom + 12)
    return low || p.scrollWidth > p.clientWidth ? [i + 1] : []
  }),
)
if (overflow.length) console.warn("Pages trop pleines :", overflow.join(", "))
const pdf = path.join(root, "public/Partie1.pdf")
await tab.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true })
await browser.close()

// Les pages du livre 3D.
const book = path.join(root, "public/images/cours/livre")
fs.rmSync(book, { recursive: true, force: true })
fs.mkdirSync(book, { recursive: true })
execFileSync("pdftoppm", ["-r", "110", "-png", pdf, path.join(work, "page")])
for (let i = 1; i <= pages.length; i++) {
  const png = path.join(work, `page-${String(i).padStart(2, "0")}.png`)
  await sharp(png).resize(840).webp({ quality: 78 }).toFile(path.join(book, `${i}.webp`))
  fs.rmSync(png)
}
console.log(`${pages.length} pages, ${(fs.statSync(pdf).size / 1e6).toFixed(1)} Mo`)
