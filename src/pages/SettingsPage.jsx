import React, { useState } from 'react'
import { getInitials } from '../utils/helpers'

const USERS = [
  { name: 'Admin User', role: 'Super Admin', access: 'Full Access', color: '#ef4444' },
  { name: 'Store Manager', role: 'Manager', access: 'Inventory + Orders', color: '#f59e0b' },
  { name: 'Sales Rep', role: 'Staff', access: 'Sales Only', color: '#4f7fff' },
  { name: 'Warehouse Staff', role: 'Staff', access: 'Warehouse Only', color: '#22c55e' },
]
const INTEGRATIONS = [
  { name: 'Shopify', status: 'Connected', color: '#22c55e' },
  { name: 'Amazon Seller Central', status: 'Connect', color: '#f59e0b' },
  { name: 'Shiprocket', status: 'Connected', color: '#22c55e' },
  { name: 'Razorpay', status: 'Connected', color: '#22c55e' },
  { name: 'Tally ERP', status: 'Connect', color: '#f59e0b' },
  { name: 'WooCommerce', status: 'Connect', color: '#f59e0b' },
]
const AUTOMATION = [
  { title: 'Auto Reorder Alert', desc: 'Trigger email when stock falls below reorder level', enabled: true },
  { title: 'PO Auto-Approval', desc: 'Automatically approve POs under ₹50,000', enabled: false },
  { title: 'Daily Stock Report', desc: 'Send daily inventory summary at 8:00 AM', enabled: true },
  { title: 'Payment Reminder', desc: 'Send reminders for overdue invoices after 7 days', enabled: true },
]

