import React, { useState } from 'react'
import { mockCustomers } from '../data/mockData'
import { formatCurrency, getInitials } from '../utils/helpers'
import StatusBadge from '../components/shared/StatusBadge'
import Modal from '../components/shared/Modal.jsx'
import FormField, { Input, Select, Textarea } from '../components/shared/FormField'

const STATES = ['Maharashtra','Delhi','Karnataka','Tamil Nadu','Uttar Pradesh','Gujarat','Rajasthan','Telangana','West Bengal','Madhya Pradesh']

export default function CustomersPage() {
  const [customers, setCustomers] = useState(mockCustomers)
  const [modal, setModal] = useState(false)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({})

  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()) || c.city.toLowerCase().includes(search.toLowerCase()))

  const handleSave = () => {
    const newCust = { ...form, id: `CUS-00${customers.length+1}`, orders: 0, spent: 0, status: 'Active' }
    setCustomers([...customers, newCust])
    setModal(false)
    alert(`✓ Customer "${form.name}" added successfully!`)
  }

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 16 }}>
        {[['Total Customers', customers.length, 'var(--text)'], ['Active', customers.filter(c=>c.status==='Active').length, 'var(--green)'], ['Total Revenue', '₹87L+', 'var(--accent)']].map(([l,v,c]) => (
          <div key={l} style={{ background:'var(--bg3)', borderRadius:8, padding:12, textAlign:'center' }}>
            <div style={{ fontSize:22, fontWeight:600, fontFamily:'monospace', color:c }}>{v}</div>
            <div style={{ fontSize:11, color:'var(--text3)', marginTop:2 }}>{l}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ overflow:'hidden' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 18px', borderBottom:'1px solid var(--border)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:8, padding:'7px 12px', width:260 }}>
            <span style={{ color:'var(--text3)', fontSize:12 }}>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search customers..." style={{ background:'none', border:'none', outline:'none', color:'var(--text)', fontSize:13, width:'100%', fontFamily:'inherit' }} />
          </div>
          <button className="btn btn-primary" onClick={() => { setForm({ state: 'Maharashtra', paymentTerms: 'Net 30' }); setModal(true) }}>+ Add Customer</button>
        </div>

        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead><tr>
            <th className="table-head">Customer</th><th className="table-head">Contact</th>
            <th className="table-head">City</th><th className="table-head">GSTIN</th>
            <th className="table-head">Orders</th><th className="table-head">Total Spent</th>
            <th className="table-head">Status</th><th className="table-head">Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id} className="table-row">
                <td className="table-cell">
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <div style={{ width:30, height:30, borderRadius:'50%', background:'linear-gradient(135deg,var(--accent),var(--purple))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, fontWeight:600, color:'#fff', flexShrink:0 }}>{getInitials(c.name)}</div>
                    <div style={{ fontWeight:500 }}>{c.name}</div>
                  </div>
                </td>
                <td className="table-cell">
                  <div style={{ fontSize:12.5, color:'var(--text2)' }}>{c.email}</div>
                  <div style={{ fontSize:11, color:'var(--text3)' }}>{c.phone}</div>
                </td>
                <td className="table-cell" style={{ fontSize:12.5, color:'var(--text2)' }}>{c.city}</td>
                <td className="table-cell" style={{ fontFamily:'monospace', fontSize:11, color:'var(--text3)' }}>{c.gstin}</td>
                <td className="table-cell" style={{ fontFamily:'monospace' }}>{c.orders}</td>
                <td className="table-cell" style={{ fontFamily:'monospace', fontSize:12 }}>{formatCurrency(c.spent)}</td>
                <td className="table-cell"><StatusBadge status={c.status} /></td>
                <td className="table-cell" onClick={e => e.stopPropagation()}>
                  <div style={{ display:'flex', gap:6 }}>
                    <button className="btn btn-ghost" style={{ padding:'4px 8px', fontSize:11 }} onClick={() => alert(`Customer: ${c.name}\nGSTIN: ${c.gstin}\nCredit Limit: ${formatCurrency(c.creditLimit)}\nPayment Terms: ${c.paymentTerms}`)}>View</button>
                    <button className="btn btn-ghost" style={{ padding:'4px 8px', fontSize:11 }}>Edit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Add New Customer"
        footer={<><button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Save Customer</button></>}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          <div style={{ gridColumn:'span 2' }}><FormField label="Customer / Company Name" required><Input placeholder="e.g. Rahul Industries Pvt Ltd" value={form.name||''} onChange={e=>setForm({...form,name:e.target.value})} /></FormField></div>
          <FormField label="Email"><Input type="email" placeholder="contact@company.com" value={form.email||''} onChange={e=>setForm({...form,email:e.target.value})} /></FormField>
          <FormField label="Phone"><Input placeholder="+91 98765 43210" value={form.phone||''} onChange={e=>setForm({...form,phone:e.target.value})} /></FormField>
          <FormField label="GSTIN"><Input placeholder="27AABCU9603R1ZX" value={form.gstin||''} onChange={e=>setForm({...form,gstin:e.target.value})} /></FormField>
          <FormField label="PAN"><Input placeholder="AABCU9603R" value={form.pan||''} onChange={e=>setForm({...form,pan:e.target.value})} /></FormField>
          <FormField label="City"><Input placeholder="Mumbai" value={form.city||''} onChange={e=>setForm({...form,city:e.target.value})} /></FormField>
          <FormField label="State"><Select options={STATES} value={form.state||'Maharashtra'} onChange={e=>setForm({...form,state:e.target.value})} /></FormField>
          <FormField label="Credit Limit (₹)"><Input type="number" placeholder="500000" value={form.creditLimit||''} onChange={e=>setForm({...form,creditLimit:e.target.value})} /></FormField>
          <FormField label="Payment Terms"><Select options={['Net 30','Net 15','Immediate','Net 60']} value={form.paymentTerms||'Net 30'} onChange={e=>setForm({...form,paymentTerms:e.target.value})} /></FormField>
          <div style={{ gridColumn:'span 2' }}><FormField label="Billing Address"><Textarea placeholder="Full billing address..." value={form.address||''} onChange={e=>setForm({...form,address:e.target.value})} /></FormField></div>
        </div>
      </Modal>
    </div>
  )
}
