import clsx from 'clsx';

export function Badge({ status }) {
  const map = {
    'In Stock': 'badge-green', 'in_stock': 'badge-green',
    'Low Stock': 'badge-amber', 'low_stock': 'badge-amber',
    'Out of Stock': 'badge-red', 'out_of_stock': 'badge-red',
    'Shipped': 'badge-blue', 'shipped': 'badge-blue',
    'Packed': 'badge-purple', 'packed': 'badge-purple',
    'Confirmed': 'badge-cyan', 'confirmed': 'badge-cyan',
    'Draft': 'badge-amber', 'draft': 'badge-amber',
    'Delivered': 'badge-green', 'delivered': 'badge-green',
    'Received': 'badge-green', 'received': 'badge-green',
    'Partial': 'badge-amber', 'partial': 'badge-amber',
    'Approved': 'badge-blue', 'approved': 'badge-blue',
    'Active': 'badge-green', 'active': 'badge-green',
    'Inactive': 'badge-amber', 'inactive': 'badge-amber',
    'Cancelled': 'badge-red', 'cancelled': 'badge-red',
    'Pending': 'badge-amber', 'pending': 'badge-amber',
    'Completed': 'badge-green', 'completed': 'badge-green',
    'In Transit': 'badge-blue', 'in_transit': 'badge-blue',
    'Paid': 'badge-green', 'paid': 'badge-green',
    'Overdue': 'badge-red', 'overdue': 'badge-red',
    'pending_approval': 'badge-amber',
    'dispatched': 'badge-blue',
  };
  const label = status?.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return <span className={map[status] || 'badge-amber'}>{label || status}</span>;
}

export function KPICard({ label, value, change, changeUp, icon, color = 'blue', onClick }) {
  const colors = {
    blue: { bar: 'bg-[#4f7fff]', icon: 'bg-[#4f7fff]/10 text-[#4f7fff]' },
    green: { bar: 'bg-[#22c55e]', icon: 'bg-green-500/10 text-green-400' },
    amber: { bar: 'bg-[#f59e0b]', icon: 'bg-amber-500/10 text-amber-400' },
    red: { bar: 'bg-[#ef4444]', icon: 'bg-red-500/10 text-red-400' },
    purple: { bar: 'bg-[#a855f7]', icon: 'bg-purple-500/10 text-purple-400' },
  };
  const c = colors[color] || colors.blue;
  return (
    <div className="kpi-card relative overflow-hidden" onClick={onClick}>
      <div className={clsx('absolute top-0 left-0 right-0 h-0.5', c.bar)}></div>
      <div className={clsx('absolute top-3 right-3 w-9 h-9 rounded-lg flex items-center justify-center text-base', c.icon)}>
        {icon}
      </div>
      <div className="text-[11px] text-[#5a6180] uppercase tracking-wide font-medium mb-1.5">{label}</div>
      <div className="text-2xl font-semibold font-mono text-[#e8eaf0] mb-1.5 leading-none">{value}</div>
      {change && (
        <div className={clsx('text-xs flex items-center gap-1', changeUp ? 'text-green-400' : 'text-[#8b92a8]')}>
          {changeUp ? '↑' : ''} {change}
        </div>
      )}
    </div>
  );
}

export function StockBar({ qty, reorderLevel }) {
  const max = Math.max(qty, reorderLevel * 4, 1);
  const pct = Math.min((qty / max) * 100, 100);
  const color = qty === 0 ? '#ef4444' : qty <= reorderLevel ? '#f59e0b' : '#22c55e';
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1 bg-[#252d42] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }}></div>
      </div>
      <span className="text-[10px] text-[#5a6180]">ROL:{reorderLevel}</span>
    </div>
  );
}

export function Avatar({ name, size = 'sm' }) {
  const initials = name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';
  const sz = size === 'sm' ? 'w-7 h-7 text-[10px]' : 'w-9 h-9 text-xs';
  return (
    <div className={clsx('rounded-full bg-gradient-to-br from-[#4f7fff] to-[#a855f7] flex items-center justify-center text-white font-semibold flex-shrink-0', sz)}>
      {initials}
    </div>
  );
}

export function GSTTag({ rate }) {
  return (
    <span className="inline-block bg-cyan-500/10 text-cyan-400 text-[10px] font-semibold px-1.5 py-0.5 rounded">
      {rate}% GST
    </span>
  );
}

export function MonoText({ children }) {
  return <span className="font-mono text-xs">{children}</span>;
}

export function Currency({ amount, className }) {
  const formatted = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(amount || 0);
  return <span className={clsx('font-mono text-xs', className)}>₹{formatted}</span>;
}
