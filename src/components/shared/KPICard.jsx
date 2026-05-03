import React from 'react'

export default function KPICard({ label, value, change, changeType = 'up', color = 'blue', icon, onClick }) {
  return (
    <div className={`kpi-card ${color}`} onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      {icon && (
        <div style={{ position: 'absolute', right: 14, top: 14, width: 36, height: 36, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
          background: color === 'blue' ? 'var(--accent-glow)' : color === 'green' ? 'rgba(34,197,94,0.12)' : color === 'amber' ? 'rgba(245,158,11,0.12)' : 'rgba(239,68,68,0.12)',
          color: color === 'blue' ? 'var(--accent)' : color === 'green' ? 'var(--green)' : color === 'amber' ? 'var(--amber)' : 'var(--red)' }}>{icon}</div>
      )}
      <div style={{ fontSize: 11.5, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 500, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 600, lineHeight: 1, marginBottom: 6, fontFamily: 'JetBrains Mono, monospace' }}>{value}</div>
      {change && <div style={{ fontSize: 12, color: changeType === 'up' ? 'var(--green)' : changeType === 'down' ? 'var(--red)' : 'var(--text2)' }}>{change}</div>}
    </div>
  )
}
