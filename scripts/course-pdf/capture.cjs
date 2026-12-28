/**
 * Photographie les scènes 3D du cours pour les illustrations du PDF.
 * Usage : node scripts/course-pdf/capture.cjs [adresse du site] [chapitres séparés par des virgules]
 * Il faut Playwright et un site qui tourne (npm run dev).
 */
const fs = require("fs")
const path = require("path")
const { chromium } = require("playwright")

const site = process.argv[2] || "http://localhost:3000"
const only = process.argv[3]?.split(",")
const out = path.join(__dirname, "captures")

/** Un réglage : [n° du curseur, valeur], « bouton:n » ou « trepied ». */
const shots = {
  origins: [
    ["obscura-petit", [0, 10]],
    ["obscura-grand", [0, 100]],
  ],
  // Curseurs : 0 ouverture, 1 vitesse, 2 ISO. Les paires gardent la même exposition.
  exposure: [
    ["ouverture-grande", [0, 0], [1, 2]],
    ["ouverture-petite", "trepied", [0, 7], [1, 6], [2, 3]],
    ["vitesse-rapide", "bouton:1"],
    ["vitesse-lente", "bouton:1", "trepied", [0, 8], [1, 7], [2, 0]],
    ["iso-bas", "bouton:0"],
    ["iso-haut", "bouton:0", [0, 5], [1, 0], [2, 7]],
    ["nuit", "bouton:2"],
  ],
  bodies: [
    ["reflex", "bouton:0"],
    ["reflex-photo", "bouton:0", "declencher"],
    ["hybride", "bouton:1"],
  ],
  // Curseurs : 0 mise au point, 1 zoom.
  controls: [
    ["point-devant", [0, 0]],
    ["point-milieu", [0, 1]],
    ["point-fond", [0, 2]],
    ["zoom-large", [0, 1], [1, 20]],
    ["zoom-long", [0, 1], [1, 135]],
  ],
  editing: Array.from({ length: 12 }, (_, i) => [`theme-${i}`, `bouton:${i + 3}`]),
  // Boutons : 0-2 lumière, 3-5 angle, 6-7 source.
  product: [
    ["lumiere-dessus", "bouton:0"],
    ["lumiere-laterale", "bouton:1"],
    ["lumiere-fond", "bouton:2"],
    ["angle-dessus", "bouton:1", "bouton:3"],
    ["angle-face", "bouton:4"],
    ["sans-diffuseur", "bouton:5", "trepied"],
  ],
  cinema: [["zootrope", [0, 1]]],
}

;(async () => {
  fs.mkdirSync(out, { recursive: true })
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] })
  for (const [chapter, list] of Object.entries(shots)) {
    if (only && !only.includes(chapter)) continue
    const page = await browser.newPage({ viewport: { width: chapter === "bodies" ? 700 : 1280, height: 900 }, deviceScaleFactor: chapter === "bodies" ? 2 : 1.4 })
    await page.addInitScript(() => {
      localStorage.setItem("language", "fr")
      localStorage.setItem("theme", "light")
    })
    await page.goto(`${site}/cours/bases#${chapter}`, { timeout: 90000 })
    await page.locator(`nav a[href="#${chapter}"][aria-current="step"]`).waitFor()
    const lab = page.locator("article .rounded-3xl.bg-black").first()
    const scene = lab.locator(":scope > .relative").first()
    await page.waitForTimeout(2500)
    await scene.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: "instant" }))
    await page.addStyleTag({ content: "body > button, .fixed, header, nav { visibility: hidden !important } article .relative span { zoom: 1.35 }" })
    await page.waitForTimeout(6000)
    for (const [name, ...steps] of list) {
      for (const step of steps) {
        if (Array.isArray(step)) await lab.locator(".course-range").nth(step[0]).fill(String(step[1]))
        else if (step === "trepied") {
          if ((await lab.locator('[role="switch"]').getAttribute("aria-checked")) === String(chapter === "product")) await lab.locator('[role="switch"]').click()
        } else if (step === "declencher") await lab.getByRole("button", { name: "Déclencher" }).click()
        else await lab.locator("button[aria-pressed]").nth(Number(step.split(":")[1])).click()
      }
      const file = path.join(out, `${name}.jpg`)
      if (chapter === "editing") {
        await page.waitForTimeout(900)
        const data = await scene.locator("canvas").evaluate((c) => c.toDataURL("image/jpeg", 0.88))
        fs.writeFileSync(file, Buffer.from(data.split(",")[1], "base64"))
      } else {
        await page.waitForTimeout({ exposure: 45000, controls: 60000, bodies: step(steps) }[chapter] ?? 9000)
        await scene.screenshot({ path: file, type: "jpeg", quality: 88 })
      }
      console.log(name)
    }
    await page.close()
  }
  await browser.close()

  function step(steps) {
    return steps.includes("declencher") ? 2600 : 7000
  }
})()
