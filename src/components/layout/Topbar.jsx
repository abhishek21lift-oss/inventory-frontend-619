import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const PAGE_TITLES = {
  '/dashboard': 'Dashboard', '/items': 'Items & Products', '/warehouses': 'Warehouses',
  '/sales': 'Sales Orders', '/customers': 'Customers', '/purchase': 'Purchase Orders',
  '/vendors': 'Vendors', '/reports': 'Reports & Analytics', '/settings': 'Settings'
}
const PAGE_ACTIONS = {
  '/items': '+ Add Item', '/sales': '+ New Order', '/purchase': '+ New PO',
  '/customers': '+ Add Customer', '/vendors': '+ Add Vendor', '/warehouses': '+ Add Warehouse',
  '/reports': 'Export', '/dashboard': 'New Item'
}

export default function Topbar() {
  const location = useLocation()
  const [search, setSearch] = useState('')
  const title = PAGE_TITLES[location.pathname] || '619 Inventory'
  const action = PAGE_ACTIONS[location.pathname]

  return (
    <div style={{ height: 52, background: 'var(--bg2)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', padding: '0 20px', gap: 12, flexShrink: 0 }}>
      <div style={{ fontSize: 16, fontWeight: 600, flex: 1, color: 'var(--text)' }}>{title}</div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 12px', width: 260 }}>
        <span style={{ color: 'var(--text3)', fontSize: 12, fontWeight: 700 }}>Q</span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search items, orders, customers..."
          style={{ background: 'none', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 13, width: '100%', fontFamily: 'inherit' }} />
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--bg3)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative', color: 'var(--text2)', fontSize: 16, fontWeight: 700 }}
          onClick={() => alert('Notifications:\n- Stock low: Blue Widget (12 units)\n- PO-2024-089 approved\n- Shipment SHP-004 delivered')}>
          !
          <div style={{ position: 'absolute', top: 6, right: 6, width: 7, height: 7, background: 'var(--red)', borderRadius: '50%', border: '1.5px solid var(--bg2)' }}></div>
        </div>
        {action && (
          <button className="btn btn-primary" onClick={() => alert(`Opening: ${action}`)}>
            + {action.replace('+ ', '')}
          </button>
        )}
      </div>
    </div>
  )
}
