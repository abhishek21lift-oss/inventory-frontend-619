import React, { useState } from 'react'
import { mockVendors } from '../data/mockData'
import { formatCurrency, getInitials } from '../utils/helpers'
import StatusBadge from '../components/shared/StatusBadge'
import Modal from '../components/shared/Modal.jsx'
import FormField, { Input, Select, Textarea } from '../components/shared/FormField'

export default function VendorsPage() {
  const [vendors, setVendors] = useState(mockVendors)
  const [modal, setModal] = useState(false)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({})

  const filtered = vendors.filter(v => v.name.toLowerCase().includes(search.toLowerCase()))

  const handleSave = () => {
    const newVendor = { ...form, id: `VEN-00${vendors.length+1}`, orders: 0, spent: 0, status: 'Active' }
    setVendors([...vendors, newVendor])
    setModal(false)
    alert(`✓ Vendor "${form.name}" added successfully!`)
  }

  return (
    <div>
      <div className="card" style={{ overflow:'hidden' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 18px', borderBottom:'1px solid var(--border)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:8, padding:'7px 12px', width:260 }}>
            <span style={{ color:'var(--text3)', fontSize:12 }}>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search vendors..." style={{ background:'none', border:'none', outline:'none', color:'var(--text)', fontSize:13, width:'100%', fontFamily:'inherit' }} />
          </div>
          <button className="btn btn-primary" onClick={() => { setForm({ paymentTerms:'Net 30' }); setModal(true) }}>+ Add Vendor</button>
        </div>

        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead><tr>
            <th className="table-head">Vendor</th><th className="table-head">Contact</th>
            <th className="table-head">City</th><th className="table-head">POs</th>
            <th className="table-head">Total Spent</th><th className="table-head">Terms</th>
            <th className="table-head">Status</th><th className="table-head">Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map(v => (
              <tr key={v.id} className="table-row">
                <td className="table-cell">
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <div style={{ width:30, height:30, borderRadius:6, background:'rgba(245,158,11,0.12)', border:'1px solid rgba(245,158,11,0.3)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, fontWeight:600, color:'var(--amber)', flexShrink:0 }}>{getInitials(v.name)}</div>
                    <div style={{ fontWeight:500 }}>{v.name}</div>
                  </div>
                </td>
                <td className="table-cell">
                  <div style={{ fontSize:12.5, color:'var(--text2)' }}>{v.email}</div>
                  <div style={{ fontSize:11, color:'var(--text3)' }}>{v.phone}</div>
                </td>
                <td className="table-cell" style={{ fontSize:12.5, color:'var(--text2)' }}>{v.city}</td>
                <td className="table-cell" style={{ fontFamily:'monospace' }}>{v.orders}</td>
                <td className="table-cell" style={{ fontFamily:'monospace', fontSize:12 }}>{formatCurrency(v.spent)}</td>
                <td className="table-cell" style={{ fontSize:12.5, color:'var(--text2)' }}>{v.paymentTerms}</td>
                <td className="table-cell"><StatusBadge status={v.status} /></td>
                <td className="table-cell" onClick={e => e.stopPropagation()}>
                  <div style={{ display:'flex', gap:6 }}>
                    <button className="btn btn-ghost" style={{ padding:'4px 8px', fontSize:11 }}>Edit</button>
                    <button className="btn btn-ghost" style={{ padding:'4px 8px', fontSize:11 }} onClick={() => alert(`Creating PO for ${v.name}...`)}>New PO</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Add New Vendor"
        footer={<><button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Save Vendor</button></>}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          <div style={{ gridColumn:'span 2' }}><FormField label="Vendor / Company Name" required><Input placeholder="e.g. Steel Corp India" value={form.name||''} onChange={e=>setForm({...form,name:e.target.value})} /></FormField></div>
          <FormField label="Email"><Input type="email" placeholder="procurement@vendor.com" value={form.email||''} onChange={e=>setForm({...form,email:e.target.value})} /></FormField>
          <FormField label="Phone"><Input placeholder="+91 98765 43210" value={form.phone||''} onChange={e=>setForm({...form,phone:e.target.value})} /></FormField>
          <FormField label="GSTIN"><Input placeholder="27AABCS1429B1ZF" value={form.gstin||''} onChange={e=>setForm({...form,gstin:e.target.value})} /></FormField>
          <FormField label="Payment Terms"><Select options={['Net 30','Net 15','Advance','Net 60']} value={form.paymentTerms||'Net 30'} onChange={e=>setForm({...form,paymentTerms:e.target.value})} /></FormField>
          <FormField label="City"><Input placeholder="Mumbai" value={form.city||''} onChange={e=>setForm({...form,city:e.target.value})} /></FormField>
          <FormField label="State"><Select options={['Maharashtra','Delhi','Karnataka','Tamil Nadu','Uttar Pradesh','Gujarat']} value={form.state||'Maharashtra'} onChange={e=>setForm({...form,state:e.target.value})} /></FormField>
          <div style={{ gridColumn:'span 2' }}><FormField label="Address"><Textarea placeholder="Full vendor address..." value={form.address||''} onChange={e=>setForm({...form,address:e.target.value})} /></FormField></div>
        </div>
      </Modal>
    </div>
  )
}
