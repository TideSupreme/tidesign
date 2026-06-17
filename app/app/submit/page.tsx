'use client'

import { useTideCloak } from '@tidecloak/nextjs'
import { useState, useCallback } from 'react'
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

export default function SubmitForSigning() {
  const { doEncrypt } = useTideCloak()
  const [formData, setFormData] = useState({
    appName: '',
    version: '',
    platform: 'iOS',
    bundleId: '',
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<{ encrypted: string; id: string } | null>(null)
  const [error, setError] = useState('')

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    setResult(null)

    try {
      // Encrypt the entire submission payload with Tide — server cannot read it
      const payload = JSON.stringify(formData)
      const [encrypted] = await doEncrypt([{ data: payload, tags: ['signing-submission'] }])
      
      // Simulate storing the encrypted submission (in real app would go to server)
      const submissionId = 'SUB-' + Math.random().toString(36).substr(2, 8).toUpperCase()
      
      setResult({ encrypted, id: submissionId })
      
      // Reset form
      setFormData({ appName: '', version: '', platform: 'iOS', bundleId: '', notes: '' })
    } catch (err: any) {
      setError(err.message || 'Encryption failed')
    } finally {
      setSubmitting(false)
    }
  }, [formData, doEncrypt])

  return (
    <div style={{ minHeight: '100vh', background: COLORS.offWhite, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <nav style={{ background: COLORS.card, borderBottom: `1px solid ${COLORS.border}`, padding: '0 2rem', height: '64px', display: 'flex', alignItems: 'center' }}>
        <Link href="/home" style={{ textDecoration: 'none', color: COLORS.muted, fontSize: '14px' }}>← Back to Dashboard</Link>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '28px', height: '28px', background: COLORS.primary, borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: 700 }}>TS</div>
          <span style={{ fontWeight: 600, color: COLORS.primary }}>TideSign</span>
        </div>
      </nav>

      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '48px 24px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: COLORS.primary, marginBottom: '8px' }}>Submit for Signing</h1>
        <p style={{ color: COLORS.muted, marginBottom: '32px' }}>Your submission is encrypted client-side. Only the Tide network under policy quorum can unseal it.</p>

        <form onSubmit={handleSubmit}>
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '32px' }}>
            <div style={{ display: 'grid', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: COLORS.primary, marginBottom: '6px' }}>Application Name</label>
                <input 
                  type="text" 
                  name="appName"
                  value={formData.appName} 
                  onChange={(e) => setFormData({ ...formData, appName: e.target.value })}
                  placeholder="MyApp Pro"
                  required
                  style={{ width: '100%', padding: '12px 14px', border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontSize: '15px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: COLORS.primary, marginBottom: '6px' }}>Version</label>
                  <input 
                    type="text" 
                    name="version"
                    value={formData.version} 
                    onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                    placeholder="2.4.1"
                    required
                    style={{ width: '100%', padding: '12px 14px', border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontSize: '15px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: COLORS.primary, marginBottom: '6px' }}>Platform</label>
                  <select 
                    name="platform"
                    value={formData.platform} 
                    onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontSize: '15px', background: 'white' }}
                  >
                    <option>iOS</option>
                    <option>Android</option>
                    <option>Windows</option>
                    <option>macOS</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: COLORS.primary, marginBottom: '6px' }}>Bundle / Package ID</label>
                <input 
                  type="text" 
                  name="bundleId"
                  value={formData.bundleId} 
                  onChange={(e) => setFormData({ ...formData, bundleId: e.target.value })}
                  placeholder="com.example.myapp"
                  required
                  style={{ width: '100%', padding: '12px 14px', border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontSize: '15px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: COLORS.primary, marginBottom: '6px' }}>Release Notes (optional)</label>
                <textarea 
                  name="notes"
                  value={formData.notes} 
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Critical security fixes and performance improvements..."
                  rows={3}
                  style={{ width: '100%', padding: '12px 14px', border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontSize: '15px', resize: 'vertical' }}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={submitting || !formData.appName || !formData.version || !formData.bundleId}
              style={{ 
                marginTop: '28px', 
                width: '100%', 
                padding: '14px', 
                background: COLORS.accent, 
                color: 'white', 
                border: 'none', 
                borderRadius: '10px', 
                fontSize: '16px', 
                fontWeight: 600,
                cursor: submitting ? 'not-allowed' : 'pointer',
                opacity: submitting ? 0.7 : 1
              }}
            >
              {submitting ? 'Encrypting & Submitting...' : 'Submit for Policy Review'}
            </button>

            {error && <p style={{ color: '#DC2626', marginTop: '12px', fontSize: '14px' }}>{error}</p>}
          </div>
        </form>

        {result && (
          <div style={{ marginTop: '24px', background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '12px', padding: '24px' }}>
            <div style={{ color: COLORS.success, fontWeight: 600, marginBottom: '8px' }}>✓ Submission Encrypted & Queued</div>
            <div style={{ fontSize: '13px', color: COLORS.muted }}>
              Submission ID: <strong>{result.id}</strong><br />
              Payload sealed with Tide policy. Reviewers will only see metadata until quorum approval.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
