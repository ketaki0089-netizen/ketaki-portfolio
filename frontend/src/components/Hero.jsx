import React, { useEffect, useRef, useState } from 'react'

const roles = ['Senior Full Stack Developer', 'React.js Specialist', 'UI/UX Architect', 'Node.js Engineer']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const canvasRef = useRef(null)

  // Typewriter
  useEffect(() => {
    const current = roles[roleIndex]
    let i = displayed.length
    let timeout

    if (!deleting) {
      if (i < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, i + 1)), 60)
      } else {
        timeout = setTimeout(() => setDeleting(true), 2200)
      }
    } else {
      if (i > 0) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, i - 1)), 35)
      } else {
        setDeleting(false)
        setRoleIndex(p => (p + 1) % roles.length)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  // Animated dots canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    let w, h
    const dots = []

    const resize = () => {
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 60; i++) {
      dots.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.5 + 0.1
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      dots.forEach(d => {
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0) d.x = w
        if (d.x > w) d.x = 0
        if (d.y < 0) d.y = h
        if (d.y > h) d.y = 0
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(232,75,42,${d.opacity})`
        ctx.fill()
      })

      // Draw connections
      dots.forEach((a, i) => {
        dots.slice(i + 1).forEach(b => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(232,75,42,${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const S = {
    section: {
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '80px'
    },
    left: {
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '80px 60px 80px 80px',
      position: 'relative', zIndex: 2
    },
    tag: {
      display: 'inline-flex', alignItems: 'center', gap: '8px',
      background: '#0a0a0f', color: '#f6f4ef',
      fontSize: '11px', fontWeight: 600,
      letterSpacing: '2.5px', textTransform: 'uppercase',
      padding: '8px 16px', borderRadius: '3px',
      marginBottom: '36px', width: 'fit-content',
      animation: 'fadeUp 0.6s 0.1s both'
    },
    name: {
      fontFamily: "'Syne', sans-serif",
      fontSize: 'clamp(56px, 6.5vw, 96px)',
      fontWeight: 800, lineHeight: 0.9,
      letterSpacing: '-4px',
      marginBottom: '20px',
      animation: 'fadeUp 0.6s 0.2s both'
    },
    typeRow: {
      height: '36px', marginBottom: '32px',
      animation: 'fadeUp 0.6s 0.3s both',
      display: 'flex', alignItems: 'center', gap: '4px'
    },
    typeText: {
      fontFamily: "'Space Grotesk', sans-serif",
      fontSize: 'clamp(16px, 1.8vw, 22px)',
      fontWeight: 500, color: '#6b6860'
    },
    cursor: {
      display: 'inline-block', width: '2px', height: '1.2em',
      background: '#e84b2a', marginLeft: '2px',
      animation: 'blink 1s infinite'
    },
    desc: {
      maxWidth: '500px', color: '#6b6860',
      fontSize: '16px', fontWeight: 300, lineHeight: 1.8,
      marginBottom: '48px',
      animation: 'fadeUp 0.6s 0.4s both'
    },
    stats: {
      display: 'flex', gap: '48px', marginBottom: '48px',
      animation: 'fadeUp 0.6s 0.5s both'
    },
    statNum: {
      fontFamily: "'Syne', sans-serif",
      fontSize: '40px', fontWeight: 800,
      color: '#e84b2a', lineHeight: 1
    },
    statLabel: { fontSize: '13px', color: '#9a9690', marginTop: '4px' },
    ctas: {
      display: 'flex', gap: '16px', flexWrap: 'wrap',
      animation: 'fadeUp 0.6s 0.6s both'
    },
    btnPrimary: {
      background: '#e84b2a', color: 'white',
      padding: '16px 32px', borderRadius: '4px',
      fontSize: '15px', fontWeight: 600,
      border: 'none', cursor: 'pointer',
      display: 'inline-flex', alignItems: 'center', gap: '8px',
      transition: 'all 0.2s'
    },
    btnOutline: {
      background: 'transparent', color: '#0a0a0f',
      padding: '16px 32px', borderRadius: '4px',
      fontSize: '15px', fontWeight: 600,
      border: '1.5px solid #0a0a0f', cursor: 'pointer',
      display: 'inline-flex', alignItems: 'center', gap: '8px',
      transition: 'all 0.2s'
    },
    right: {
      position: 'relative', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      animation: 'fadeIn 1s 0.3s both'
    },
    canvas: {
      position: 'absolute', inset: 0, width: '100%', height: '100%'
    }
  }

  return (
    <section style={S.section} id="home">
      <div style={S.left}>
        <div style={S.tag}>
          <span style={{ width: '7px', height: '7px', background: '#e84b2a', borderRadius: '50%', animation: 'pulse 2s infinite' }} />
          Available for Hire
        </div>

        <h1 style={S.name}>
          Ketaki<br />
          <span style={{ color: '#e84b2a' }}>Ubale</span>
        </h1>

        <div style={S.typeRow}>
          <span style={S.typeText}>{displayed}</span>
          <span style={S.cursor} />
        </div>

        <p style={S.desc}>
          5+ years crafting scalable, high-performance web applications for global enterprises.
          React.js · TypeScript · Node.js · MongoDB · AWS — from pixel-perfect UIs to robust backend systems.
        </p>

        <div style={S.stats}>
          {[['5+', 'Years of Experience'], ['6', 'Major Projects'], ['15+', 'Technologies']].map(([num, label]) => (
            <div key={label}>
              <div style={S.statNum}>{num}</div>
              <div style={S.statLabel}>{label}</div>
            </div>
          ))}
        </div>

        <div style={S.ctas}>
          <button style={S.btnPrimary}
            onClick={() => scrollTo('contact')}
            onMouseEnter={e => { e.currentTarget.style.background = '#c93d20'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(232,75,42,0.3)' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#e84b2a'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
          >
            Hire Me →
          </button>
          <button style={S.btnOutline}
            onClick={() => scrollTo('experience')}
            onMouseEnter={e => { e.currentTarget.style.background = '#0a0a0f'; e.currentTarget.style.color = '#f6f4ef'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0a0a0f'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            View Work
          </button>
        </div>
      </div>

      <div style={S.right}>
        <canvas ref={canvasRef} style={S.canvas} />
        <div style={{ position: 'relative', zIndex: 2, padding: '40px' }}>
          <TechOrbit />
        </div>
      </div>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.6)} }
        @media (max-width: 900px) {
          section#home { grid-template-columns: 1fr !important; }
          section#home > div:last-child { display: none !important; }
          section#home > div:first-child { padding: 60px 24px !important; }
        }
      `}</style>
    </section>
  )
}

