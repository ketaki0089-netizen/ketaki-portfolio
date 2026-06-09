import React from 'react'
import { useInView } from 'react-intersection-observer'

const skillGroups = [
  {
    title: 'Frontend',
    icon: '🖥️',
    color: '#e84b2a',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'JavaScript ES6', level: 95 },
      { name: 'Redux / Thunk', level: 85 },
      { name: 'HTML5 / CSS3', level: 92 },
      { name: 'Material UI', level: 88 },
      { name: 'Ant Design', level: 85 },
      { name: 'Storybook', level: 75 },
    ]
  },
  {
    title: 'Backend',
    icon: '⚙️',
    color: '#2a5ee8',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 86 },
      { name: 'REST APIs', level: 92 },
      { name: 'Python', level: 70 },
      { name: 'Schema Validation', level: 82 },
    ]
  },
  {
    title: 'Database',
    icon: '🗄️',
    color: '#2a9e68',
    skills: [
      { name: 'MongoDB', level: 88 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'MySQL', level: 75 },
    ]
  },
  {
    title: 'Cloud & Tools',
    icon: '☁️',
    color: '#9b59b6',
    skills: [
      { name: 'AWS', level: 80 },
      { name: 'Git / GitHub', level: 92 },
      { name: 'Agile / Scrum', level: 90 },
      { name: 'Vitest', level: 78 },
      { name: 'Jira', level: 85 },
    ]
  }
]

function SkillBar({ name, level, color, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div ref={ref} style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontSize: '13px', fontWeight: 500, color: '#c8c5bc' }}>{name}</span>
        <span style={{ fontSize: '12px', color: color, fontWeight: 600 }}>{level}%</span>
      </div>
      <div style={{ height: '4px', background: '#1e1e2e', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{
          height: '100%', background: color, borderRadius: '4px',
          width: inView ? `${level}%` : '0%',
          transition: `width 1s ${delay}s cubic-bezier(0.4,0,0.2,1)`,
          boxShadow: `0 0 12px ${color}60`
        }} />
      </div>
    </div>
  )
}

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" style={{
      background: '#0d0d15',
      padding: '100px 80px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: '-200px', right: '-200px',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(232,75,42,0.04) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div ref={ref} style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.7s ease'
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <span style={{ width: '32px', height: '2px', background: '#e84b2a', display: 'block' }} />
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#e84b2a' }}>
            Technical Arsenal
          </span>
        </div>
        <h2 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(32px, 4vw, 52px)',
          fontWeight: 800, letterSpacing: '-2px',
          color: '#f6f4ef', marginBottom: '60px', lineHeight: 1.05
        }}>
          Skills &amp; Technologies
        </h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2px',
        background: '#1a1a26',
        border: '1px solid #252535',
        borderRadius: '16px',
        overflow: 'hidden'
      }}>
        {skillGroups.map((group, gi) => (
          <SkillGroup key={group.title} group={group} groupIndex={gi} />
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          #skills { padding: 72px 24px !important; }
        }
      `}</style>
    </section>
  )
}

function SkillGroup({ group, groupIndex }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div ref={ref} style={{
      background: '#0f0f1a',
      padding: '36px',
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(20px)',
      transition: `all 0.6s ${groupIndex * 0.1}s ease`
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        marginBottom: '28px'
      }}>
        <span style={{
          width: '36px', height: '36px',
          background: `${group.color}18`,
          border: `1px solid ${group.color}40`,
          borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '16px'
        }}>{group.icon}</span>
        <div style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: '14px', fontWeight: 700,
          letterSpacing: '1.5px', textTransform: 'uppercase',
          color: group.color
        }}>{group.title}</div>
      </div>

      {group.skills.map((skill, si) => (
        <SkillBar
          key={skill.name}
          name={skill.name}
          level={skill.level}
          color={group.color}
          delay={groupIndex * 0.1 + si * 0.05}
        />
      ))}
    </div>
  )
}
