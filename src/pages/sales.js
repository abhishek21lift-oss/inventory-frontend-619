import { useState } from 'react';
import useSWR from 'swr';
import toast from 'react-hot-toast';
import Layout from '../components/layout/Layout';
import Modal from '../components/shared/Modal';
import { Table, Pagination } from '../components/shared/Table';
import { Badge, Currency } from '../components/shared';
import { salesOrdersAPI, customersAPI, itemsAPI, warehousesAPI } from '../utils/api';
import { format } from 'date-fns';

const fetcher = (params) => salesOrdersAPI.list(params).then(r => r.data);
const custFetcher = () => customersAPI.list({ limit: 200 }).then(r => r.data.data);
const itemFetcher = () => itemsAPI.list({ limit: 500 }).then(r => r.data.data);
const whFetcher = () => warehousesAPI.list().then(r => r.data);

const LINE_DEFAULTS = { item_id: '', quantity: 1, unit_price: 0, discount_pct: 0, gst_rate: 18 };

export default function Sales() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ status: '', search: '' });
  const [modal, setModal] = useState(null);
  const [editOrder, setEditOrder] = useState(null);
  const [form, setForm] = useState({ customer_id: '', warehouse_id: '', order_date: new Date().toISOString().split('T')[0], expected_delivery_date: '', payment_terms: 30, shipping_address: '', notes: '', lines: [{ ...LINE_DEFAULTS }] });
  const [saving, setSaving] = useState(false);

  const params = { page, limit: 15, ...filters };
  const { data, mutate, isLoading } = useSWR(JSON.stringify(params), () => fetcher(params));
  const { data: customers } = useSWR('customers-all', custFetcher);
  const { data: items } = useSWR('items-all', itemFetcher);
  const { data: warehouses } = useSWR('warehouses', whFetcher);

  const addLine = () => setForm(f => ({ ...f, lines: [...f.lines, { ...LINE_DEFAULTS }] }));
  const removeLine = (i) => setForm(f => ({ ...f, lines: f.lines.filter((_, idx) => idx !== i) }));
  const updateLine = (i, field, val) => {
    setForm(f => {
      const lines = [...f.lines];
      lines[i] = { ...lines[i], [field]: val };
      if (field === 'item_id') {
        const item = items?.find(it => it.id === val);
        if (item) { lines[i].unit_price = item.selling_price; lines[i].gst_rate = item.gst_rate; }
      }
      return { ...f, lines };
    });
  };

  const computeTotals = () => {
    let sub = 0, tax = 0;
    form.lines.forEach(l => {
      const ls = l.quantity * l.unit_price * (1 - (l.discount_pct || 0) / 100);
      sub += ls; tax += ls * l.gst_rate / 100;
    });
    return { sub, tax, total: sub + tax };
  };

  const openCreate = () => {
    setEditOrder(null);
    setForm({ customer_id: '', warehouse_id: '', order_date: new Date().toISOString().split('T')[0], expected_delivery_date: '', payment_terms: 30, shipping_address: '', notes: '', lines: [{ ...LINE_DEFAULTS }] });
    setModal('create');
  };

  const save = async () => {
    if (!form.customer_id || !form.order_date) return toast.error('Customer and date required');
    if (form.lines.some(l => !l.item_id || !l.quantity)) return toast.error('All line items need an item and quantity');
    setSaving(true);
    try {
      await salesOrdersAPI.create(form);
      toast.success('Sales order created!');
      mutate(); setModal(null);
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSaving(false); }
  };

  const changeStatus = async (order, status) => {
    try {
      await salesOrdersAPI.updateStatus(order.id, status);
      toast.success(`Order ${status}`);
      mutate();
    } catch { toast.error('Update failed'); }
  };

  const { sub, tax, total } = computeTotals();

  const columns = [
    { key: 'so_number', label: 'Order #', render: v => <span className="font-mono text-xs text-[#4f7fff]">{v}</span> },
    { key: 'customer_name', label: 'Customer', render: v => <span className="font-medium text-sm">{v}</span> },
    { key: 'order_date', label: 'Date', render: v => <span className="text-xs text-[#8b92a8]">{v ? format(new Date(v), 'dd MMM yyyy') : '—'}</span> },
    { key: 'total_amount', label: 'Amount', render: v => <Currency amount={v} className="font-semibold" /> },
    { key: 'status', label: 'Status', render: v => <Badge status={v} /> },
    { key: 'payment_status', label: 'Payment', render: v => <Badge status={v} /> },
    {
      key: 'id', label: 'Actions', noClick: true,
      render: (_, row) => (
        <div className="flex gap-1" onClick={e => e.stopPropagation()}>
          {row.status === 'confirmed' && <button className="btn-ghost text-[11px] px-2 py-1" onClick={() => changeStatus(row, 'packed')}>Pack</button>}
          {row.status === 'packed' && <button className="btn-ghost text-[11px] px-2 py-1" onClick={() => changeStatus(row, 'shipped')}>Ship</button>}
          {row.status === 'shipped' && <button className="btn-ghost text-[11px] px-2 py-1" onClick={() => changeStatus(row, 'delivered')}>Deliver</button>}
          <button className="btn-ghost text-[11px] px-2 py-1" onClick={() => setEditOrder(row)}>View</button>
        </div>
      ),
    },
  ];

  const statusCounts = (data?.data || []).reduce((a, o) => { a[o.status] = (a[o.status] || 0) + 1; return a; }, {});

  return (
    <div>
      {/* Stats row */}
      <div className="grid grid-cols-5 gap-3 mb-4">
        {[['Draft', 'draft', '#8b92a8'], ['Confirmed', 'confirmed', '#06b6d4'], ['Packed', 'packed', '#a855f7'], ['Shipped', 'shipped', '#4f7fff'], ['Delivered', 'delivered', '#22c55e']].map(([label, key, color]) => (
          <div key={key} className="card py-3 text-center cursor-pointer hover:border-[#3a4570]" onClick={() => setFilters(f => ({ ...f, status: f.status === key ? '' : key }))}>
            <div className="text-xl font-bold font-mono" style={{ color }}>{statusCounts[key] || 0}</div>
            <div className="text-[11px] text-[#5a6180] mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex gap-2.5 mb-4">
        <div className="flex items-center gap-2 bg-[#161b27] border border-[#2a3450] rounded-lg px-3 py-2 flex-1">
          <span className="text-[#5a6180] text-xs">🔍</span>
          <input className="bg-transparent outline-none text-[#e8eaf0] text-xs w-full placeholder-[#5a6180]"
            placeholder="Search by order #, customer..." value={filters.search}
            onChange={e => { setFilters(f => ({ ...f, search: e.target.value })); setPage(1); }} />
        </div>
        <select className="select text-xs py-2" value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}>
          <option value="">All Status</option>
          {['draft','confirmed','packed','shipped','delivered','cancelled'].map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
        <button className="btn-primary text-xs py-2" onClick={openCreate}>+ New Order</button>
      </div>

      {/* Table */}
      <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
        <Table columns={columns} data={data?.data} loading={isLoading} onRowClick={row => { setEditOrder(row); setModal('view'); }} />
        <Pagination page={page} total={data?.pagination?.total || 0} limit={15} onChange={setPage} />
      </div>

      {/* Create Modal */}
      <Modal open={modal === 'create'} onClose={() => setModal(null)} title="New Sales Order" size="xl"
        footer={<>
          <button className="btn-ghost text-sm" onClick={() => setModal(null)}>Cancel</button>
          <button className="btn-primary text-sm" onClick={save} disabled={saving}>{saving ? 'Creating...' : 'Create Order'}</button>
        </>}>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="col-span-2">
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Customer *</label>
            <select className="select w-full" value={form.customer_id} onChange={e => setForm(f => ({ ...f, customer_id: e.target.value }))}>
              <option value="">Select customer...</option>
              {(customers || []).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Order Date *</label>
            <input type="date" className="input" value={form.order_date} onChange={e => setForm(f => ({ ...f, order_date: e.target.value }))} />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Warehouse</label>
            <select className="select w-full" value={form.warehouse_id} onChange={e => setForm(f => ({ ...f, warehouse_id: e.target.value }))}>
              <option value="">Select warehouse...</option>
              {(warehouses || []).map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Expected Delivery</label>
            <input type="date" className="input" value={form.expected_delivery_date} onChange={e => setForm(f => ({ ...f, expected_delivery_date: e.target.value }))} />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Payment Terms (days)</label>
            <input type="number" className="input" value={form.payment_terms} onChange={e => setForm(f => ({ ...f, payment_terms: e.target.value }))} />
          </div>
        </div>

        {/* Line items */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#8b92a8] uppercase tracking-wide">Line Items</span>
            <button className="text-xs text-[#4f7fff] hover:underline" onClick={addLine}>+ Add Line</button>
          </div>
          <div className="border border-[#2a3450] rounded-lg overflow-hidden">
            <table className="w-full">
              <thead><tr>
                {['Item','Qty','Unit Price','Disc %','GST %','Total',''].map(h => <th key={h} className="th text-[10px] py-2">{h}</th>)}
              </tr></thead>
              <tbody>
                {form.lines.map((line, i) => {
                  const ls = line.quantity * line.unit_price * (1 - (line.discount_pct || 0) / 100);
                  const gt = ls * (line.gst_rate || 18) / 100;
                  return (
                    <tr key={i} className="border-t border-[#2a3450]">
                      <td className="td py-1.5">
                        <select className="select w-full text-xs py-1" value={line.item_id} onChange={e => updateLine(i, 'item_id', e.target.value)}>
                          <option value="">Select item...</option>
                          {(items || []).map(it => <option key={it.id} value={it.id}>{it.name} ({it.sku})</option>)}
                        </select>
                      </td>
                      {['quantity','unit_price','discount_pct','gst_rate'].map(f => (
                        <td key={f} className="td py-1.5">
                          <input type="number" className="input text-xs py-1" value={line[f]} onChange={e => updateLine(i, f, e.target.value)} />
                        </td>
                      ))}
                      <td className="td py-1.5 text-xs font-mono text-[#22c55e]">₹{(ls + gt).toFixed(0)}</td>
                      <td className="td py-1.5">
                        <button onClick={() => removeLine(i)} className="text-[#ef4444] hover:text-red-300 text-xs">✕</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-56 space-y-1 text-xs">
            <div className="flex justify-between text-[#8b92a8]"><span>Subtotal</span><span className="font-mono">₹{sub.toFixed(0)}</span></div>
            <div className="flex justify-between text-[#8b92a8]"><span>GST</span><span className="font-mono">₹{tax.toFixed(0)}</span></div>
            <div className="flex justify-between text-[#e8eaf0] font-semibold border-t border-[#2a3450] pt-1"><span>Total</span><span className="font-mono">₹{total.toFixed(0)}</span></div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

Sales.getLayout = (page) => <Layout>{page}</Layout>;