function TechOrbit() {
  const techs = [
    { label: 'React', icon: '⚛️', angle: 0 },
    { label: 'TypeScript', icon: '🔷', angle: 60 },
    { label: 'Node.js', icon: '🟢', angle: 120 },
    { label: 'MongoDB', icon: '🍃', angle: 180 },
    { label: 'AWS', icon: '☁️', angle: 240 },
    { label: 'Redux', icon: '🔮', angle: 300 },
  ]

  return (
    <div style={{ position: 'relative', width: '380px', height: '380px' }}>
      {/* Center card */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: '120px', height: '120px',
        background: '#0a0a0f', borderRadius: '20px',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 0 60px rgba(232,75,42,0.2)',
        border: '1px solid #252535'
      }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '24px', color: '#e84b2a', letterSpacing: '-1px' }}>KU</div>
        <div style={{ fontSize: '11px', color: '#555', letterSpacing: '1px', textTransform: 'uppercase', marginTop: '4px' }}>Fullstack</div>
      </div>

      {/* Orbit ring */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        width: '320px', height: '320px',
        transform: 'translate(-50%,-50%)',
        border: '1px dashed rgba(232,75,42,0.2)',
        borderRadius: '50%',
        animation: 'spin 20s linear infinite'
      }} />

      {/* Tech cards */}
      {techs.map(({ label, icon, angle }) => {
        const rad = (angle * Math.PI) / 180
        const r = 155
        const x = 190 + r * Math.cos(rad) - 44
        const y = 190 + r * Math.sin(rad) - 44
        return (
          <div key={label} style={{
            position: 'absolute', left: `${x}px`, top: `${y}px`,
            width: '88px', height: '88px',
            background: '#ffffff', border: '1px solid #e0dcd4',
            borderRadius: '14px',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: '4px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
            animation: `floatCard 3s ${angle / 60 * 0.4}s ease-in-out infinite`,
            transition: 'all 0.3s',
            cursor: 'default'
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(232,75,42,0.2)'; e.currentTarget.style.borderColor = '#e84b2a' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)'; e.currentTarget.style.borderColor = '#e0dcd4' }}
          >
            <span style={{ fontSize: '22px' }}>{icon}</span>
            <span style={{ fontSize: '10px', fontWeight: 600, color: '#6b6860', letterSpacing: '0.5px' }}>{label}</span>
          </div>
        )
      })}

      <style>{`
        @keyframes spin { from{transform:translate(-50%,-50%) rotate(0deg)} to{transform:translate(-50%,-50%) rotate(360deg)} }
        @keyframes floatCard { 0%,100%{translate:0 0} 50%{translate:0 -6px} }
      `}</style>
    </div>
  )
}
