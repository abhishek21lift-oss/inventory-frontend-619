import React, { useEffect, useRef, useState } from 'react'
import { Chart, registerables } from 'chart.js'
import KPICard from '../components/shared/KPICard'
Chart.register(...registerables)

const REPORTS = [
  { icon: '📊', color: 'var(--accent-glow)', label: 'Inventory Valuation', desc: 'Current stock value using FIFO/Avg cost method, warehouse-wise breakdown' },
  { icon: '🧾', color: 'rgba(34,197,94,0.1)', label: 'GST Reports (GSTR-1/3B)', desc: 'GST-ready reports with HSN summary, tax breakdowns and e-filing format' },
  { icon: '📦', color: 'rgba(245,158,11,0.1)', label: 'Stock Movement', desc: 'Item-wise stock ledger with all receipts, issues, and adjustments' },
  { icon: '💰', color: 'rgba(168,85,247,0.1)', label: 'P&L Statement', desc: 'Revenue, COGS, gross margin, and operating profit analysis' },
  { icon: '🔄', color: 'rgba(6,182,212,0.1)', label: 'Reorder Report', desc: 'Items below reorder level with suggested quantities and vendor details' },
  { icon: '🚚', color: 'rgba(239,68,68,0.1)', label: 'Delivery Performance', desc: 'Shipment status, on-time delivery rate, and carrier performance' },
]

export default function ReportsPage() {
  const [tab, setTab] = useState('Overview')
  const chart1Ref = useRef(null)
  const chart2Ref = useRef(null)
  const c1 = useRef(null)
  const c2 = useRef(null)

  useEffect(() => {
    if (chart1Ref.current) {
      c1.current?.destroy()
      c1.current = new Chart(chart1Ref.current, {
        type: 'bar',
        data: { labels: ['Aug','Sep','Oct','Nov','Dec','Jan'],
          datasets: [
            { label: 'Sales', data: [71,84,63,89,76,87], backgroundColor: 'rgba(79,127,255,0.5)', borderColor: '#4f7fff', borderWidth: 1, borderRadius: 4 },
            { label: 'Purchase', data: [45,62,48,71,54,64], backgroundColor: 'rgba(168,85,247,0.5)', borderColor: '#a855f7', borderWidth: 1, borderRadius: 4 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { color: '#2a345055' }, ticks: { color: '#5a6180' } }, y: { grid: { color: '#2a345055' }, ticks: { color: '#5a6180' } } } }
      })
    }
    if (chart2Ref.current) {
      c2.current?.destroy()
      c2.current = new Chart(chart2Ref.current, {
        type: 'bar', indexAxis: 'y',
        data: { labels: ['Safety Helmet','Industrial Pump','Blue Widget','Digital Caliper','LED Strip'],
          datasets: [{ label: 'Units', data: [289,67,142,45,78], backgroundColor: ['#4f7fff','#22c55e','#a855f7','#f59e0b','#06b6d4'], borderRadius: 4 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { color: '#2a345055' }, ticks: { color: '#5a6180' } }, y: { ticks: { color: '#8b92a8', font: { size: 11 } } } } }
      })
    }
    return () => { c1.current?.destroy(); c2.current?.destroy() }
  }, [tab])

  return (
    <div>
      <div style={{ display:'flex', borderBottom:'1px solid var(--border)', marginBottom:20 }}>
        {['Overview','Sales Report','Inventory Valuation','P&L'].map(t => (
          <div key={t} onClick={() => setTab(t)} style={{ padding:'10px 16px', cursor:'pointer', fontSize:13.5, color: tab===t ? 'var(--accent)' : 'var(--text3)', borderBottom: tab===t ? '2px solid var(--accent)' : '2px solid transparent', marginBottom:-1, fontWeight: tab===t ? 500 : 400, transition:'all 0.15s' }}>{t}</div>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:20 }}>
        <KPICard label="Total Inventory Value" value="₹2.14Cr" change="Across all warehouses" changeType="neutral" color="blue" />
        <KPICard label="Gross Profit (MTD)" value="₹23.4L" change="↑ 18.7% margin" changeType="up" color="green" />
        <KPICard label="Total COGS (MTD)" value="₹64.0L" change="Jan 2024" changeType="neutral" color="amber" />
        <KPICard label="Dead Stock Value" value="₹8.5L" change="12 slow-moving items" changeType="down" color="red" />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:14, marginBottom:20 }}>
        <div className="card" style={{ padding:18 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
            <div style={{ fontWeight:600 }}>Sales vs Purchase Trend</div>
            <div style={{ display:'flex', gap:12, fontSize:12, color:'var(--text3)' }}>
              <span style={{ display:'flex', alignItems:'center', gap:4 }}><span style={{ width:10, height:10, borderRadius:2, background:'#4f7fff' }}></span> Sales</span>
              <span style={{ display:'flex', alignItems:'center', gap:4 }}><span style={{ width:10, height:10, borderRadius:2, background:'#a855f7' }}></span> Purchase</span>
            </div>
            <button className="btn btn-ghost" style={{ fontSize:12, padding:'5px 10px' }} onClick={() => alert('Exporting as PDF...\nIncluding charts, GST summary, and tables.')}>Export PDF</button>
          </div>
          <div style={{ position:'relative', height:220 }}>
            <canvas ref={chart1Ref} role="img" aria-label="Sales vs purchase bar chart">Monthly sales vs purchase comparison.</canvas>
          </div>
        </div>
        <div className="card" style={{ padding:18 }}>
          <div style={{ fontWeight:600, marginBottom:16 }}>Top Selling Items</div>
          <div style={{ position:'relative', height:220 }}>
            <canvas ref={chart2Ref} role="img" aria-label="Top selling items horizontal bar chart">Top 5 selling items by units.</canvas>
          </div>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14 }}>
        {REPORTS.map(r => (
          <div key={r.label} className="card" style={{ padding:18, cursor:'pointer', transition:'all 0.15s' }} onMouseEnter={e=>e.currentTarget.style.borderColor='var(--accent)'} onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border)'} onClick={() => alert(`Opening: ${r.label}\n\nDate Range: This Month\nExport: CSV, PDF, Excel\n\n[Report rendering...]`)}>
            <div style={{ width:40, height:40, borderRadius:10, background:r.color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, marginBottom:12 }}>{r.icon}</div>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:4 }}>{r.label}</div>
            <div style={{ fontSize:12, color:'var(--text3)', lineHeight:1.5 }}>{r.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
