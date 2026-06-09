import React, { useState } from 'react'
import { useInView } from 'react-intersection-observer'

const projects = [
  {
    num: '01',
    client: 'Dell · Calsoft',
    name: 'Data Contract Platform',
    emoji: '📊',
    color: '#e84b2a',
    desc: 'End-to-end data contract management system enforcing schema validation and ensuring data reliability across Dell\'s global marketing pipelines. Sole owner from analysis to deployment.',
    impact: 'Reduced data pipeline errors by ~70%',
    tags: ['React', 'TypeScript', 'Ant Design', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS']
  },
  {
    num: '02',
    client: 'Commvault · Xoriant',
    name: 'Enterprise Backup Solution',
    emoji: '🔒',
    color: '#2a5ee8',
    desc: 'Enterprise-grade data management platform providing secure backup & restore across multiple OSes and enterprise applications at scale for Fortune 500 clients.',
    impact: 'Serving 10,000+ enterprise endpoints',
    tags: ['React', 'Redux Thunk', 'TypeScript', 'Node.js', 'Express.js', 'AWS']
  },
  {
    num: '03',
    client: 'Deluxe Corporation · UST',
    name: 'Remote Deposit Capture',
    emoji: '🏦',
    color: '#2a9e68',
    desc: 'RDC solution enabling enterprise businesses to deposit checks via mobile and desktop scanners, dramatically reducing manual banking processes and human error.',
    impact: '60% reduction in manual processing',
    tags: ['React', 'Redux', 'TypeScript', 'Bootstrap 4', 'REST APIs', 'AWS']
  },
  {
    num: '04',
    client: 'Policy365 · Dynamisch',
    name: 'Insurance Comparison Platform',
    emoji: '🛡️',
    color: '#9b59b6',
    desc: 'Policybazaar-style platform for comparing, purchasing and managing insurance policies across 20+ providers, with focus on customer experience and retention.',
    impact: '40% improvement in page load time',
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS']
  },
  {
    num: '05',
    client: 'INCIF',
    name: 'TURISMO Travel Platform',
    emoji: '✈️',
    color: '#e8782a',
    desc: 'Full travel management platform with Administration, Customer, and Partner portals for package management, booking services and analytics.',
    impact: 'Multi-portal SPA with RBAC',
    tags: ['React', 'TypeScript', 'Python', 'Bootstrap', 'AWS']
  },
  {
    num: '06',
    client: 'INCIF',
    name: 'HOPES — Hospital e-Solution',
    emoji: '🏥',
    color: '#2aace8',
    desc: 'Centralized hospital management system handling patient records, appointments, treatments, billing, lab reports and complete administrative operations.',
    impact: 'Full EMR for multi-department hospital',
    tags: ['React', 'Python', 'TypeScript', 'AWS', 'MySQL']
  }
]

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="projects" style={{
      padding: '100px 80px',
      background: '#0d0d15',
      position: 'relative', overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute', bottom: '-200px', left: '-200px',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(42,94,232,0.05) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div ref={ref} style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.7s ease'
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <span style={{ width: '32px', height: '2px', background: '#e84b2a', display: 'block' }} />
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#e84b2a' }}>Featured Work</span>
        </div>
        <h2 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(32px, 4vw, 52px)',
          fontWeight: 800, letterSpacing: '-2px',
          color: '#f6f4ef', marginBottom: '60px', lineHeight: 1.05
        }}>Key Projects</h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: '20px'
      }}>
        {projects.map((p, i) => <ProjectCard key={p.num} project={p} index={i} />)}
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects { padding: 72px 24px !important; }
        }
      `}</style>
    </section>
  )
}

function ProjectCard({ project: p, index }) {
  const [hovered, setHovered] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? '#16162a' : '#13131e',
        border: `1px solid ${hovered ? p.color + '60' : '#252535'}`,
        borderRadius: '16px', padding: '36px',
        position: 'relative', overflow: 'hidden',
        cursor: 'default',
        transition: 'all 0.3s ease',
        transform: inView ? (hovered ? 'translateY(-6px)' : 'translateY(0)') : 'translateY(30px)',
        opacity: inView ? 1 : 0,
        transitionDelay: inView ? `${index * 0.08}s` : '0s',
        boxShadow: hovered ? `0 20px 60px ${p.color}18` : 'none'
      }}
    >
      {/* Top gradient bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
        background: `linear-gradient(90deg, ${p.color}, transparent)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s'
      }} />

      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-start', marginBottom: '20px'
      }}>
        <span style={{
          fontSize: '48px', lineHeight: 1,
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          color: hovered ? p.color + '30' : '#1e1e2e',
          transition: 'color 0.3s'
        }}>{p.num}</span>
        <span style={{
          fontSize: '28px',
          background: p.color + '18', borderRadius: '10px',
          padding: '10px', display: 'flex', alignItems: 'center',
          transition: 'transform 0.3s',
          transform: hovered ? 'scale(1.1) rotate(-5deg)' : 'none'
        }}>{p.emoji}</span>
      </div>

      <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: p.color, marginBottom: '8px' }}>
        {p.client}
      </div>
      <h3 style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: '20px', fontWeight: 800,
        letterSpacing: '-0.5px', color: '#f6f4ef',
        marginBottom: '12px'
      }}>{p.name}</h3>

      <p style={{ fontSize: '14px', color: '#7a7a9a', lineHeight: 1.7, marginBottom: '16px' }}>
        {p.desc}
      </p>

      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        marginBottom: '20px',
        background: p.color + '12', padding: '8px 14px',
        borderRadius: '6px', border: `1px solid ${p.color}20`
      }}>
        <span style={{ fontSize: '12px', color: p.color }}>⚡</span>
        <span style={{ fontSize: '12px', fontWeight: 600, color: p.color }}>Impact: {p.impact}</span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {p.tags.map(t => (
          <span key={t} style={{
            fontSize: '11px', fontWeight: 600,
            padding: '4px 10px', borderRadius: '100px',
            background: '#1e1e2e', color: '#8a8aaa',
            border: '1px solid #2e2e3e',
            transition: 'all 0.2s'
          }}>{t}</span>
        ))}
      </div>
    </div>
  )
}
