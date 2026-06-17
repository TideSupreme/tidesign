'use client'

import { useCallback, type CSSProperties } from 'react'
import { useTideCloak } from '@tidecloak/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

// TideSign brand palette
const COLORS = {
  primary: '#0F172A',      // near-black
  accent: '#3B82F6',       // bright blue
  accentDark: '#1D4ED8',
  offWhite: '#F8FAFC',
  muted: '#64748B',
  card: '#FFFFFF',
  border: '#E2E8F0',
}

const containerStyle: CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: COLORS.offWhite,
  margin: 0,
  fontFamily: 'system-ui, -apple-system, sans-serif',
}

const cardStyle: CSSProperties = {
  background: COLORS.card,
  padding: '3rem 2.5rem',
  borderRadius: '16px',
  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  textAlign: 'center',
  maxWidth: '440px',
  width: '100%',
  border: `1px solid ${COLORS.border}`,
}

const logoStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '1.5rem',
}

const buttonStyle: CSSProperties = {
  marginTop: '1.5rem',
  padding: '0.875rem 2rem',
  fontSize: '1rem',
  fontWeight: 600,
  borderRadius: '10px',
  border: 'none',
  background: COLORS.accent,
  color: '#fff',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  boxShadow: '0 4px 6px -1px rgb(59 130 246 / 0.2)',
}

export default function TideSignLogin() {
  const { login, authenticated } = useTideCloak()
  const router = useRouter()

  const onLogin = useCallback(() => {
    login()
  }, [login])

  useEffect(() => {
    if (authenticated) {
      router.push('/home')
    }
  }, [authenticated, router])

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={logoStyle}>
          <div style={{
            width: '48px',
            height: '48px',
            background: COLORS.primary,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: '24px',
            fontWeight: 700,
          }}>
            TS
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '28px', fontWeight: 700, color: COLORS.primary, letterSpacing: '-0.02em' }}>TideSign</div>
            <div style={{ fontSize: '13px', color: COLORS.muted, marginTop: '-2px' }}>KEYLESS SIGNING</div>
          </div>
        </div>

        <h1 style={{ margin: 0, fontSize: '32px', lineHeight: 1.1, fontWeight: 700, color: COLORS.primary }}>
          Sign the future.<br />Hold nothing.
        </h1>
        
        <p style={{ color: COLORS.muted, marginTop: '1rem', fontSize: '15px', lineHeight: 1.6 }}>
          The only signing authority that produces valid signatures without ever possessing a usable private key.
        </p>

        <button 
          onClick={onLogin} 
          style={buttonStyle}
          onMouseEnter={(e) => e.currentTarget.style.background = COLORS.accentDark}
          onMouseLeave={(e) => e.currentTarget.style.background = COLORS.accent}
        >
          Continue with Tide
        </button>

        <div style={{ marginTop: '2rem', fontSize: '12px', color: COLORS.muted }}>
          Trusted by platform teams who refuse single points of failure
        </div>
      </div>
    </div>
  )
}
