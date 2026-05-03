import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';
import clsx from 'clsx';

const navItems = [
  { section: 'Overview', items: [
    { href: '/', label: 'Dashboard', icon: '▦' },
  ]},
  { section: 'Inventory', items: [
    { href: '/items', label: 'Items & Products', icon: '⬡', badge: null },
    { href: '/warehouses', label: 'Warehouses', icon: '🏭', badge: null },
  ]},
  { section: 'Sales', items: [
    { href: '/sales', label: 'Sales Orders', icon: '🛒', badge: 8 },
    { href: '/customers', label: 'Customers', icon: '👤' },
    { href: '/invoices', label: 'Invoices', icon: '🧾' },
    { href: '/shipments', label: 'Shipments', icon: '🚚' },
  ]},
  { section: 'Purchasing', items: [
    { href: '/purchase', label: 'Purchase Orders', icon: '📋' },
    { href: '/vendors', label: 'Vendors', icon: '🏢' },
    { href: '/bills', label: 'Bills', icon: '💳' },
  ]},
  { section: 'Finance', items: [
    { href: '/payments', label: 'Payments', icon: '💰' },
  ]},
  { section: 'Operations', items: [
    { href: '/reports', label: 'Reports', icon: '📊' },
    { href: '/audit', label: 'Audit Logs', icon: '📝', roles: ['super_admin', 'admin'] },
    { href: '/settings', label: 'Settings', icon: '⚙️', roles: ['super_admin', 'admin'] },
  ]},
];

export default function Sidebar() {
  const router = useRouter();
  const { user, logout, hasRole } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={clsx(
      'flex flex-col bg-[#161b27] border-r border-[#2a3450] transition-all duration-200 flex-shrink-0',
      collapsed ? 'w-14' : 'w-52'
    )}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-[#2a3450]">
        <div className="w-8 h-8 bg-[#4f7fff] rounded-lg flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
          619
        </div>
        {!collapsed && (
          <div>
            <div className="font-semibold text-sm text-[#e8eaf0]">INVENTORY</div>
            <div className="text-[10px] text-[#5a6180] uppercase tracking-widest">v2.0 Pro</div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(c => !c)}
          className="ml-auto text-[#5a6180] hover:text-[#8b92a8] transition-colors text-xs"
        >
          {collapsed ? '›' : '‹'}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-2 px-1.5">
        {navItems.map((section) => (
          <div key={section.section}>
            {!collapsed && (
              <div className="px-2 py-1.5 mt-2 text-[10px] font-semibold text-[#5a6180] uppercase tracking-widest">
                {section.section}
              </div>
            )}
            {section.items.map((item) => {
              if (item.roles && !hasRole(...item.roles)) return null;
              const active = router.pathname === item.href || (item.href !== '/' && router.pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    'flex items-center gap-2.5 px-2 py-2 rounded-lg mb-0.5 transition-all text-[13px]',
                    active
                      ? 'bg-[#4f7fff]/10 text-[#4f7fff] font-medium border border-[#4f7fff]/20'
                      : 'text-[#8b92a8] hover:bg-[#1e2538] hover:text-[#e8eaf0]'
                  )}
                >
                  <span className="text-base leading-none flex-shrink-0">{item.icon}</span>
                  {!collapsed && (
                    <>
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge && (
                        <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="border-t border-[#2a3450] p-2">
        <div className="flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-[#1e2538] cursor-pointer group">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#4f7fff] to-[#a855f7] flex items-center justify-center text-white text-[10px] font-semibold flex-shrink-0">
            {user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2) || 'AU'}
          </div>
          {!collapsed && (
            <>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-[#e8eaf0] truncate">{user?.name || 'Admin'}</div>
                <div className="text-[10px] text-[#5a6180] capitalize">{user?.role?.replace('_', ' ') || 'admin'}</div>
              </div>
              <button
                onClick={logout}
                className="opacity-0 group-hover:opacity-100 text-[#5a6180] hover:text-[#ef4444] text-xs transition-all"
                title="Logout"
              >
                ⏏
              </button>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
