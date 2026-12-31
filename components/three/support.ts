import * as THREE from "three"

export function photoUrl(src: string, width: 384 | 640 | 828 | 1200 = 640) {
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=70`
}

const cache = new Map<string, Promise<THREE.Texture>>()

/** Charge une photo une seule fois, réduite par l'optimiseur d'images de Next. */
export function loadPhoto(url: string) {
  let pending = cache.get(url)
  if (!pending) {
    pending = new THREE.TextureLoader().loadAsync(url).then((texture) => {
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = 4
      return texture
    })
    pending.catch(() => cache.delete(url))
    cache.set(url, pending)
  }
  return pending
}
