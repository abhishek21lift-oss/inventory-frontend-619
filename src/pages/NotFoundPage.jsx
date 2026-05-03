import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)', flexDirection:'column', gap:16 }}>
      <div style={{ fontSize:80, fontFamily:'monospace', fontWeight:700, color:'var(--border2)' }}>404</div>
      <div style={{ fontSize:18, fontWeight:600, color:'var(--text)' }}>Page not found</div>
      <div style={{ fontSize:13, color:'var(--text3)' }}>The page you're looking for doesn't exist.</div>
      <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
    </div>
  )
}
