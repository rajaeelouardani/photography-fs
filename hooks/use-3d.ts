"use client"

import { useEffect, useState, type RefObject } from "react"

/** null tant que l'on ne sait pas, puis true si la 3D convient à cet appareil. */
export function use3D({ motion = false }: { motion?: boolean } = {}) {
  const [ok, setOk] = useState<boolean | null>(null)
  useEffect(() => {
    if (motion && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOk(false)
      return
    }
    try {
      const gl = document.createElement("canvas").getContext("webgl2")
      setOk(!!gl)
      gl?.getExtension("WEBGL_lose_context")?.loseContext()
    } catch {
      setOk(false)
    }
  }, [motion])
  return ok
}

/** Vrai quand l'élément est à l'écran : la 3D ne tourne pas hors champ. */
export function useOnScreen(ref: RefObject<HTMLElement | null>) {
  const [shown, setShown] = useState(true)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setShown(entry.isIntersecting))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return shown
}
