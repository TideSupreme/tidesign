'use client'

import Link from 'next/link'

const COLORS = {
  primary: '#0F172A',
  accent: '#3B82F6',
  offWhite: '#F8FAFC',
  muted: '#64748B',
  card: '#FFFFFF',
  border: '#E2E8F0',
}

const auditLog = [
  { ts: '2026-06-17 09:41', action: 'Policy updated', detail: 'quorum:3 → quorum:2 for iOS releases', actor: 'system' },
  { ts: '2026-06-17 08:12', action: 'Signature issued', detail: 'SUB-9K4P2M approved under policy ios-prod-v3', actor: 'alice + bob + carol' },
  { ts: '2026-06-16 17:55', action: 'Officer delegated', detail: 'Doken issued to eve for 4h window', actor: 'admin' },
]

export default function PolicyAudit() {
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
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: COLORS.primary, marginBottom: '8px' }}>Policy Audit Log</h1>
        <p style={{ color: COLORS.muted, marginBottom: '32px' }}>Cryptographically immutable. Every change is signed and verifiable via Tide IGA change-sets.</p>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '12px', overflow: 'hidden' }}>
          {auditLog.map((entry, idx) => (
            <div key={idx} style={{ padding: '20px 24px', borderBottom: idx < auditLog.length - 1 ? `1px solid ${COLORS.border}` : 'none', display: 'flex', gap: '24px' }}>
              <div style={{ width: '160px', fontSize: '13px', color: COLORS.muted, fontFamily: 'monospace' }}>{entry.ts}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: COLORS.primary }}>{entry.action}</div>
                <div style={{ fontSize: '14px', color: COLORS.muted, marginTop: '2px' }}>{entry.detail}</div>
                <div style={{ fontSize: '12px', color: COLORS.accent, marginTop: '6px' }}>Actor: {entry.actor}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '24px', fontSize: '13px', color: COLORS.muted }}>
          This log is append-only and bound to TideCloak tokens. Regulators can verify no single officer can alter history.
        </div>
      </div>
    </div>
  )
}
