import React, { useState } from 'react'
import { mockWarehouses } from '../data/mockData'
import Modal from '../components/shared/Modal.jsx'
import FormField, { Input, Select, Textarea } from '../components/shared/FormField'

export default function WarehousesPage() {
  const [warehouses, setWarehouses] = useState(mockWarehouses)
  const [selected, setSelected] = useState(null)
  const [modal, setModal] = useState(false)
  const [transferModal, setTransferModal] = useState(false)
  const [form, setForm] = useState({})

  const handleSave = () => {
    const newWH = { ...form, id: `WH-00${warehouses.length+1}`, used: 0, items: 0, status: 'Active', capacity: Number(form.capacity||5000) }
    setWarehouses([...warehouses, newWH])
    setModal(false)
    alert(`✓ Warehouse "${form.name}" created successfully!`)
  }

  return (
    <div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:16 }}>
        {[['Total Warehouses', warehouses.length, 'var(--text)'], ['Total SKUs', '332', 'var(--accent)'], ['Avg. Utilization', '73%', 'var(--green)']].map(([l,v,c]) => (
          <div key={l} style={{ background:'var(--bg3)', borderRadius:8, padding:12, textAlign:'center' }}>
            <div style={{ fontSize:22, fontWeight:600, fontFamily:'monospace', color:c }}>{v}</div>
            <div style={{ fontSize:11, color:'var(--text3)', marginTop:2 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:14 }}>
        <button className="btn btn-primary" onClick={() => { setForm({}); setModal(true) }}>+ Add Warehouse</button>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:14, marginBottom:20 }}>
        {warehouses.map(wh => {
          const pct = Math.round((wh.used/wh.capacity)*100)
          const color = pct>80?'#ef4444':pct>60?'#f59e0b':'#22c55e'
          return (
            <div key={wh.id} className="card" style={{ padding:18, cursor:'pointer', borderColor: selected===wh.id ? 'var(--accent)' : '', transition:'all 0.15s' }} onClick={() => setSelected(selected===wh.id?null:wh.id)}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
                <div>
                  <div style={{ fontWeight:600, fontSize:14 }}>{wh.name}</div>
                  <div style={{ fontSize:12, color:'var(--text3)', marginTop:2 }}>📍 {wh.location}</div>
                </div>
                <span style={{ fontSize:11, fontWeight:600, padding:'3px 8px', borderRadius:4, background: pct>80?'var(--red-bg)':pct>60?'var(--amber-bg)':'var(--green-bg)', color: color }}>{pct}% used</span>
              </div>
              <div style={{ height:4, background:'var(--bg4)', borderRadius:2, marginBottom:8, overflow:'hidden' }}>
                <div style={{ width:`${pct}%`, height:'100%', background:color, borderRadius:2 }}></div>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, color:'var(--text3)' }}>
                <span>{wh.used.toLocaleString('en-IN')} / {wh.capacity.toLocaleString('en-IN')} units</span>
                <span>{wh.items} SKUs</span>
              </div>
              <div style={{ marginTop:12, paddingTop:12, borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', fontSize:12 }}>
                <span style={{ color:'var(--text3)' }}>Manager: <span style={{ color:'var(--text2)' }}>{wh.manager}</span></span>
                <span style={{ color:'var(--text3)' }}>{wh.phone}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Stock Transfer Table */}
      <div className="card" style={{ overflow:'hidden' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 18px', borderBottom:'1px solid var(--border)' }}>
          <div style={{ fontWeight:600 }}>Stock Transfers</div>
          <button className="btn btn-primary" style={{ fontSize:12 }} onClick={() => setTransferModal(true)}>+ New Transfer</button>
        </div>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead><tr>
            <th className="table-head">Transfer ID</th><th className="table-head">From</th>
            <th className="table-head">To</th><th className="table-head">Items</th>
            <th className="table-head">Qty</th><th className="table-head">Date</th>
            <th className="table-head">Status</th>
          </tr></thead>
          <tbody>
            {[
              { id:'TRF-001', from:'Mumbai WH', to:'Delhi WH', item:'Steel Bracket', qty:'50 pcs', date:'Jan 25', status:'Completed' },
              { id:'TRF-002', from:'Pune WH', to:'Mumbai WH', item:'Safety Helmet', qty:'30 pcs', date:'Jan 24', status:'In Transit' },
              { id:'TRF-003', from:'Delhi WH', to:'Chennai WH', item:'PVC Pipe', qty:'100 mtr', date:'Jan 23', status:'Pending' },
            ].map(t => (
              <tr key={t.id} className="table-row">
                <td className="table-cell" style={{ fontFamily:'monospace', color:'var(--accent)', fontSize:12 }}>{t.id}</td>
                <td className="table-cell" style={{ fontSize:12.5 }}>{t.from}</td>
                <td className="table-cell" style={{ fontSize:12.5 }}>{t.to}</td>
                <td className="table-cell" style={{ fontSize:12.5 }}>{t.item}</td>
                <td className="table-cell" style={{ fontFamily:'monospace', fontSize:12 }}>{t.qty}</td>
                <td className="table-cell" style={{ fontSize:12, color:'var(--text2)' }}>{t.date}</td>
                <td className="table-cell">
                  <span className={`badge badge-${t.status==='Completed'?'green':t.status==='In Transit'?'blue':'amber'}`}>{t.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Add Warehouse"
        footer={<><button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Save Warehouse</button></>}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          <FormField label="Warehouse Name" required><Input placeholder="e.g. Kolkata WH" value={form.name||''} onChange={e=>setForm({...form,name:e.target.value})} /></FormField>
          <FormField label="Warehouse Code"><Input placeholder="KOL" value={form.code||''} onChange={e=>setForm({...form,code:e.target.value})} /></FormField>
          <div style={{ gridColumn:'span 2' }}><FormField label="Full Address"><Textarea placeholder="Complete warehouse address..." value={form.address||''} onChange={e=>setForm({...form,address:e.target.value})} /></FormField></div>
          <FormField label="Total Capacity (units)"><Input type="number" placeholder="5000" value={form.capacity||''} onChange={e=>setForm({...form,capacity:e.target.value})} /></FormField>
          <FormField label="Warehouse Manager"><Input placeholder="Manager name" value={form.manager||''} onChange={e=>setForm({...form,manager:e.target.value})} /></FormField>
          <FormField label="Manager Phone"><Input placeholder="+91 98765 43210" value={form.phone||''} onChange={e=>setForm({...form,phone:e.target.value})} /></FormField>
        </div>
      </Modal>

      <Modal open={transferModal} onClose={() => setTransferModal(false)} title="New Stock Transfer"
        footer={<><button className="btn btn-ghost" onClick={() => setTransferModal(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { setTransferModal(false); alert('✓ Transfer TRF-004 initiated!\nSource warehouse notified.\nETA: 1-2 business days') }}>Initiate Transfer</button></>}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          <FormField label="From Warehouse"><Select options={warehouses.map(w=>w.name)} /></FormField>
          <FormField label="To Warehouse"><Select options={warehouses.map(w=>w.name)} /></FormField>
          <FormField label="Transfer Date"><Input type="date" defaultValue={new Date().toISOString().split('T')[0]} /></FormField>
          <FormField label="Transfer Mode"><Select options={['Internal','3PL Courier','Own Vehicle']} /></FormField>
          <div style={{ gridColumn:'span 2' }}>
            <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:8, padding:12 }}>
              <div style={{ fontSize:12, fontWeight:600, color:'var(--text3)', marginBottom:10 }}>ITEMS TO TRANSFER</div>
              <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:8 }}>
                <Input placeholder="Select item..." />
                <Input type="number" placeholder="Qty" />
              </div>
              <button className="btn btn-ghost" style={{ fontSize:12, padding:'5px 10px', marginTop:8 }}>+ Add More Items</button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}
