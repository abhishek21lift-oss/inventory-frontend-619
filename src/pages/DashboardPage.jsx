import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Chart, registerables } from 'chart.js'
import { mockActivities, mockSalesOrders } from '../data/mockData'
import { formatCurrency } from '../utils/helpers'
import StatusBadge from '../components/shared/StatusBadge'
import KPICard from '../components/shared/KPICard'
Chart.register(...registerables)

export default function DashboardPage() {
  const navigate = useNavigate()
  const revenueRef = useRef(null)
  const catRef = useRef(null)
  const revenueChart = useRef(null)
  const catChart = useRef(null)

  useEffect(() => {
    if (revenueRef.current) {
      revenueChart.current?.destroy()
      revenueChart.current = new Chart(revenueRef.current, {
        data: {
          labels: ['Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan'],
          datasets: [
            { type: 'line', label: 'Revenue (L)', data: [52,67,71,84,63,89,76,87], borderColor: '#4f7fff', backgroundColor: 'rgba(79,127,255,0.1)', fill: true, tension: 0.4, pointBackgroundColor: '#4f7fff', pointRadius: 4, borderWidth: 2 },
            { type: 'bar', label: 'Orders', data: [89,102,118,134,97,145,121,134], backgroundColor: 'rgba(34,197,94,0.3)', borderColor: '#22c55e', borderWidth: 1, borderRadius: 4 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { color: '#2a345055' }, ticks: { color: '#5a6180' } }, y: { grid: { color: '#2a345055' }, ticks: { color: '#5a6180' } } } }
      })
    }
    if (catRef.current) {
      catChart.current?.destroy()
      catChart.current = new Chart(catRef.current, {
        type: 'doughnut',
        data: { labels: ['Electronics','Hardware','Materials','Machinery','Safety','Tools','Plumbing'],
          datasets: [{ data: [28,18,14,12,10,10,8], backgroundColor: ['#4f7fff','#22c55e','#a855f7','#f59e0b','#ef4444','#06b6d4','#8b92a8'], borderWidth: 0, hoverOffset: 4 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
      })
    }
    return () => { revenueChart.current?.destroy(); catChart.current?.destroy() }
  }, [])

  return (
    <div>
      {/* AI Insight */}
      <div style={{ background: 'linear-gradient(135deg,rgba(168,85,247,0.08),rgba(79,127,255,0.08))', border: '1px solid rgba(168,85,247,0.25)', borderRadius: 12, padding: '14px 16px', marginBottom: 20, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <span style={{ fontSize: 18, flexShrink: 0 }}>✦</span>
        <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.55 }}>
          <strong style={{ color: '#a855f7' }}>AI Insight:</strong> Safety Helmet Pro will exhaust stock in ~9 days based on current sales velocity. Recommend reordering 200 units from Safety First Ltd. Also, 3 items are below reorder level — bulk purchasing now could save 12% on freight.
        </div>
      </div>

      {/* KPI Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 20 }}>
        <KPICard label="Total Revenue (MTD)" value="₹87.4L" change="↑ 14.2% vs last month" changeType="up" color="blue" icon="₹" onClick={() => navigate('/reports')} />
        <KPICard label="Sales Orders" value="134" change="↑ 22 new this week" changeType="up" color="green" icon="📦" onClick={() => navigate('/sales')} />
        <KPICard label="Purchase Orders" value="47" change="12 pending approval" changeType="neutral" color="amber" icon="🚚" onClick={() => navigate('/purchase')} />
        <KPICard label="Low Stock Items" value="7" change="↓ Needs attention" changeType="down" color="red" icon="⚠" onClick={() => navigate('/items')} />
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14, marginBottom: 20 }}>
        <div className="card" style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Revenue & Order Trend</div>
              <div style={{ fontSize: 12, color: 'var(--text3)' }}>Last 8 months</div>
            </div>
          </div>
          <div style={{ position: 'relative', height: 200 }}>
            <canvas ref={revenueRef} role="img" aria-label="Revenue trend chart">Monthly revenue and order trend.</canvas>
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 10, fontSize: 12, color: 'var(--text3)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: '#4f7fff' }}></span> Revenue</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: '#22c55e' }}></span> Orders</span>
          </div>
        </div>
        <div className="card" style={{ padding: 18 }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Inventory by Category</div>
          <div style={{ position: 'relative', height: 200 }}>
            <canvas ref={catRef} role="img" aria-label="Category distribution chart">Inventory by category donut chart.</canvas>
          </div>
        </div>
      </div>

      {/* Recent Orders + Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 14 }}>
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontWeight: 600 }}>Recent Sales Orders</div>
            <button className="btn btn-ghost" style={{ fontSize: 12, padding: '5px 10px' }} onClick={() => navigate('/sales')}>View All</button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr>
              <th className="table-head">Order ID</th>
              <th className="table-head">Customer</th>
              <th className="table-head">Amount</th>
              <th className="table-head">Status</th>
            </tr></thead>
            <tbody>
              {mockSalesOrders.slice(0, 5).map(o => (
                <tr key={o.id} className="table-row" onClick={() => navigate('/sales')}>
                  <td className="table-cell" style={{ fontFamily: 'monospace', color: 'var(--accent)', fontSize: 12 }}>{o.id}</td>
                  <td className="table-cell">{o.customer}</td>
                  <td className="table-cell" style={{ fontFamily: 'monospace', fontSize: 12 }}>{formatCurrency(o.amount)}</td>
                  <td className="table-cell"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card" style={{ padding: 18 }}>
          <div style={{ fontWeight: 600, marginBottom: 12 }}>Activity Feed</div>
          {mockActivities.map(a => (
            <div key={a.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: a.color, marginTop: 4, flexShrink: 0 }}></div>
              <div>
                <div style={{ fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.4 }}>{a.text}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
