'use client'

import Link from 'next/link'

const COLORS = {
  primary: '#0F172A',
  accent: '#3B82F6',
  offWhite: '#F8FAFC',
  muted: '#64748B',
  card: '#FFFFFF',
  border: '#E2E8F0',
  success: '#10B981',
}

const signatures = [
  { id: 'SIG-8K2M9P', app: 'SecureChat', version: '4.1.9', date: 'Jun 16, 2026', officers: ['alice', 'bob', 'carol'] },
  { id: 'SIG-4H7Q1X', app: 'DriveSync', version: '3.0.2', date: 'Jun 15, 2026', officers: ['dave', 'eve'] },
  { id: 'SIG-2R9W3V', app: 'PhotoVault', version: '1.9.8', date: 'Jun 14, 2026', officers: ['alice', 'bob', 'frank'] },
]

export default function MySignatures() {
  return (
    <div style={{ minHeight: '100vh', background: COLORS.offWhite, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <nav style={{ background: COLORS.card, borderBottom: `1px solid ${COLORS.border}`, padding: '0 2rem', height: '64px', display: 'flex', alignItems: 'center' }}>
        <Link href="/home" style={{ textDecoration: 'none', color: COLORS.muted, fontSize: '14px' }}>← Back to Dashboard</Link>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '28px', height: '28px', background: COLORS.primary, borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: 700 }}>TS</div>
          <span style={{ fontWeight: 600, color: COLORS.primary }}>TideSign</span>
        </div>
      </nav>

      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '48px 24px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: COLORS.primary, marginBottom: '8px' }}>My Signatures</h1>
        <p style={{ color: COLORS.muted, marginBottom: '32px' }}>Every signature below was issued only after Tide-enforced policy quorum. Verifiable on-chain.</p>

        {signatures.map((sig) => (
          <div key={sig.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '24px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: '20px', fontWeight: 600, color: COLORS.primary }}>{sig.app} <span style={{ fontSize: '14px', color: COLORS.muted }}>v{sig.version}</span></div>
                <div style={{ fontSize: '13px', color: COLORS.muted, marginTop: '4px' }}>{sig.id} • Signed {sig.date}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '12px', color: COLORS.success, fontWeight: 600 }}>✓ VERIFIED</div>
              </div>
            </div>
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: `1px solid ${COLORS.border}`, fontSize: '13px', color: COLORS.muted }}>
              Policy quorum: {sig.officers.join(' + ')} (via Tide Doken delegation)
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
