'use client'
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only on desktop
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot  = dotRef.current!
    const ring = ringRef.current!
    let mx = -100, my = -100
    let rx = -100, ry = -100
    let rafId = 0

    // Hide native cursor site-wide
    document.documentElement.style.cursor = 'none'

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`
      dot.style.opacity = '1'
    }

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const tick = () => {
      rx = lerp(rx, mx, 0.10)
      ry = lerp(ry, my, 0.10)
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`
      ring.style.opacity = '1'
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    // Hover enlarge on interactive elements
    const grow = () => {
      ring.style.width  = '52px'
      ring.style.height = '52px'
      ring.style.borderColor = 'rgba(99,179,237,0.8)'
      dot.style.backgroundColor = 'rgb(99,179,237)'
    }
    const shrink = () => {
      ring.style.width  = '36px'
      ring.style.height = '36px'
      ring.style.borderColor = 'rgba(59,130,246,0.5)'
      dot.style.backgroundColor = 'rgb(59,130,246)'
    }

    const addHover = () => {
      document.querySelectorAll('a,button,[role="button"],input,textarea,select').forEach(el => {
        el.addEventListener('mouseenter', grow)
        el.addEventListener('mouseleave', shrink)
      })
    }
    addHover()

    // Re-attach after any route change
    const obs = new MutationObserver(addHover)
    obs.observe(document.body, { childList: true, subtree: true })

    window.addEventListener('mousemove', onMove)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
      obs.disconnect()
      document.documentElement.style.cursor = ''
    }
  }, [])

  return (
    <>
      {/* Dot — follows exactly */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2.5 w-2.5 rounded-full bg-blue-500 opacity-0 transition-[width,height,background-color] duration-150"
        style={{ willChange: 'transform' }}
      />
      {/* Ring — follows with lag */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-9 w-9 rounded-full border-2 border-blue-500/50 opacity-0 transition-[width,height,border-color] duration-200"
        style={{ willChange: 'transform' }}
      />
    </>
  )
}
