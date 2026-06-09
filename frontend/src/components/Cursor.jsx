import React, { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const isMobile = window.matchMedia('(pointer:coarse)').matches
    if (isMobile) return

    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
      }
    }

    let raf
    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12
      ring.current.y += (pos.current.y - ring.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x - 20}px, ${ring.current.y - 20}px)`
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    const over = () => {
      if (ringRef.current) ringRef.current.style.transform += ' scale(1.8)'
    }

    document.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', over)
    })

    return () => {
      document.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} style={{
        position: 'fixed', top: 0, left: 0,
        width: '8px', height: '8px',
        background: '#e84b2a', borderRadius: '50%',
        pointerEvents: 'none', zIndex: 9998,
        mixBlendMode: 'multiply', willChange: 'transform'
      }} />
      <div ref={ringRef} style={{
        position: 'fixed', top: 0, left: 0,
        width: '40px', height: '40px',
        border: '1.5px solid rgba(232,75,42,0.4)',
        borderRadius: '50%',
        pointerEvents: 'none', zIndex: 9997,
        willChange: 'transform',
        transition: 'transform 0.15s ease'
      }} />
    </>
  )
}
