import React from 'react'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const year = new Date().getFullYear()

  return (
    <footer style={{
      background: '#06060a',
      borderTop: '1px solid #1a1a26',
      padding: '40px 80px',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800, fontSize: '18px',
          color: '#f6f4ef', letterSpacing: '-1px'
        }}>KU<span style={{ color: '#e84b2a' }}>.</span></span>
        <span style={{ fontSize: '13px', color: '#444' }}>
          © {year} Ketaki Ubale · Senior Full Stack Developer · Pune, India
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <a href="mailto:ketaki0089@gmail.com" style={{
          fontSize: '13px', color: '#555',
          textDecoration: 'none', transition: 'color 0.2s'
        }}
          onMouseEnter={e => e.target.style.color = '#e84b2a'}
          onMouseLeave={e => e.target.style.color = '#555'}
        >Email</a>
        <span style={{ color: '#333' }}>·</span>
        <a href="tel:+917821808856" style={{
          fontSize: '13px', color: '#555',
          textDecoration: 'none', transition: 'color 0.2s'
        }}
          onMouseEnter={e => e.target.style.color = '#e84b2a'}
          onMouseLeave={e => e.target.style.color = '#555'}
        >Phone</a>
        <span style={{ color: '#333' }}>·</span>
        <button
          onClick={scrollTop}
          style={{
            background: '#1a1a2a', border: '1px solid #252535',
            color: '#f6f4ef', width: '36px', height: '36px',
            borderRadius: '8px', cursor: 'pointer',
            fontSize: '14px', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s'
          }}
          title="Back to top"
          onMouseEnter={e => { e.currentTarget.style.background = '#e84b2a'; e.currentTarget.style.borderColor = '#e84b2a' }}
          onMouseLeave={e => { e.currentTarget.style.background = '#1a1a2a'; e.currentTarget.style.borderColor = '#252535' }}
        >↑</button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer { padding: 32px 24px !important; flex-direction: column; text-align: center; }
        }
      `}</style>
    </footer>
  )
}
