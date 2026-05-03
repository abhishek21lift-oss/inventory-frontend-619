import { useState } from 'react';
import { useRouter } from 'next/router';
import toast from 'react-hot-toast';
import { notificationsAPI } from '../../utils/api';

const pageTitles = {
  '/': 'Dashboard',
  '/items': 'Items & Products',
  '/warehouses': 'Warehouses',
  '/sales': 'Sales Orders',
  '/customers': 'Customers',
  '/invoices': 'Invoices',
  '/shipments': 'Shipments',
  '/purchase': 'Purchase Orders',
  '/vendors': 'Vendors',
  '/bills': 'Bills',
  '/payments': 'Payments',
  '/reports': 'Reports & Analytics',
  '/audit': 'Audit Logs',
  '/settings': 'Settings',
};

export default function Topbar({ onNewClick }) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  const title = pageTitles[router.pathname] || 'Dashboard';

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) {
      router.push(`/items?search=${encodeURIComponent(search)}`);
    }
  };

  return (
    <header className="h-13 bg-[#161b27] border-b border-[#2a3450] flex items-center px-5 gap-3 flex-shrink-0" style={{height:'52px'}}>
      <h1 className="text-[15px] font-semibold text-[#e8eaf0] flex-1">{title}</h1>

      {/* Search */}
      <div className="flex items-center gap-2 bg-[#1e2538] border border-[#2a3450] rounded-lg px-3 py-1.5 w-60">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" style={{color:'#5a6180',flexShrink:0}}>
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          placeholder="Search anything..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={handleSearch}
          className="bg-transparent border-none outline-none text-[#e8eaf0] text-xs w-full placeholder-[#5a6180]"
        />
        <span className="text-[10px] text-[#5a6180] bg-[#252d42] px-1.5 py-0.5 rounded">⌘K</span>
      </div>

      {/* Notification bell */}
      <div className="relative">
        <button
          onClick={() => setNotifOpen(n => !n)}
          className="w-8 h-8 rounded-lg bg-[#1e2538] border border-[#2a3450] flex items-center justify-center text-[#8b92a8] hover:text-[#e8eaf0] transition-colors relative"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M8 1.5A4.5 4.5 0 0 0 3.5 6v3L2 11h12l-1.5-2V6A4.5 4.5 0 0 0 8 1.5Z" stroke="currentColor" strokeWidth="1.3" fill="none"/>
            <path d="M6.5 13.5A1.5 1.5 0 0 0 9.5 13.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
        </button>
        {notifOpen && (
          <div className="absolute right-0 top-10 w-72 bg-[#1e2538] border border-[#2a3450] rounded-xl shadow-xl z-50">
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#2a3450]">
              <span className="text-xs font-semibold text-[#e8eaf0]">Notifications</span>
              <button onClick={() => setNotifOpen(false)} className="text-[#5a6180] hover:text-[#e8eaf0] text-xs">×</button>
            </div>
            {[
              { text: 'Stock low: Blue Widget Pro (12 units)', color: '#ef4444', time: '2 min ago' },
              { text: 'PO-2024-089 approved by manager', color: '#22c55e', time: '18 min ago' },
              { text: 'Shipment SHP-004 delivered', color: '#4f7fff', time: '1 hr ago' },
            ].map((n, i) => (
              <div key={i} className="flex gap-2.5 px-3 py-2.5 border-b border-[#2a3450] hover:bg-[#252d42] cursor-pointer">
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{background:n.color}}></div>
                <div>
                  <div className="text-xs text-[#e8eaf0]">{n.text}</div>
                  <div className="text-[10px] text-[#5a6180] mt-0.5">{n.time}</div>
                </div>
              </div>
            ))}
            <div className="px-3 py-2 text-center">
              <button className="text-xs text-[#4f7fff] hover:underline">View all notifications</button>
            </div>
          </div>
        )}
      </div>

      {/* Action button */}
      <button onClick={onNewClick} className="btn-primary flex items-center gap-1.5 text-xs px-3 py-1.5">
        <span className="font-bold">+</span>
        {title === 'Dashboard' ? 'Quick Add' :
         title === 'Items & Products' ? 'Add Item' :
         title === 'Sales Orders' ? 'New Order' :
         title === 'Purchase Orders' ? 'New PO' :
         title === 'Customers' ? 'Add Customer' :
         title === 'Vendors' ? 'Add Vendor' :
         title === 'Warehouses' ? 'Add Warehouse' : 'New'}
      </button>
    </header>
  );
}
