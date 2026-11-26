import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { caseData } from '../data/caseData.js'

function StatusBadge({ status, color }) {
  return (
    <span style={{
      backgroundColor: color,
      color: '#fff',
      padding: '4px 10px',
      borderRadius: '999px',
      fontSize: '0.8rem',
      fontWeight: '600',
    }}>
      {status}
    </span>
  )
}

function CaseCard({ c, onClick, active }) {
  return (
    <div
      onClick={onClick}
      style={{
        border: active ? '2px solid #1976d2' : '1px solid #e0e0e0',
        borderRadius: '12px',
        padding: '14px',
        cursor: 'pointer',
        background: active ? '#e3f2fd' : '#fff',
        transition: 'all 0.15s',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{c.name}</h3>
        <StatusBadge status={c.status} color={c.statusColor} />
      </div>
      <p style={{ margin: '6px 0 0', color: '#555', fontSize: '0.9rem' }}>{c.summary}</p>
    </div>
  )
}

function DetailPanel({ c }) {
  if (!c) return null
  return (
    <div style={{ marginTop: '16px', padding: '16px', background: '#fafafa', borderRadius: '12px', border: '1px solid #e0e0e0' }}>
      <h3 style={{ marginTop: 0 }}>{c.name} — 상세</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', margin: '12px 0' }}>
        <div style={{ background: '#fff', padding: '10px', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
          <div style={{ color: '#777', fontSize: '0.8rem' }}>포도당</div>
          <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>{c.glucose.current} {c.glucose.unit}</div>
          <div style={{ color: '#555', fontSize: '0.8rem' }}>{c.glucose.note}</div>
        </div>
        <div style={{ background: '#fff', padding: '10px', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
          <div style={{ color: '#777', fontSize: '0.8rem' }}>pH</div>
          <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>{c.ph.current}</div>
          <div style={{ color: '#555', fontSize: '0.8rem' }}>{c.ph.note}</div>
        </div>
        <div style={{ background: '#fff', padding: '10px', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
          <div style={{ color: '#777', fontSize: '0.8rem' }}>에탄올</div>
          <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>{c.ethanol.current} {c.ethanol.unit}</div>
        </div>
      </div>
      <div style={{ height: '200px', width: '100%' }}>
        <ResponsiveContainer>
          <LineChart data={c.voltage}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="hour" label={{ value: '시간(h)', position: 'bottom' }} />
            <YAxis label={{ value: '전압(mV)', angle: -90, position: 'left' }} />
            <Tooltip />
            <Line type="monotone" dataKey="mv" stroke="#1976d2" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{ marginTop: '12px', padding: '10px', background: '#fff8e1', borderRadius: '8px', border: '1px solid #ffcc02' }}>
        <div style={{ fontWeight: '600', color: '#e65100' }}>판정 안내</div>
        <div style={{ color: '#555', fontSize: '0.9rem' }}>{c.note}</div>
      </div>
    </div>
  )
}

export default function MfcDashboard() {
  const [active, setActive] = React.useState(caseData[0])

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '24px', fontFamily: 'Pretendard, -apple-system, sans-serif' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1>Fermento</h1>
        <p style={{ color: '#777', margin: '4px 0 0' }}>MFC 기반 가정용 발효 상태 모니터링 대시보드 (프로토타입)</p>
      </header>
      <div style={{ display: 'grid', gap: '12px', marginBottom: '8px' }}>
        {caseData.map(c => (
          <CaseCard key={c.id} c={c} active={active.id === c.id} onClick={() => setActive(c)} />
        ))}
      </div>
      <DetailPanel c={active} />
      <footer style={{ marginTop: '32px', color: '#999', fontSize: '0.8rem', borderTop: '1px solid #eee', paddingTop: '12px' }}>
        ※ 본 프로토타입은 더미 데이터 기반이며, 실제 실험 데이터 연동은 후속 진행 예정.
      </footer>
    </div>
  )
}
