"use client"

import { useEffect, useRef, useState } from "react"

const latin = "ABCDEFGHKLMNPRSTUVXYZ/+-*#"
const arabic = "ابتجدرسصعفقكلمنهوي"

/** Recompose le texte lettre à lettre quand il change de langue. */
export default function Scramble({ text }: { text: string }) {
  const previous = useRef(text)
  const [shown, setShown] = useState(text)

  useEffect(() => {
    if (previous.current === text) return
    previous.current = text
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text)
      return
    }
    const letters = Array.from(text)
    const glyphs = /[\u0600-\u06ff]/.test(text) ? arabic : latin
    const start = performance.now()
    let frame = 0
    const step = (now: number) => {
      const settled = ((now - start) / 900) * letters.length
      if (settled >= letters.length) {
        setShown(text)
        return
      }
      setShown(
        letters
          .map((c, i) => (i < settled || c === " " ? c : glyphs[Math.floor(Math.random() * glyphs.length)]))
          .join(""),
      )
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(frame)
      setShown(text)
    }
  }, [text])

  if (shown === text) return <>{text}</>
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </>
  )
}