export default function SettingsPage() {
  const [tab, setTab] = useState('Company')
  const [automations, setAutomations] = useState(AUTOMATION)
  const [company, setCompany] = useState({
    name: '619 Fitness Studio Pvt Ltd', gstin: '09AABCU9603R1ZX', pan: 'AABCU9603R',
    address: 'Lucknow, Uttar Pradesh - 226001', phone: '+91 98765 43210',
    email: 'admin@619inventory.com', fy: 'April – March', currency: 'INR (₹)', timezone: 'Asia/Kolkata'
  })

  return (
    <div>
      <div style={{ display:'flex', borderBottom:'1px solid var(--border)', marginBottom:20 }}>
        {['Company','Users & Roles','Integrations','Automation','Notifications'].map(t => (
          <div key={t} onClick={() => setTab(t)} style={{ padding:'10px 16px', cursor:'pointer', fontSize:13.5, color: tab===t ? 'var(--accent)' : 'var(--text3)', borderBottom: tab===t ? '2px solid var(--accent)' : '2px solid transparent', marginBottom:-1, fontWeight: tab===t ? 500 : 400 }}>{t}</div>
        ))}
      </div>

      {tab === 'Company' && (
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:600, marginBottom:16 }}>Company Information</div>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {Object.entries(company).map(([k,v]) => (
                <div key={k}>
                  <label className="form-label" style={{ textTransform:'capitalize' }}>{k.replace(/([A-Z])/g,' $1')}</label>
                  <input className="form-input" value={v} onChange={e=>setCompany({...company,[k]:e.target.value})} />
                </div>
              ))}
              <button className="btn btn-primary" style={{ width:'fit-content', marginTop:4 }} onClick={() => alert('✓ Company settings saved!')}>Save Changes</button>
            </div>
          </div>
          <div>
            <div className="card" style={{ padding:20, marginBottom:14 }}>
              <div style={{ fontWeight:600, marginBottom:12 }}>Invoice Settings</div>
              {[['Invoice Prefix','INV'],['PO Prefix','PO'],['Default Due Days','30'],['Invoice Notes','Thank you for your business!']].map(([l,v]) => (
                <div key={l} style={{ marginBottom:10 }}>
                  <label className="form-label">{l}</label>
                  <input className="form-input" defaultValue={v} />
                </div>
              ))}
              <button className="btn btn-ghost" style={{ fontSize:12, marginTop:8 }}>Preview Invoice Template</button>
            </div>
          </div>
        </div>
      )}

      {tab === 'Users & Roles' && (
        <div className="card" style={{ padding:20 }}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:16 }}>
            <div style={{ fontWeight:600 }}>Team Members & Roles</div>
            <button className="btn btn-primary" style={{ fontSize:12 }} onClick={() => alert('Invite new user modal...')}>+ Invite User</button>
          </div>
          {USERS.map(u => (
            <div key={u.name} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 0', borderBottom:'1px solid var(--border)' }}>
              <div style={{ width:36, height:36, borderRadius:'50%', background:`${u.color}20`, border:`1px solid ${u.color}40`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:600, color:u.color }}>{getInitials(u.name)}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:500, fontSize:13 }}>{u.name}</div>
                <div style={{ fontSize:11.5, color:'var(--text3)' }}>{u.access}</div>
              </div>
              <span className={`badge badge-${u.role==='Super Admin'?'red':u.role==='Manager'?'amber':'blue'}`}>{u.role}</span>
              <button className="btn btn-ghost" style={{ padding:'4px 8px', fontSize:11 }}>Edit</button>
            </div>
          ))}
          <div style={{ marginTop:16, background:'var(--bg3)', borderRadius:8, padding:14 }}>
            <div style={{ fontWeight:600, fontSize:13, marginBottom:10 }}>Role Permissions</div>
            {[['Module','Admin','Manager','Staff'],['Dashboard','✓','✓','✓'],['Items','✓','✓','View'],['Sales Orders','✓','✓','View'],['Purchase Orders','✓','✓','—'],['Reports','✓','View','—'],['Settings','✓','—','—']].map(([label,...perms], i) => (
              <div key={label} style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', fontSize:12, padding:'6px 0', borderBottom: i>0 ? '1px solid var(--border)' : 'none', color: i===0 ? 'var(--text3)' : 'var(--text2)', fontWeight: i===0 ? 600 : 400 }}>
                <span>{label}</span>
                {perms.map((p,j) => <span key={j} style={{ textAlign:'center', color: p==='✓'?'var(--green)':p==='—'?'var(--text3)':'' }}>{p}</span>)}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'Integrations' && (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:14 }}>
          {INTEGRATIONS.map(i => (
            <div key={i.name} className="card" style={{ padding:16, display:'flex', alignItems:'center', gap:12 }}>
              <div style={{ width:40, height:40, borderRadius:8, background:'var(--bg3)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>🔌</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:500, fontSize:13 }}>{i.name}</div>
                <div style={{ fontSize:11.5, color: i.status==='Connected'?'var(--green)':'var(--text3)' }}>{i.status==='Connected'?'● Connected':'○ Not connected'}</div>
              </div>
              <button className="btn btn-ghost" style={{ padding:'5px 12px', fontSize:12, color: i.color, borderColor:`${i.color}40` }} onClick={() => alert(`${i.name}: ${i.status==='Connected'?'Managing connection settings...':'Enter API credentials to connect.'}`)}>{i.status}</button>
            </div>
          ))}
        </div>
      )}

      {tab === 'Automation' && (
        <div className="card" style={{ padding:20 }}>
          <div style={{ fontWeight:600, marginBottom:16 }}>Workflow Automations</div>
          {automations.map((a, i) => (
            <div key={a.title} style={{ display:'flex', alignItems:'center', gap:12, padding:'14px 0', borderBottom:'1px solid var(--border)' }}>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:500, fontSize:13 }}>{a.title}</div>
                <div style={{ fontSize:12, color:'var(--text3)', marginTop:2 }}>{a.desc}</div>
              </div>
              <div style={{ position:'relative', width:42, height:24, background: a.enabled?'var(--accent)':'var(--bg4)', borderRadius:12, cursor:'pointer', transition:'background 0.2s', border:`1px solid ${a.enabled?'var(--accent2)':'var(--border2)'}` }}
                onClick={() => setAutomations(automations.map((x,j) => j===i?{...x,enabled:!x.enabled}:x))}>
                <div style={{ position:'absolute', top:3, left: a.enabled?20:3, width:16, height:16, background:'#fff', borderRadius:'50%', transition:'left 0.2s' }}></div>
              </div>
            </div>
          ))}
          <button className="btn btn-primary" style={{ marginTop:16 }} onClick={() => alert('+ Create new automation rule...\n\nTrigger: [Stock Level / New Order / Date]\nCondition: [Below threshold / Equals / Greater than]\nAction: [Send Email / Create PO / Notify User]')}>+ Add Automation Rule</button>
        </div>
      )}

      {tab === 'Notifications' && (
        <div className="card" style={{ padding:20 }}>
          <div style={{ fontWeight:600, marginBottom:16 }}>Notification Preferences</div>
          {[['Low stock alert email','email','enabled'],['New order received','email','enabled'],['Payment received','email','enabled'],['PO approval required','email','enabled'],['Shipment delayed','email','disabled'],['Daily inventory report','email','enabled'],['System updates','in-app','disabled']].map(([t,type,s]) => (
            <div key={t} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 0', borderBottom:'1px solid var(--border)' }}>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:500 }}>{t}</div>
                <div style={{ fontSize:11.5, color:'var(--text3)' }}>via {type}</div>
              </div>
              <span style={{ fontSize:11.5, color:s==='enabled'?'var(--green)':'var(--text3)' }}>{s==='enabled'?'● On':'○ Off'}</span>
              <input type="checkbox" defaultChecked={s==='enabled'} style={{ accentColor:'var(--accent)' }} />
            </div>
          ))}
          <div style={{ marginTop:16 }}>
            <label className="form-label">Notification Email</label>
            <input className="form-input" defaultValue="admin@619inventory.com" style={{ maxWidth:320 }} />
          </div>
          <button className="btn btn-primary" style={{ marginTop:12 }} onClick={() => alert('✓ Notification settings saved!')}>Save Preferences</button>
        </div>
      )}
    </div>
  )
}
