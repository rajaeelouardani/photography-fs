"use client"

import { useEffect, useRef, useState } from "react"
import { photoUrl } from "@/components/three/support"
import { neutral, retouch, type Adjustments, type Theme } from "@/lib/course/retouch"

/** Une photo passée dans la retouche, aux dimensions demandées. */
export default function RetouchCanvas({
  src,
  theme,
  adjust = neutral,
  width = 960,
  height = 640,
  label,
  className,
}: {
  src: string
  theme: Theme
  adjust?: Adjustments
  width?: number
  height?: number
  label: string
  className?: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [source, setSource] = useState<ImageData | null>(null)

  useEffect(() => {
    let alive = true
    const image = new Image()
    image.onload = () => {
      if (!alive) return
      const buffer = document.createElement("canvas")
      buffer.width = width
      buffer.height = height
      const c = buffer.getContext("2d", { willReadFrequently: true })!
      const scale = Math.max(width / image.width, height / image.height)
      const [w, h] = [image.width * scale, image.height * scale]
      c.drawImage(image, (width - w) / 2, (height - h) / 2, w, h)
      setSource(c.getImageData(0, 0, width, height))
    }
    image.src = photoUrl(src, 1200)
    return () => {
      alive = false
    }
  }, [src, width, height])

  useEffect(() => {
    if (!source) return
    const frame = requestAnimationFrame(() => canvas.current?.getContext("2d")?.putImageData(retouch(source, theme, adjust), 0, 0))
    return () => cancelAnimationFrame(frame)
  }, [source, theme, adjust])

  return <canvas ref={canvas} width={width} height={height} role="img" aria-label={label} data-ready={!!source} className={className} />
}
