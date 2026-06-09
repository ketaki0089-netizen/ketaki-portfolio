import React, { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Cursor from './components/Cursor.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div style={{
        position: 'fixed', inset: 0, background: '#0a0a0f',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: '16px', zIndex: 9999
      }}>
        <div style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: '48px', fontWeight: 800,
          color: '#e84b2a', letterSpacing: '-2px',
          animation: 'pulse 0.8s ease-in-out infinite'
        }}>KU.</div>
        <div style={{
          width: '120px', height: '2px', background: '#1a1a2a',
          borderRadius: '2px', overflow: 'hidden'
        }}>
          <div style={{
            height: '100%', background: '#e84b2a',
            borderRadius: '2px',
            animation: 'load 1.2s ease forwards'
          }} />
        </div>
        <style>{`
          @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
          @keyframes load { from{width:0} to{width:100%} }
        `}</style>
      </div>
    )
  }

  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
