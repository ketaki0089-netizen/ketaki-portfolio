import React, { useState, useEffect } from 'react'

const links = ['Skills', 'Experience', 'Projects', 'Contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const S = {
    nav: {
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '18px 60px',
      background: scrolled ? 'rgba(246,244,239,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(224,220,212,0.8)' : '1px solid transparent',
      transition: 'all 0.3s ease'
    },
    logo: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800, fontSize: '20px',
      letterSpacing: '-1px', color: '#0a0a0f',
      textDecoration: 'none'
    },
    links: {
      display: 'flex', gap: '36px', listStyle: 'none'
    },
    link: {
      textDecoration: 'none', color: '#6b6860',
      fontSize: '13px', fontWeight: 500,
      letterSpacing: '0.5px', textTransform: 'uppercase',
      transition: 'color 0.2s'
    },
    cta: {
      background: '#e84b2a', color: 'white',
      padding: '10px 22px', borderRadius: '4px',
      textDecoration: 'none', fontSize: '13px',
      fontWeight: 600, transition: 'all 0.2s'
    },
    hamburger: {
      display: 'none', flexDirection: 'column', gap: '5px',
      cursor: 'pointer', background: 'none', border: 'none', padding: '4px'
    }
  }

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav style={S.nav}>
        <a href="/" style={S.logo}>KU<span style={{ color: '#e84b2a' }}>.</span></a>

        <ul style={S.links} className="nav-links">
          {links.map(l => (
            <li key={l}>
              <button
                onClick={() => scrollTo(l)}
                style={{ ...S.link, background: 'none', border: 'none', cursor: 'pointer' }}
                onMouseEnter={e => e.target.style.color = '#0a0a0f'}
                onMouseLeave={e => e.target.style.color = '#6b6860'}
              >{l}</button>
            </li>
          ))}
        </ul>

        <a href="#contact" style={S.cta}
          onMouseEnter={e => { e.target.style.background = '#c93d20'; e.target.style.transform = 'translateY(-1px)' }}
          onMouseLeave={e => { e.target.style.background = '#e84b2a'; e.target.style.transform = 'translateY(0)' }}
        >Hire Me</a>

        <button
          style={{ ...S.hamburger, display: 'none' }}
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => <span key={i} style={{ width: '24px', height: '2px', background: '#0a0a0f', display: 'block', borderRadius: '2px' }} />)}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 99,
          background: 'rgba(246,244,239,0.98)', backdropFilter: 'blur(20px)',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: '32px'
        }}>
          {links.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{
              background: 'none', border: 'none',
              fontFamily: "'Syne', sans-serif",
              fontSize: '36px', fontWeight: 800,
              color: '#0a0a0f', cursor: 'pointer',
              letterSpacing: '-1px'
            }}>{l}</button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .hamburger { display: flex !important; }
          nav { padding: 18px 24px !important; }
        }
      `}</style>
    </>
  )
}
