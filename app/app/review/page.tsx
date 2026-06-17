'use client'

import { useState } from 'react'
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

const initialQueue = [
  { id: 'SUB-9K4P2M', name: 'SecureChat 4.2', platform: 'iOS', version: '4.2.0', submitted: '2h ago', officers: 1 },
  { id: 'SUB-7H1Q9X', name: 'DriveSync', platform: 'Android', version: '3.1.4', submitted: '5h ago', officers: 2 },
  { id: 'SUB-3R8W4V', name: 'PhotoVault', platform: 'macOS', version: '2.0.1', submitted: '1d ago', officers: 0 },
]

export default function ReviewQueue() {
  const [queue, setQueue] = useState(initialQueue)
  const [approving, setApproving] = useState<string | null>(null)
  const [approved, setApproved] = useState<string[]>([])

  const handleApprove = async (id: string) => {
    setApproving(id)
    
    // Simulate Tide policy check + approval recording
    await new Promise(r => setTimeout(r, 800))
    
    setApproved([...approved, id])
    setQueue(queue.filter(item => item.id !== id))
    setApproving(null)
  }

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
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: COLORS.primary, marginBottom: '8px' }}>Review Queue</h1>
        <p style={{ color: COLORS.muted, marginBottom: '24px' }}>Quorum of 3 officers required. Your approval is recorded via Tide Doken delegation.</p>

        {queue.length === 0 && approved.length === 0 && (
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '48px', textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
            <div style={{ fontSize: '18px', fontWeight: 600, color: COLORS.primary }}>Queue is empty</div>
            <p style={{ color: COLORS.muted }}>All submissions have reached policy quorum.</p>
          </div>
        )}

        {queue.map((item) => (
          <div key={item.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '24px', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: COLORS.primary }}>{item.name} <span style={{ fontSize: '13px', color: COLORS.muted, fontWeight: 400 }}>v{item.version}</span></div>
              <div style={{ fontSize: '14px', color: COLORS.muted, marginTop: '4px' }}>{item.platform} • {item.id} • submitted {item.submitted}</div>
              <div style={{ fontSize: '12px', color: COLORS.accent, marginTop: '8px' }}>{item.officers}/3 officers approved</div>
            </div>
            <button 
              onClick={() => handleApprove(item.id)}
              disabled={!!approving}
              style={{ 
                padding: '12px 28px', 
                background: approving === item.id ? '#94A3B8' : COLORS.accent, 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px', 
                fontWeight: 600,
                cursor: approving ? 'not-allowed' : 'pointer'
              }}
            >
              {approving === item.id ? 'Approving via Tide...' : 'Approve (Quorum)'}
            </button>
          </div>
        ))}

        {approved.length > 0 && (
          <div style={{ marginTop: '32px' }}>
            <div style={{ fontSize: '14px', fontWeight: 600, color: COLORS.muted, marginBottom: '12px' }}>RECENTLY APPROVED</div>
            {approved.map(id => (
              <div key={id} style={{ padding: '16px 20px', background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '10px', marginBottom: '8px', color: COLORS.success, fontSize: '14px' }}>
                ✓ {id} — Signature issued under Tide policy. Doken revoked.
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
