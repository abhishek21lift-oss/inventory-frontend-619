import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { getInitials } from '../../utils/helpers'

const NAV = [
  { section: 'Overview', items: [{ to: '/dashboard', label: 'Dashboard', icon: 'DB' }] },
  { section: 'Inventory', items: [
    { to: '/items', label: 'Items & Products', icon: 'IT', badge: null },
    { to: '/warehouses', label: 'Warehouses', icon: 'WH' },
  ]},
  { section: 'Sales', items: [
    { to: '/sales', label: 'Sales Orders', icon: 'SO', badge: '8' },
    { to: '/customers', label: 'Customers', icon: 'CU' },
  ]},
  { section: 'Purchasing', items: [
    { to: '/purchase', label: 'Purchase Orders', icon: 'PO' },
    { to: '/vendors', label: 'Vendors', icon: 'VE' },
  ]},
  { section: 'Operations', items: [
    { to: '/reports', label: 'Reports', icon: 'RP' },
    { to: '/settings', label: 'Settings', icon: 'ST' },
  ]},
]

export default function Sidebar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  return (
    <nav style={{ width: 220, minWidth: 220, background: 'var(--bg2)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ padding: '18px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 32, height: 32, background: 'var(--accent)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, color: '#fff', letterSpacing: '-0.5px', flexShrink: 0 }}>619</div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text)' }}>INVENTORY</div>
          <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: 1, fontWeight: 500, textTransform: 'uppercase' }}>v2.0 Pro</div>
        </div>
      </div>

      <div style={{ overflowY: 'auto', flex: 1, paddingBottom: 8 }}>
        {NAV.map(group => (
          <div key={group.section}>
            <div style={{ padding: '12px 16px 4px', fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600 }}>{group.section}</div>
            {group.items.map(item => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
                style={{ textDecoration: 'none' }}>
                <span style={{ fontSize: 10, width: 20, textAlign: 'center', flexShrink: 0, fontWeight: 700, letterSpacing: 0 }}>{item.icon}</span>
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badge && <span style={{ background: 'var(--red)', color: '#fff', borderRadius: 20, fontSize: 10, padding: '1px 6px', fontWeight: 600 }}>{item.badge}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      <div style={{ padding: '12px 10px', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 8, borderRadius: 8, cursor: 'pointer' }}
          onClick={() => { if (confirm('Log out?')) { logout(); navigate('/login') } }}>
          <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg,var(--accent),var(--purple))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, color: '#fff', flexShrink: 0 }}>
            {getInitials(user?.name || 'Admin User')}
          </div>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text)' }}>{user?.name || 'Admin User'}</div>
            <div style={{ fontSize: 11, color: 'var(--text3)' }}>{user?.role || 'Super Admin'}</div>
          </div>
        </div>
      </div>
    </nav>
  )
}
