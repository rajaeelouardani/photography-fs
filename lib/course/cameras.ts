import type fr from "./fr"

export type PartId = keyof typeof fr.cameras.parts
export type ViewId = "front" | "back" | "top" | "mirror"

export type CameraView = {
  view: ViewId
  photo: string
  model: string
  credit: { author: string; license: string; licenseUrl: string; source: string }
  /** Position de chaque pièce, en pourcentage de la photo. */
  parts: { id: PartId; x: number; y: number }[]
}

/** Photos réelles, sous licence libre : l'auteur et la licence doivent rester affichés. */
export const cameras: { brand: string; views: CameraView[] }[] = [
  {
    brand: "Canon",
    views: [
      {
        view: "front",
        photo: "/images/cours/appareils/canon-avant.jpg",
        model: "Canon EOS 5D Mark IV",
        credit: { author: "CEphoto, Uwe Aranas", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Canon_EOS-5D-Mark-IV-01.jpg" },
        parts: [
          { id: "shutter", x: 14, y: 32 },
          { id: "grip", x: 12, y: 60 },
          { id: "cap", x: 47, y: 62 },
          { id: "modeDial", x: 79, y: 23 },
          { id: "release", x: 71.5, y: 62 },
          { id: "connectors", x: 88, y: 50 },
        ],
      },
      {
        view: "back",
        photo: "/images/cours/appareils/canon-dos.jpg",
        model: "Canon EOS 5D Mark IV",
        credit: { author: "C.Stadler/Bwag", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Canon_EOS_5D_Mark_IV,_R%C3%BCckseite.JPG" },
        parts: [
          { id: "viewfinder", x: 42.5, y: 27 },
          { id: "screen", x: 40, y: 63 },
          { id: "menu", x: 15.5, y: 33 },
          { id: "playback", x: 14, y: 71 },
          { id: "delete", x: 14, y: 80.5 },
          { id: "liveView", x: 64, y: 33.5 },
          { id: "joystick", x: 68, y: 46 },
          { id: "quick", x: 66, y: 58 },
          { id: "rearDial", x: 72.5, y: 73 },
          { id: "afon", x: 77.5, y: 30.5 },
          { id: "modeDial", x: 20, y: 22 },
        ],
      },
      {
        view: "top",
        photo: "/images/cours/appareils/canon-dessus.jpg",
        model: "Canon EOS 5D Mark IV",
        credit: { author: "C.Stadler/Bwag", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Canon_EOS_5D_Mark_IV_mit_Objektiv_16-35mm_F4L_IS_USM.JPG" },
        parts: [
          { id: "modeDial", x: 15.5, y: 75.5 },
          { id: "power", x: 17.5, y: 88.5 },
          { id: "hotShoe", x: 40.5, y: 76 },
          { id: "zoomRing", x: 42, y: 26 },
          { id: "focalPlane", x: 56.5, y: 80 },
          { id: "topScreen", x: 77, y: 75 },
          { id: "iso", x: 79.5, y: 61 },
          { id: "frontDial", x: 84.5, y: 51.5 },
          { id: "shutter", x: 82.5, y: 40 },
        ],
      },
    ],
  },
  {
    brand: "Nikon",
    views: [
      {
        view: "front",
        photo: "/images/cours/appareils/nikon-avant.jpg",
        model: "Nikon D850",
        credit: { author: "Gdonpadlan", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Nikon_D850_sensor.jpg" },
        parts: [
          { id: "shutter", x: 22.5, y: 24 },
          { id: "frontDial", x: 22, y: 33.5 },
          { id: "grip", x: 19, y: 60 },
          { id: "preview", x: 34.5, y: 48 },
          { id: "mount", x: 41, y: 57 },
          { id: "sensor", x: 54, y: 52 },
          { id: "driveDial", x: 73, y: 19 },
          { id: "connectors", x: 77, y: 38 },
          { id: "release", x: 73, y: 52 },
        ],
      },
      {
        view: "back",
        photo: "/images/cours/appareils/nikon-dos.jpg",
        model: "Nikon D850",
        credit: { author: "Sardaka", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Nikon_D850_002.jpg" },
        parts: [
          { id: "viewfinder", x: 40, y: 27 },
          { id: "diopter", x: 54.7, y: 18 },
          { id: "driveDial", x: 19, y: 21 },
          { id: "playback", x: 17, y: 32.5 },
          { id: "delete", x: 23, y: 31.5 },
          { id: "menu", x: 16.5, y: 43 },
          { id: "screen", x: 42, y: 68 },
          { id: "joystick", x: 63.5, y: 38 },
          { id: "afon", x: 67, y: 30 },
          { id: "rearDial", x: 78, y: 31 },
          { id: "pad", x: 71.5, y: 57.5 },
          { id: "quick", x: 68, y: 73.5 },
          { id: "liveView", x: 71, y: 81.5 },
        ],
      },
      {
        view: "mirror",
        photo: "/images/cours/appareils/nikon-miroir.jpg",
        model: "Nikon D750",
        credit: { author: "Jakub T. Jankiewicz", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Nikon_d750_cap_off.jpg" },
        parts: [
          { id: "mirror", x: 57, y: 50 },
          { id: "mount", x: 42.5, y: 57 },
          { id: "release", x: 78.5, y: 52 },
          { id: "shutter", x: 23.5, y: 21.5 },
          { id: "grip", x: 17, y: 55 },
          { id: "battery", x: 20, y: 86 },
          { id: "tripod", x: 55.8, y: 89 },
        ],
      },
    ],
  },
  {
    brand: "Sony",
    views: [
      {
        view: "front",
        photo: "/images/cours/appareils/sony-avant.jpg",
        model: "Sony α7R IV",
        credit: { author: "Franz van Duns", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Sony_Alpha_7R_IV_front_view_with_exposed_sensor.jpg" },
        parts: [
          { id: "shutter", x: 24, y: 25 },
          { id: "frontDial", x: 20.5, y: 33 },
          { id: "grip", x: 22, y: 62 },
          { id: "modeDial", x: 37.5, y: 21 },
          { id: "mount", x: 41.5, y: 45 },
          { id: "sensor", x: 57, y: 53 },
          { id: "contacts", x: 57, y: 69 },
          { id: "release", x: 41.5, y: 70.5 },
        ],
      },
      {
        view: "back",
        photo: "/images/cours/appareils/sony-dos.jpg",
        model: "Sony α7R IV",
        credit: { author: "Franz van Duns", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Sony_Alpha_7R_IV_rear_view_from_elevated_position,_display_extended.jpg" },
        parts: [
          { id: "hotShoe", x: 46, y: 8 },
          { id: "evf", x: 43, y: 29 },
          { id: "menu", x: 29.5, y: 31.3 },
          { id: "screen", x: 38, y: 72 },
          { id: "modeDial", x: 63.5, y: 18 },
          { id: "exposureComp", x: 80, y: 27 },
          { id: "record", x: 57, y: 36.5 },
          { id: "afon", x: 64.7, y: 37.5 },
          { id: "joystick", x: 65, y: 46.5 },
          { id: "quick", x: 64.3, y: 53.5 },
          { id: "rearDial", x: 66.5, y: 62.5 },
          { id: "playback", x: 62.8, y: 70 },
          { id: "delete", x: 69.2, y: 71 },
        ],
      },
      {
        view: "top",
        photo: "/images/cours/appareils/sony-dessus.jpg",
        model: "Sony α7 III",
        credit: { author: "HellcatSRT", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Sony_ILCE-7M3_with_SEL24105G_20240319.jpg" },
        parts: [
          { id: "focalPlane", x: 27, y: 53 },
          { id: "hotShoe", x: 45, y: 60 },
          { id: "modeDial", x: 66, y: 56 },
          { id: "custom", x: 84, y: 47.5 },
          { id: "exposureComp", x: 87, y: 64 },
          { id: "shutter", x: 78.5, y: 34 },
        ],
      },
    ],
  },
]
