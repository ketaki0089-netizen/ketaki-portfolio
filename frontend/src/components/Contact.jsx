import React, { useState } from 'react'
import { useInView } from 'react-intersection-observer'

const API_URL = import.meta.env.VITE_API_URL || ''

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'
  const [errors, setErrors] = useState({})

  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.message.trim()) e.message = 'Message is required'
    else if (form.message.trim().length < 10) e.message = 'Message too short'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setStatus('loading')
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', company: '', message: '' })
        setErrors({})
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const contactInfo = [
    { icon: '📧', type: 'Email', value: 'ketaki0089@gmail.com', href: 'mailto:ketaki0089@gmail.com' },
    { icon: '📱', type: 'Mobile', value: '+91-7821808856', href: 'tel:+917821808856' },
    { icon: '📍', type: 'Location', value: 'Pune, India' },
    { icon: '⚡', type: 'Availability', value: 'Immediate · Open to Relocation' },
  ]

  return (
    <section id="contact" style={{
      background: '#0a0a0f',
      padding: '100px 80px',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(232,75,42,0.05) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div ref={ref} style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease',
          marginBottom: '60px'
        }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ width: '32px', height: '2px', background: '#e84b2a', display: 'block' }} />
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#e84b2a' }}>Get In Touch</span>
          </div>
          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 800, letterSpacing: '-2px',
            color: '#f6f4ef', lineHeight: 1.05
          }}>Let's Work Together</h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px', alignItems: 'start'
        }}>
          {/* Left */}
          <div>
            <p style={{ fontSize: '16px', color: '#7a7a9a', lineHeight: 1.8, marginBottom: '48px' }}>
              I'm actively looking for new opportunities as a Senior Full Stack Developer.
              Whether you have a role in mind or just want to connect — my inbox is always open.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {contactInfo.map((item, i) => (
                <ContactItem key={i} item={item} delay={i * 0.1} />
              ))}
            </div>

            {/* Availability badge */}
            <div style={{
              marginTop: '40px',
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'rgba(42,158,104,0.1)', border: '1px solid rgba(42,158,104,0.3)',
              padding: '12px 20px', borderRadius: '8px'
            }}>
              <span style={{ width: '8px', height: '8px', background: '#2a9e68', borderRadius: '50%', animation: 'pulse 2s infinite' }} />
              <span style={{ fontSize: '14px', color: '#2a9e68', fontWeight: 600 }}>Available for new opportunities</span>
            </div>
          </div>

          {/* Right - Form */}
          <div style={{
            background: '#13131e',
            border: '1px solid #252535',
            borderRadius: '16px', padding: '40px'
          }}>
            <h3 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: '22px', fontWeight: 800,
              color: '#f6f4ef', marginBottom: '28px',
              letterSpacing: '-0.5px'
            }}>Send a Message</h3>

            <FormField
              label="Your Name *"
              value={form.name}
              placeholder="John Smith"
              error={errors.name}
              onChange={v => setForm(p => ({ ...p, name: v }))}
            />
            <FormField
              label="Email Address *"
              type="email"
              value={form.email}
              placeholder="john@company.com"
              error={errors.email}
              onChange={v => setForm(p => ({ ...p, email: v }))}
            />
            <FormField
              label="Company / Organization"
              value={form.company}
              placeholder="Acme Corp"
              onChange={v => setForm(p => ({ ...p, company: v }))}
            />
            <FormField
              label="Message *"
              type="textarea"
              value={form.message}
              placeholder="Hi Ketaki, we have an exciting opportunity…"
              error={errors.message}
              onChange={v => setForm(p => ({ ...p, message: v }))}
            />

            <button
              onClick={handleSubmit}
              disabled={status === 'loading' || status === 'success'}
              style={{
                width: '100%', padding: '16px',
                background: status === 'success' ? '#2a9e68' : '#e84b2a',
                color: 'white', border: 'none', borderRadius: '6px',
                fontSize: '15px', fontWeight: 700,
                cursor: status === 'loading' || status === 'success' ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                opacity: status === 'loading' ? 0.8 : 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                letterSpacing: '0.3px'
              }}
              onMouseEnter={e => { if (status !== 'loading' && status !== 'success') { e.currentTarget.style.background = '#c93d20'; e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(232,75,42,0.3)' } }}
              onMouseLeave={e => { e.currentTarget.style.background = status === 'success' ? '#2a9e68' : '#e84b2a'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              {status === 'loading' && <Spinner />}
              {status === 'success' ? '✓ Message Sent!' : status === 'loading' ? 'Sending…' : 'Send Message →'}
            </button>

            {status === 'error' && (
              <p style={{ marginTop: '12px', fontSize: '13px', color: '#e84b2a', textAlign: 'center' }}>
                Something went wrong. Please try again or email directly.
              </p>
            )}
            {status === 'success' && (
              <p style={{ marginTop: '12px', fontSize: '13px', color: '#2a9e68', textAlign: 'center' }}>
                ✓ Thanks! Ketaki will reply within 24–48 hours.
              </p>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.6)} }
        @media (max-width: 900px) {
          #contact { padding: 72px 24px !important; }
          #contact > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function ContactItem({ item, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true })
  return (
    <div ref={ref} style={{
      display: 'flex', alignItems: 'center', gap: '16px',
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateX(0)' : 'translateX(-20px)',
      transition: `all 0.5s ${delay}s ease`
    }}>
      <div style={{
        width: '48px', height: '48px',
        background: '#1a1a2a', border: '1px solid #252535',
        borderRadius: '12px', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        fontSize: '20px', flexShrink: 0
      }}>{item.icon}</div>
      <div>
        <div style={{ fontSize: '11px', color: '#555', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '2px' }}>{item.type}</div>
        {item.href
          ? <a href={item.href} style={{ fontSize: '15px', color: '#f6f4ef', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#e84b2a'}
              onMouseLeave={e => e.target.style.color = '#f6f4ef'}
            >{item.value}</a>
          : <div style={{ fontSize: '15px', color: '#f6f4ef', fontWeight: 500 }}>{item.value}</div>
        }
      </div>
    </div>
  )
}

function FormField({ label, type = 'text', value, placeholder, error, onChange }) {
  const [focused, setFocused] = useState(false)
  const isTextarea = type === 'textarea'
  const Tag = isTextarea ? 'textarea' : 'input'

  const inputStyle = {
    width: '100%',
    background: focused ? '#1e1e30' : '#1a1a26',
    border: `1px solid ${error ? '#e84b2a' : focused ? '#e84b2a' : '#252535'}`,
    borderRadius: '6px', padding: '12px 16px',
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '14px', color: '#f6f4ef',
    outline: 'none', transition: 'all 0.2s',
    resize: isTextarea ? 'vertical' : 'none',
    minHeight: isTextarea ? '110px' : 'auto'
  }

  return (
    <div style={{ marginBottom: '18px' }}>
      <label style={{
        display: 'block', fontSize: '12px', fontWeight: 600,
        letterSpacing: '0.8px', textTransform: 'uppercase',
        color: error ? '#e84b2a' : '#666', marginBottom: '8px'
      }}>{label}</label>
      <Tag
        type={type !== 'textarea' ? type : undefined}
        value={value}
        placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={inputStyle}
      />
      {error && <p style={{ fontSize: '12px', color: '#e84b2a', marginTop: '4px' }}>{error}</p>}
    </div>
  )
}

function Spinner() {
  return (
    <span style={{
      display: 'inline-block', width: '14px', height: '14px',
      border: '2px solid rgba(255,255,255,0.3)',
      borderTopColor: 'white', borderRadius: '50%',
      animation: 'spin 0.7s linear infinite'
    }} />
  )
}
