import React, { useState } from 'react'
import { mockItems } from '../data/mockData'
import { formatCurrency, getStatusBadgeClass } from '../utils/helpers'
import StatusBadge from '../components/shared/StatusBadge'
import Modal from '../components/shared/Modal.jsx'
import FormField, { Input, Select, Textarea } from '../components/shared/FormField'

const CATEGORIES = ['Electronics','Hardware','Materials','Machinery','Safety','Tools','Plumbing']
const WAREHOUSES = ['Mumbai WH','Delhi WH','Pune WH','Chennai WH']
const UNITS = ['pcs','kg','mtr','set','roll','sheet','litre','box']
const GST_RATES = ['0','5','12','18','28']

export default function ItemsPage() {
  const [items, setItems] = useState(mockItems)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})

  const filtered = items.filter(i => {
    const matchSearch = i.name.toLowerCase().includes(search.toLowerCase()) || i.sku.toLowerCase().includes(search.toLowerCase()) || i.barcode.includes(search)
    const matchFilter = filter === 'all' || (filter === 'low' && i.status === 'Low Stock') || (filter === 'out' && i.status === 'Out of Stock')
    return matchSearch && matchFilter
  })

  const openAdd = () => { setEditing(null); setForm({ category: 'Electronics', unit: 'pcs', tax: '18', warehouse: 'Mumbai WH' }); setModal(true) }
  const openEdit = (item) => { setEditing(item); setForm({ ...item, tax: String(item.tax) }); setModal(true) }

  const handleSave = () => {
    if (editing) {
      setItems(items.map(i => i.id === editing.id ? { ...i, ...form, price: Number(form.price), tax: Number(form.tax), qty: Number(form.qty), reorder: Number(form.reorder) } : i))
    } else {
      const newItem = { ...form, id: `ITM-${String(items.length+1).padStart(3,'0')}`, price: Number(form.price||0), tax: Number(form.tax||18), qty: Number(form.qty||0), reorder: Number(form.reorder||0), status: Number(form.qty||0) === 0 ? 'Out of Stock' : Number(form.qty||0) <= Number(form.reorder||0) ? 'Low Stock' : 'In Stock', barcode: form.barcode || `890${Date.now()}` }
      setItems([...items, newItem])
    }
    setModal(false)
  }

  const handleDelete = (id) => { if (confirm('Delete this item?')) setItems(items.filter(i => i.id !== id)) }

  return (
    <div>
      {/* Alert */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 8, marginBottom: 14, background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)', color: 'var(--amber)', fontSize: 13 }}>
        <span>⚠</span>
        <strong>3 items</strong> are below reorder level. Review and reorder to avoid stockouts.
        <button className="btn btn-ghost" style={{ marginLeft: 'auto', padding: '3px 10px', fontSize: 11.5, color: 'var(--amber)', borderColor: 'rgba(245,158,11,0.4)' }} onClick={openAdd}>Reorder All</button>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: '7px 12px' }}>
          <span style={{ color: 'var(--text3)' }}>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, SKU, barcode..." style={{ background: 'none', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 13, width: '100%', fontFamily: 'inherit' }} />
        </div>
        <select className="form-input" style={{ width: 'auto' }}>
          <option value="">All Categories</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="form-input" style={{ width: 'auto' }}>
          <option value="">All Warehouses</option>
          {WAREHOUSES.map(w => <option key={w}>{w}</option>)}
        </select>
        <button className="btn btn-ghost" onClick={() => alert('Barcode scanner activated!\n\nSimulated: ITM-001 found — Blue Widget Pro')}>📷 Scan</button>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Item</button>
      </div>

      {/* Table */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', gap: 4 }}>
            {[['all','All Items'],['low','Low Stock'],['out','Out of Stock']].map(([f,l]) => (
              <button key={f} onClick={() => setFilter(f)} style={{ padding: '5px 12px', borderRadius: 6, fontSize: 12.5, cursor: 'pointer', background: filter===f ? 'var(--accent-glow)' : 'transparent', color: filter===f ? 'var(--accent)' : 'var(--text2)', border: 'none', fontWeight: filter===f ? 500 : 400 }}>{l}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => alert('Import CSV:\nFormat: SKU,Name,Qty,Price,Warehouse,Category\n\nSample template downloaded.')}>Import CSV</button>
            <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => alert('Exporting inventory to Excel...')}>Export</button>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr>
            <th className="table-head">Item Name</th><th className="table-head">SKU</th>
            <th className="table-head">Category</th><th className="table-head">Qty</th>
            <th className="table-head">Price (ex. GST)</th><th className="table-head">GST</th>
            <th className="table-head">Warehouse</th><th className="table-head">Status</th>
            <th className="table-head">Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map(item => {
              const pct = Math.min(100, Math.round((item.qty / (item.reorder*4))*100))
              const barColor = item.status==='Out of Stock'?'#ef4444':item.status==='Low Stock'?'#f59e0b':'#22c55e'
              return (
                <tr key={item.id} className="table-row">
                  <td className="table-cell">
                    <div style={{ fontWeight: 500 }}>{item.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace' }}>{item.barcode}</div>
                  </td>
                  <td className="table-cell" style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text2)' }}>{item.sku}</td>
                  <td className="table-cell" style={{ fontSize: 12.5, color: 'var(--text2)' }}>{item.category}</td>
                  <td className="table-cell">
                    <span style={{ fontFamily: 'monospace', color: barColor, fontWeight: 600 }}>{item.qty}</span>
                    <span style={{ fontSize: 11, color: 'var(--text3)' }}> {item.unit}</span>
                    <div style={{ width: 60, height: 3, background: 'var(--bg4)', borderRadius: 2, marginTop: 4, overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: barColor, borderRadius: 2 }}></div>
                    </div>
                  </td>
                  <td className="table-cell" style={{ fontFamily: 'monospace', fontSize: 12 }}>{formatCurrency(item.price)}</td>
                  <td className="table-cell"><span style={{ background: 'var(--cyan-bg)', color: 'var(--cyan)', fontSize: 10, fontWeight: 600, padding: '1px 6px', borderRadius: 4 }}>{item.tax}%</span></td>
                  <td className="table-cell" style={{ fontSize: 12.5 }}>{item.warehouse}</td>
                  <td className="table-cell"><StatusBadge status={item.status} /></td>
                  <td className="table-cell" onClick={e => e.stopPropagation()}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost" style={{ padding: '4px 8px', fontSize: 11 }} onClick={() => openEdit(item)}>Edit</button>
                      <button className="btn btn-ghost" style={{ padding: '4px 8px', fontSize: 11 }} onClick={() => alert(`Adjusting stock for ${item.name}\nCurrent: ${item.qty} ${item.unit}`)}>Adjust</button>
                      <button className="btn btn-danger" style={{ padding: '4px 8px', fontSize: 11 }} onClick={() => handleDelete(item.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '12px 14px', borderTop: '1px solid var(--border)', gap: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--text3)', marginRight: 8 }}>Showing {filtered.length} of {items.length} items</span>
          {[1,2,3].map(p => <button key={p} style={{ width: 30, height: 30, borderRadius: 6, border: '1px solid var(--border)', background: p===1?'var(--accent)':'transparent', color: p===1?'#fff':'var(--text2)', fontSize: 12, cursor: 'pointer' }}>{p}</button>)}
        </div>
      </div>

      {/* Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Edit Item' : 'Add New Item'}
        footer={<><button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Save Item</button></>}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <FormField label="Item Name" required className="col-span-2" style={{ gridColumn: 'span 2' }}>
            <Input placeholder="e.g. Blue Widget Pro" value={form.name||''} onChange={e => setForm({...form, name: e.target.value})} />
          </FormField>
          <FormField label="SKU"><Input placeholder="BWP-0001" value={form.sku||''} onChange={e => setForm({...form, sku: e.target.value})} /></FormField>
          <FormField label="Barcode / EAN"><Input placeholder="8901234567890" value={form.barcode||''} onChange={e => setForm({...form, barcode: e.target.value})} /></FormField>
          <FormField label="Category"><Select options={CATEGORIES} value={form.category||'Electronics'} onChange={e => setForm({...form, category: e.target.value})} /></FormField>
          <FormField label="Unit of Measure"><Select options={UNITS} value={form.unit||'pcs'} onChange={e => setForm({...form, unit: e.target.value})} /></FormField>
          <FormField label="Selling Price (₹)"><Input type="number" placeholder="0.00" value={form.price||''} onChange={e => setForm({...form, price: e.target.value})} /></FormField>
          <FormField label="Cost Price (₹)"><Input type="number" placeholder="0.00" value={form.costPrice||''} onChange={e => setForm({...form, costPrice: e.target.value})} /></FormField>
          <FormField label="GST Rate (%)"><Select options={GST_RATES.map(r => ({ value: r, label: `${r}%` }))} value={form.tax||'18'} onChange={e => setForm({...form, tax: e.target.value})} /></FormField>
          <FormField label="HSN Code"><Input placeholder="8471" value={form.hsn||''} onChange={e => setForm({...form, hsn: e.target.value})} /></FormField>
          <FormField label="Reorder Level"><Input type="number" placeholder="Min quantity to alert" value={form.reorder||''} onChange={e => setForm({...form, reorder: e.target.value})} /></FormField>
          <FormField label="Primary Warehouse"><Select options={WAREHOUSES} value={form.warehouse||'Mumbai WH'} onChange={e => setForm({...form, warehouse: e.target.value})} /></FormField>
          <FormField label="Opening Stock"><Input type="number" placeholder="0" value={form.qty||''} onChange={e => setForm({...form, qty: e.target.value})} /></FormField>
          <div style={{ gridColumn: 'span 2' }}>
            <FormField label="Description"><Textarea placeholder="Item description..." value={form.description||''} onChange={e => setForm({...form, description: e.target.value})} /></FormField>
          </div>
        </div>
      </Modal>
    </div>
  )
}
