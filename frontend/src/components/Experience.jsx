import React, { useState } from 'react'
import { useInView } from 'react-intersection-observer'

const experiences = [
  {
    role: 'Senior Software Development Engineer',
    company: 'Calsoft Pvt. Ltd.',
    location: 'Pune',
    period: 'Jun 2025 – Present',
    current: true,
    project: 'Data Contract — Dell Growth Marketing (Client: Dell)',
    description: 'Took complete ownership of a data contract application designed to enforce schema validation and manage data reliability across Dell\'s marketing pipelines. Led end-to-end delivery from requirement analysis and Miro prototype designs to independent architecture and implementation.',
    highlights: [
      'Sole owner of end-to-end delivery lifecycle',
      'Built Miro prototypes and led architecture decisions',
      'Schema validation across marketing data pipelines',
      'Integrated PostgreSQL + MongoDB hybrid storage'
    ],
    tech: ['React.js', 'TypeScript', 'Redux', 'Ant Design', 'Node.js', 'Vitest', 'MongoDB', 'PostgreSQL', 'AWS']
  },
  {
    role: 'Software Engineer — Frontend',
    company: 'Xoriant Solutions Pvt. Ltd.',
    period: 'May 2024 – May 2025',
    project: 'Commvault USA — Enterprise Data Management Platform',
    description: 'Worked on enterprise-level data management and backup solutions for Commvault USA, focusing on secure backup, restore, and data management services across multiple OSes and enterprise applications.',
    highlights: [
      'Enterprise backup/restore across multiple OS environments',
      'Redux Thunk for complex async state management',
      'Collaborated with US-based clients directly',
      'Performance optimization for large dataset views'
    ],
    tech: ['React.js', 'TypeScript', 'Redux Thunk', 'Node.js', 'Express.js', 'AWS']
  },
  {
    role: 'Software Developer',
    company: 'Dynamisch Pvt. Ltd.',
    location: 'Pune',
    period: 'Nov 2023 – Mar 2024',
    project: 'Policy 365 — Insurance Comparison Platform',
    description: 'Developed and enhanced an online insurance comparison and purchase platform similar to Policybazaar, improving customer experience, policy sales, and retention through scalable frontend architecture.',
    highlights: [
      'Built comparison engine for 20+ insurance products',
      'Improved page load by 40% via code splitting',
      'Scalable React component library',
      'MongoDB + PostgreSQL data layer'
    ],
    tech: ['React.js', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS']
  },
  {
    role: 'UI Engineer',
    company: 'UST Xpanxion',
    location: 'Pune',
    period: 'Dec 2021 – Jan 2023',
    project: 'Deluxe — Remote Deposit Capture (Client: Deluxe Corporation)',
    description: 'Built RDC solutions enabling businesses to deposit checks remotely via mobile and desktop scanner-based systems, improving banking efficiency and reducing manual processes for enterprise customers.',
    highlights: [
      'Mobile + desktop scanner integration',
      'Banking compliance & security standards',
      'Redux state management for check workflows',
      'Reduced manual processing by 60% for clients'
    ],
    tech: ['React.js', 'Redux', 'TypeScript', 'Bootstrap 4', 'Node.js', 'AWS']
  },
  {
    role: 'Software Engineer',
    company: 'INCIF',
    period: 'Jul 2019 – Nov 2021',
    project: 'TURISMO (Tourism Platform) & HOPES (Hospital e-Solution System)',
    description: 'Built two full-scale web applications — a tourism booking platform with Admin/Customer/Partner portals and a hospital management system handling patient records, appointments, billing, and lab reports.',
    highlights: [
      'Multi-portal architecture (Admin/Customer/Partner)',
      'Hospital EMR with billing & lab integration',
      'Full SPA with role-based access control',
      'Python backend with REST API design'
    ],
    tech: ['React.js', 'TypeScript', 'JavaScript ES6', 'Bootstrap 4', 'Python', 'AWS']
  }
]

export default function Experience() {
  const [active, setActive] = useState(0)

  return (
    <section id="experience" style={{
      padding: '100px 80px',
      background: '#f6f4ef',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <SectionHeader label="Career Journey" title="Work Experience" />

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '0', marginTop: '48px' }}>
          {/* Tab list */}
          <div style={{
            borderRight: '2px solid #e0dcd4',
            paddingRight: '0'
          }}>
            {experiences.map((exp, i) => (
              <TabItem
                key={i}
                exp={exp}
                active={active === i}
                index={i}
                onClick={() => setActive(i)}
              />
            ))}
          </div>

          {/* Detail panel */}
          <ExpDetail exp={experiences[active]} key={active} />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #experience { padding: 72px 24px !important; }
          #experience > div > div { grid-template-columns: 1fr !important; }
          #experience > div > div > div:first-child { border-right: none !important; border-bottom: 2px solid #e0dcd4; display: flex; overflow-x: auto; padding-bottom: 2px; }
        }
      `}</style>
    </section>
  )
}

function TabItem({ exp, active, index, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'block', width: '100%', textAlign: 'left',
        padding: '18px 24px',
        background: active ? '#fff' : 'transparent',
        border: 'none', borderLeft: `3px solid ${active ? '#e84b2a' : 'transparent'}`,
        cursor: 'pointer', transition: 'all 0.2s',
        borderBottom: '1px solid #e8e4dc'
      }}
      onMouseEnter={e => { if (!active) e.currentTarget.style.background = '#faf8f5' }}
      onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
    >
      <div style={{
        fontSize: '13px', fontWeight: 600,
        color: active ? '#e84b2a' : '#0a0a0f',
        marginBottom: '2px', letterSpacing: '-0.3px'
      }}>{exp.company}</div>
      <div style={{ fontSize: '11px', color: '#9a9690', letterSpacing: '0.3px' }}>{exp.period}</div>
      {exp.current && (
        <span style={{
          display: 'inline-block', marginTop: '4px',
          fontSize: '9px', fontWeight: 700,
          letterSpacing: '1.5px', textTransform: 'uppercase',
          color: '#2a9e68', background: 'rgba(42,158,104,0.1)',
          padding: '2px 8px', borderRadius: '2px'
        }}>Current</span>
      )}
    </button>
  )
}

function ExpDetail({ exp }) {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 })

  return (
    <div ref={ref} style={{
      padding: '36px 48px',
      background: '#fff',
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateX(0)' : 'translateX(20px)',
      transition: 'all 0.4s ease'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '6px' }}>
        <h3 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: '22px', fontWeight: 800,
          letterSpacing: '-0.5px', color: '#0a0a0f'
        }}>{exp.role}</h3>
        <span style={{
          fontSize: '12px', fontWeight: 600,
          color: '#e84b2a', background: 'rgba(232,75,42,0.08)',
          padding: '5px 14px', borderRadius: '3px',
          letterSpacing: '0.5px', textTransform: 'uppercase',
          whiteSpace: 'nowrap'
        }}>{exp.period}</span>
      </div>

      <div style={{ fontSize: '14px', color: '#2a5ee8', fontWeight: 600, marginBottom: '4px' }}>
        {exp.company}{exp.location && ` · ${exp.location}`}
      </div>
      <div style={{ fontSize: '13px', color: '#9a9690', fontStyle: 'italic', marginBottom: '20px' }}>
        {exp.project}
      </div>

      <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.8, marginBottom: '24px', maxWidth: '620px' }}>
        {exp.description}
      </p>

      <div style={{ marginBottom: '24px' }}>
        <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#9a9690', marginBottom: '12px' }}>
          Key Highlights
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {exp.highlights.map((h, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#333' }}>
              <span style={{ width: '6px', height: '6px', background: '#e84b2a', borderRadius: '50%', flexShrink: 0 }} />
              {h}
            </li>
          ))}
        </ul>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {exp.tech.map(t => (
          <span key={t} style={{
            background: '#f0ede6', color: '#0a0a0f',
            fontSize: '12px', fontWeight: 600,
            padding: '5px 12px', borderRadius: '100px',
            letterSpacing: '0.3px'
          }}>{t}</span>
        ))}
      </div>
    </div>
  )
}

function SectionHeader({ label, title }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.6s ease'
    }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
        <span style={{ width: '32px', height: '2px', background: '#e84b2a', display: 'block' }} />
        <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#e84b2a' }}>{label}</span>
      </div>
      <h2 style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: 'clamp(32px, 4vw, 52px)',
        fontWeight: 800, letterSpacing: '-2px', lineHeight: 1.05
      }}>{title}</h2>
    </div>
  )
}
