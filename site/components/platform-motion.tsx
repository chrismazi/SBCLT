"use client"

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react"
import { Pause, Play } from "lucide-react"

export function Reveal({children, className = "", delay = 0}: {children: ReactNode; className?: string; delay?: number}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return
    element.classList.add("reveal-ready")
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {element.classList.add("revealed"); observer.disconnect()}
    }, {threshold: 0.08})
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`} style={{"--reveal-delay": `${delay}ms`} as CSSProperties}>{children}</div>
}

export function RollingLabel({children}: {children: string}) {
  return <span className="rolling-label"><span>{children}</span><span aria-hidden="true">{children}</span></span>
}

export function ParticleLandscape() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext("2d")
    if (!element || !context) return
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    let width = 0, height = 0, frame = 0, time = 0, last = 0, visible = true
    const draw = () => {
      context.clearRect(0, 0, width, height)
      const columns = width < 650 ? 85 : 145
      const rows = 48
      for (let z = rows; z >= 0; z--) {
        const depth = z / rows
        for (let x = 0; x < columns; x++) {
          const u = x / (columns - 1)
          const wave = Math.sin(u * 11 + depth * 5 + time * .35) * .48 + Math.cos(u * 18 - depth * 7 + time * .22) * .24 + Math.sin(depth * 11 + time * .3) * .14
          const px = (u - .5) * width * (1 + depth * .45) + width / 2
          const py = height * (.2 + depth * .74) + wave * height * (.13 + depth * .14)
          const alpha = (.18 + depth * .6) * (.65 + .35 * Math.sin(u * 9 + depth * 8 + time * .2) ** 2)
          context.fillStyle = `rgba(174, 205, 127, ${alpha})`
          context.beginPath()
          context.arc(px, py, .45 + depth * .75, 0, Math.PI * 2)
          context.fill()
        }
      }
    }
    const stop = () => {cancelAnimationFrame(frame); frame = 0}
    const tick = (now: number) => {
      if (now - last > 32) {time += .033; draw(); last = now}
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      stop()
      if (!paused && !media.matches && visible && !document.hidden) frame = requestAnimationFrame(tick)
      else draw()
    }
    const resize = new ResizeObserver(() => {
      width = element.clientWidth; height = element.clientHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      element.width = width * ratio; element.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0); draw()
    })
    resize.observe(element)
    const intersection = new IntersectionObserver(entries => {visible = entries[0].isIntersecting; sync()})
    intersection.observe(element)
    media.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    sync()
    return () => {stop(); resize.disconnect(); intersection.disconnect(); media.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync)}
  }, [paused])
  return <><div className="particle-landscape" aria-hidden="true"><canvas ref={canvas} /><div className="landscape-fade" /></div><button className="motion-toggle" type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play landscape animation" : "Pause landscape animation"} aria-pressed={paused}>{paused ? <Play size={13} /> : <Pause size={13} />}<span>{paused ? "Play motion" : "Pause motion"}</span></button></>
}
