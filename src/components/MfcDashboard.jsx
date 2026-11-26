import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts'
import { caseData } from '../data/caseData.js'

// 잎사귀 로고 (SVG 인라인)
function LeafLogo() {
  return (
    <svg className="logo-leaf" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M20 4 C12 8, 6 16, 8 28 C10 36, 16 38, 20 36 C24 38, 30 36, 32 28 C34 16, 28 8, 20 4 Z"
        fill="#5a9e4a"
        stroke="#3d7a32"
        strokeWidth="1.5"
      />
      <path
        d="M20 4 L20 36"
        stroke="#3d7a32"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <path
        d="M14 16 C16 18, 18 20, 20 22"
        stroke="#3d7a32"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M26 16 C24 18, 22 20, 20 22"
        stroke="#3d7a32"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  )
}

// 전압 그래프 컴포넌트
function VoltageChart({ data, color }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.25} />
            <stop offset="95%" stopColor={color} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#d6e3c6" vertical={false} />
        <XAxis
          dataKey="hour"
          tick={{ fontSize: 12, fill: '#5a6f54' }}
          axisLine={{ stroke: '#d6e3c6' }}
          tickLine={false}
          label={{ value: '발효 시간 (h)', position: 'bottom', offset: 5, fontSize: 12, fill: '#5a6f54' }}
        />
        <YAxis
          tick={{ fontSize: 12, fill: '#5a6f54' }}
          axisLine={{ stroke: '#d6e3c6' }}
          tickLine={false}
          domain={[0, 'auto']}
          label={{ value: '전압 (mV)', angle: -90, position: 'left', offset: 5, fontSize: 12, fill: '#5a6f54' }}
        />
        <Tooltip
          contentStyle={{
            background: '#fff',
            border: '1px solid #d6e3c6',
            borderRadius: '8px',
            fontSize: '13px',
          }}
          formatter={(value) => [`${value} mV`, '전압']}
        />
        <Area
          type="monotone"
          dataKey="mV"
          stroke={color}
          strokeWidth={2.5}
          fillOpacity={1}
          fill="url(#colorGreen)"
          dot={{ r: 4, fill: color, stroke: '#fff', strokeWidth: 2 }}
          activeDot={{ r: 6, fill: color, stroke: '#fff', strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

// 지표 카드 (포도당, pH, 에탄올)
function MetricCard({ label, value, unit, change, changeType }) {
  return (
    <div className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value-row">
        <div>
          <span className="metric-value">{value}</span>
          <span className="metric-unit">{unit}</span>
        </div>
        <span className={`metric-change ${changeType}`}>
          {change > 0 ? `+${change}` : change}%
        </span>
      </div>
    </div>
  )
}

// 메인 대시보드
export default function MfcDashboard() {
  const [selectedId, setSelectedId] = useState('normal')

  const selected = caseData.find(c => c.id === selectedId) || caseData[0]

  const statusClass =
    selected.status === 'normal' ? 'active-normal'
    : selected.status === 'amber' ? 'active-amber'
    : 'active-red'

  const now = new Date()
  const dateStr = now.toLocaleDateString('ko-KR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="dashboard">
      {/* 헤더 */}
      <header className="header">
        <div className="logo">
          <LeafLogo />
          <div>
            <div className="logo-text">Fermento</div>
            <div className="header-sub">MFC 기반 가정용 발효 상태 모니터링 대시보드 (프로토타입)</div>
          </div>
        </div>
        <div className="header-meta">
          <span className="date-badge">{dateStr}</span>
        </div>
      </header>

      {/* 케이스 선택 버튼 (그래프 위) */}
      <div className="section-title">발효 케이스 선택</div>
      <div className="case-picker">
        {caseData.map(c => (
          <button
            key={c.id}
            className={`case-btn ${c.id === selectedId ? statusClass : ''}`}
            onClick={() => setSelectedId(c.id)}
          >
            <span className="status-label">{c.statusLabel}</span>
            {c.name}
          </button>
        ))}
      </div>

      {/* 전압 그래프 카드 */}
      <div className="graph-card">
        <div className="graph-card-title">
          <span>MFC 전압 변화</span>
          <span className="unit">(시간별 전압, mV)</span>
        </div>
        <div className="graph-container">
          <VoltageChart data={selected.voltageData} color="#5a9e4a" />
        </div>
      </div>

      {/* 지표 카드 3개 (포도당 / pH / 에탄올 추정치) — 그래프 하단 */}
      <div className="section-title">참조 지표 (동시 측정)</div>
      <div className="metrics-row">
        <MetricCard
          label="포도당 (GOD)"
          value={selected.glucose}
          unit="g/L"
          change={selected.glucoseChange}
          changeType={selected.glucoseChange < -5 ? 'down' : 'small'}
        />
        <MetricCard
          label="pH"
          value={selected.ph}
          unit=""
          change={selected.phChange}
          changeType={selected.phChange < -0.2 ? 'down' : 'small'}
        />
        <MetricCard
          label="에탄올 추정치"
          value={selected.ethanolEstimate}
          unit="%"
          change="—"
          changeType="small"
        />
      </div>

      {/* 케이스 요약 (그래프 하단) */}
      <div className="case-summary">
        <div className="case-summary-title">
          <span>{selected.name} 케이스</span>
          <span className={`case-summary-status ${selected.status}`}>
            {selected.statusLabel}
          </span>
        </div>
        <div className="case-summary-desc">{selected.summary}</div>
      </div>

      {/* 판정 안내 박스 */}
      <div className={`alert-box ${selected.status}`}>
        <span className="alert-icon">
          {selected.status === 'normal' ? '✓' : selected.status === 'amber' ? '⚠' : '!'}
        </span>
        <span className="alert-text">
          <strong>{selected.statusLabel}</strong> — {selected.alertText}
        </span>
      </div>

      {/* 하단 디테일시트 문구 */}
      <div className="footer-note">
        Fermento 프로토타입 · MFC 전압 신호를 발효 보조지표로 탐색하는 가정용 모니터링 키트 설계 · 현재 데이터는 데모용입니다.
      </div>
    </div>
  )
}
