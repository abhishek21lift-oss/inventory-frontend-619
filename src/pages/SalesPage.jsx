import React, { useState } from 'react'
import { mockSalesOrders, mockCustomers, mockItems } from '../data/mockData'
import { formatCurrency } from '../utils/helpers'
import StatusBadge from '../components/shared/StatusBadge'
import Modal from '../components/shared/Modal.jsx'
import FormField, { Input, Select, Textarea } from '../components/shared/FormField'

const FLOW_STEPS = ['Sales Order','Package','Shipment','Invoice','Payment']

export default function SalesPage() {
  const [orders, setOrders] = useState(mockSalesOrders)
  const [modal, setModal] = useState(false)
  const [filter, setFilter] = useState('all')
  const [form, setForm] = useState({ customer: '', date: new Date().toISOString().split('T')[0], paymentTerms: 'Net 30' })

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status.toLowerCase() === filter)

  const handleCreate = () => {
    const newOrder = { id: `SO-2024-00${orders.length+1}`, customer: form.customer||'New Customer', date: form.date, deliveryDate: form.deliveryDate, amount: 0, tax: 0, total: 0, status: 'Draft', items: 0, invoice: null, paymentStatus: 'Not Invoiced' }
    setOrders([newOrder, ...orders])
    setModal(false)
    alert(`✓ Sales Order ${newOrder.id} created!\n\nCustomer notified via email.\nInventory reserved.`)
  }

  return (
    <div>
      {/* Flow indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20, flexWrap: 'wrap' }}>
        {FLOW_STEPS.map((step, i) => (
          <React.Fragment key={step}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 20, fontSize: 12.5, fontWeight: 500, border: '1px solid var(--border)', cursor: 'pointer',
              background: i < 2 ? 'rgba(34,197,94,0.1)' : i === 2 ? 'var(--accent-glow)' : 'transparent',
              color: i < 2 ? 'var(--green)' : i === 2 ? 'var(--accent)' : 'var(--text3)',
              borderColor: i < 2 ? 'rgba(34,197,94,0.3)' : i === 2 ? 'rgba(79,127,255,0.3)' : 'var(--border)' }}>
              {i < 2 ? '✓' : i === 2 ? '●' : '○'} {step}
            </div>
            {i < FLOW_STEPS.length - 1 && <span style={{ color: 'var(--text3)', fontSize: 12 }}>→</span>}
          </React.Fragment>
        ))}
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', gap: 4 }}>
            {['all','draft','confirmed','shipped','delivered'].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{ padding: '5px 12px', borderRadius: 6, fontSize: 12.5, cursor: 'pointer', background: filter===f ? 'var(--accent-glow)' : 'transparent', color: filter===f ? 'var(--accent)' : 'var(--text2)', border: 'none', fontWeight: filter===f ? 500 : 400, textTransform: 'capitalize' }}>{f === 'all' ? `All (${orders.length})` : f}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => alert('Generating picklist PDF...')}>Picklist</button>
            <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => alert('Packing slip generated!')}>Pack Slip</button>
            <button className="btn btn-primary" style={{ fontSize: 12 }} onClick={() => setModal(true)}>+ New Order</button>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr>
            <th className="table-head">Order ID</th><th className="table-head">Customer</th>
            <th className="table-head">Date</th><th className="table-head">Items</th>
            <th className="table-head">Amount</th><th className="table-head">Invoice</th>
            <th className="table-head">Payment</th><th className="table-head">Status</th>
            <th className="table-head">Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id} className="table-row">
                <td className="table-cell" style={{ fontFamily:'monospace', color:'var(--accent)', fontSize:12 }}>{o.id}</td>
                <td className="table-cell" style={{ fontWeight:500 }}>{o.customer}</td>
                <td className="table-cell" style={{ fontSize:12.5, color:'var(--text2)' }}>{o.date}</td>
                <td className="table-cell" style={{ fontFamily:'monospace' }}>{o.items}</td>
                <td className="table-cell" style={{ fontFamily:'monospace', fontSize:12 }}>{formatCurrency(o.amount)}</td>
                <td className="table-cell" style={{ fontFamily:'monospace', fontSize:12, color: o.invoice ? 'var(--cyan)' : 'var(--text3)' }}>{o.invoice || '—'}</td>
                <td className="table-cell"><StatusBadge status={o.paymentStatus} /></td>
                <td className="table-cell"><StatusBadge status={o.status} /></td>
                <td className="table-cell" onClick={e => e.stopPropagation()}>
                  <div style={{ display:'flex', gap:6 }}>
                    <button className="btn btn-ghost" style={{ padding:'4px 8px', fontSize:11 }} onClick={() => alert(`SO: ${o.id}\nCustomer: ${o.customer}\nAmount: ${formatCurrency(o.total)}\nStatus: ${o.status}`)}>View</button>
                    {!o.invoice && o.status !== 'Draft' && <button className="btn btn-ghost" style={{ padding:'4px 8px', fontSize:11 }} onClick={() => alert(`Invoice created for ${o.id}`)}>Invoice</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="New Sales Order"
        footer={<><button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button><button className="btn btn-primary" onClick={handleCreate}>Create Order</button></>}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div style={{ gridColumn: 'span 2' }}>
            <FormField label="Customer" required>
              <Select options={[{ value: '', label: 'Select customer...' }, ...mockCustomers.map(c => ({ value: c.id, label: c.name }))]} onChange={e => setForm({...form, customer: e.target.options[e.target.selectedIndex].text})} />
            </FormField>
          </div>
          <FormField label="Order Date"><Input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} /></FormField>
          <FormField label="Delivery Date"><Input type="date" value={form.deliveryDate||''} onChange={e => setForm({...form, deliveryDate: e.target.value})} /></FormField>
          <FormField label="Payment Terms">
            <Select options={['Net 30','Net 15','Immediate','Net 60']} value={form.paymentTerms} onChange={e => setForm({...form, paymentTerms: e.target.value})} />
          </FormField>
          <FormField label="Sales Rep"><Input placeholder="Assign sales rep..." /></FormField>
          <div style={{ gridColumn: 'span 2' }}>
            <FormField label="Shipping Address"><Textarea placeholder="Enter delivery address..." /></FormField>
          </div>
          <div style={{ gridColumn: 'span 2' }}>
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text3)', marginBottom: 10 }}>LINE ITEMS</div>
              {[1, 2].map(i => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 8, marginBottom: 8 }}>
                  <Select options={[{ value: '', label: 'Select item...' }, ...mockItems.map(it => ({ value: it.id, label: it.name }))]} />
                  <Input type="number" placeholder="Qty" />
                  <Input type="number" placeholder="Rate (₹)" />
                  <Input placeholder="Total" readOnly style={{ color: 'var(--text3)' }} />
                </div>
              ))}
              <button className="btn btn-ghost" style={{ fontSize: 12, padding: '5px 10px' }}>+ Add Line</button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}
