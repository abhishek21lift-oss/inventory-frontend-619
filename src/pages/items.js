import { useState } from 'react';
import useSWR from 'swr';
import toast from 'react-hot-toast';
import Layout from '../components/layout/Layout';
import Modal from '../components/shared/Modal';
import { Table, Pagination } from '../components/shared/Table';
import { Badge, StockBar, GSTTag, Currency } from '../components/shared';
import { itemsAPI, warehousesAPI } from '../utils/api';

const fetcher = (params) => itemsAPI.list(params).then(r => r.data);
const whFetcher = () => warehousesAPI.list().then(r => r.data);

const FORM_DEFAULTS = {
  name: '', sku: '', barcode: '', category_id: '', uom_id: '',
  hsn_code: '', selling_price: '', cost_price: '', mrp: '',
  gst_rate: '18', reorder_level: '10', max_stock_level: '',
  lead_time_days: '0', weight: '', is_serialized: false, is_batched: false,
  opening_stock: '0', warehouse_id: '',
};

export default function Items() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ search: '', category_id: '', status: '' });
  const [modal, setModal] = useState(null); // null | 'create' | 'edit' | 'adjust'
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(FORM_DEFAULTS);
  const [adjustForm, setAdjustForm] = useState({ warehouse_id: '', quantity: '', adjustment_type: 'increase', reason: '' });
  const [saving, setSaving] = useState(false);

  const queryParams = { page, limit: 15, ...filters };
  const { data, mutate, isLoading } = useSWR(JSON.stringify(queryParams), () => fetcher(queryParams));
  const { data: warehouses } = useSWR('warehouses', whFetcher);

  const openCreate = () => { setEditItem(null); setForm(FORM_DEFAULTS); setModal('create'); };
  const openEdit = (item) => {
    setEditItem(item);
    setForm({ ...FORM_DEFAULTS, ...item, gst_rate: String(item.gst_rate), reorder_level: String(item.reorder_level) });
    setModal('edit');
  };
  const openAdjust = (item, e) => { e.stopPropagation(); setEditItem(item); setAdjustForm({ warehouse_id: '', quantity: '', adjustment_type: 'increase', reason: '' }); setModal('adjust'); };

  const saveItem = async () => {
    setSaving(true);
    try {
      if (modal === 'create') await itemsAPI.create(form);
      else await itemsAPI.update(editItem.id, form);
      toast.success(modal === 'create' ? 'Item created!' : 'Item updated!');
      mutate(); setModal(null);
    } catch (err) { toast.error(err.response?.data?.error || 'Save failed'); }
    finally { setSaving(false); }
  };

  const saveAdjust = async () => {
    setSaving(true);
    try {
      await itemsAPI.adjustStock(editItem.id, adjustForm);
      toast.success('Stock adjusted successfully');
      mutate(); setModal(null);
    } catch (err) { toast.error(err.response?.data?.error || 'Adjustment failed'); }
    finally { setSaving(false); }
  };

  const columns = [
    {
      key: 'name', label: 'Item Name',
      render: (v, row) => (
        <div>
          <div className="font-medium text-[#e8eaf0] text-sm">{v}</div>
          <div className="text-[10px] text-[#5a6180] font-mono">{row.barcode}</div>
        </div>
      ),
    },
    { key: 'sku', label: 'SKU', render: v => <span className="font-mono text-xs text-[#4f7fff]">{v}</span> },
    { key: 'category_name', label: 'Category', render: v => <span className="text-xs text-[#8b92a8]">{v || '—'}</span> },
    {
      key: 'total_stock', label: 'Stock',
      render: (v, row) => (
        <div>
          <span className="font-mono text-sm" style={{ color: row.stock_status === 'out_of_stock' ? '#ef4444' : row.stock_status === 'low_stock' ? '#f59e0b' : '#22c55e' }}>
            {v || 0}
          </span> <span className="text-[10px] text-[#5a6180]">{row.uom_abbr}</span>
          <StockBar qty={parseFloat(v) || 0} reorderLevel={row.reorder_level || 0} />
        </div>
      ),
    },
    { key: 'selling_price', label: 'Price (excl. GST)', render: v => <Currency amount={v} /> },
    { key: 'gst_rate', label: 'GST', render: v => <GSTTag rate={v} /> },
    { key: 'warehouse_name', label: 'Primary WH', render: v => <span className="text-xs text-[#8b92a8]">{v || '—'}</span> },
    { key: 'stock_status', label: 'Status', render: v => <Badge status={v} /> },
    {
      key: 'id', label: 'Actions', noClick: true,
      render: (_, row) => (
        <div className="flex gap-1.5" onClick={e => e.stopPropagation()}>
          <button className="btn-ghost px-2 py-1 text-[11px]" onClick={() => openEdit(row)}>Edit</button>
          <button className="btn-ghost px-2 py-1 text-[11px]" onClick={(e) => openAdjust(row, e)}>Adjust</button>
        </div>
      ),
    },
  ];

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center gap-2.5 mb-4 flex-wrap">
        <div className="flex items-center gap-2 bg-[#161b27] border border-[#2a3450] rounded-lg px-3 py-2 flex-1 min-w-48">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" style={{ color: '#5a6180' }}>
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            className="bg-transparent outline-none text-[#e8eaf0] text-xs w-full placeholder-[#5a6180]"
            placeholder="Search by name, SKU, barcode..."
            value={filters.search}
            onChange={e => { setFilters(f => ({ ...f, search: e.target.value })); setPage(1); }}
          />
        </div>
        <select className="select text-xs py-2" value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}>
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button className="btn-ghost text-xs py-2" onClick={() => toast('Barcode scanner mode activated!')}>📷 Scan Barcode</button>
        <button className="btn-ghost text-xs py-2" onClick={() => toast('CSV template downloaded!')}>⬇ Import CSV</button>
        <button className="btn-primary text-xs py-2" onClick={openCreate}>+ Add Item</button>
      </div>

      {/* Table */}
      <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
        <div className="flex items-center gap-4 px-4 py-3 border-b border-[#2a3450]">
          {['All Items', 'In Stock', 'Low Stock', 'Out of Stock'].map(tab => (
            <button key={tab} className={`text-xs font-medium transition-colors ${tab === 'All Items' ? 'text-[#4f7fff]' : 'text-[#5a6180] hover:text-[#8b92a8]'}`}>
              {tab} {tab === 'All Items' && `(${data?.pagination?.total || 0})`}
            </button>
          ))}
          <button className="ml-auto btn-ghost text-xs py-1.5" onClick={() => toast('Stock adjustment panel...')}>Bulk Adjust</button>
        </div>
        <Table columns={columns} data={data?.data} loading={isLoading} onRowClick={openEdit} />
        <Pagination page={page} total={data?.pagination?.total || 0} limit={15} onChange={setPage} />
      </div>

      {/* Create/Edit Modal */}
      <Modal
        open={modal === 'create' || modal === 'edit'}
        onClose={() => setModal(null)}
        title={modal === 'create' ? 'Add New Item' : `Edit: ${editItem?.name}`}
        size="lg"
        footer={
          <>
            <button className="btn-ghost text-sm" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn-primary text-sm" onClick={saveItem} disabled={saving}>
              {saving ? 'Saving...' : modal === 'create' ? 'Create Item' : 'Update Item'}
            </button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          {[
            ['Item Name *', 'name', 'text', 'col-span-2'],
            ['SKU *', 'sku', 'text'],
            ['Barcode / EAN', 'barcode', 'text'],
            ['HSN Code', 'hsn_code', 'text'],
            ['Selling Price (₹) *', 'selling_price', 'number'],
            ['Cost Price (₹)', 'cost_price', 'number'],
            ['MRP (₹)', 'mrp', 'number'],
            ['Reorder Level', 'reorder_level', 'number'],
            ['Max Stock Level', 'max_stock_level', 'number'],
            ['Lead Time (days)', 'lead_time_days', 'number'],
            ['Weight (kg)', 'weight', 'number'],
          ].map(([label, field, type, extra]) => (
            <div key={field} className={extra || ''}>
              <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">{label}</label>
              <input
                type={type}
                className="input"
                value={form[field] || ''}
                onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                placeholder={label.replace(' *', '')}
              />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">GST Rate (%)</label>
            <select className="select w-full" value={form.gst_rate} onChange={e => setForm(f => ({ ...f, gst_rate: e.target.value }))}>
              {['0', '5', '12', '18', '28'].map(r => <option key={r} value={r}>{r}%</option>)}
            </select>
          </div>
          {modal === 'create' && (
            <>
              <div>
                <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Opening Stock</label>
                <input type="number" className="input" value={form.opening_stock} onChange={e => setForm(f => ({ ...f, opening_stock: e.target.value }))} />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Primary Warehouse</label>
                <select className="select w-full" value={form.warehouse_id} onChange={e => setForm(f => ({ ...f, warehouse_id: e.target.value }))}>
                  <option value="">Select warehouse...</option>
                  {(warehouses || []).map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                </select>
              </div>
            </>
          )}
        </div>
      </Modal>

      {/* Adjust Stock Modal */}
      <Modal
        open={modal === 'adjust'}
        onClose={() => setModal(null)}
        title={`Adjust Stock: ${editItem?.name}`}
        size="sm"
        footer={
          <>
            <button className="btn-ghost text-sm" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn-primary text-sm" onClick={saveAdjust} disabled={saving}>
              {saving ? 'Saving...' : 'Apply Adjustment'}
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <div className="p-3 bg-[#1e2538] rounded-lg text-xs text-[#8b92a8]">
            Current stock: <span className="text-[#e8eaf0] font-mono font-medium">{editItem?.total_stock || 0} {editItem?.uom_abbr}</span>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Warehouse</label>
            <select className="select w-full" value={adjustForm.warehouse_id} onChange={e => setAdjustForm(f => ({ ...f, warehouse_id: e.target.value }))}>
              <option value="">Select warehouse...</option>
              {(warehouses || []).map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Adjustment Type</label>
            <select className="select w-full" value={adjustForm.adjustment_type} onChange={e => setAdjustForm(f => ({ ...f, adjustment_type: e.target.value }))}>
              <option value="increase">Increase (+)</option>
              <option value="decrease">Decrease (-)</option>
              <option value="set">Set to exact value</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Quantity</label>
            <input type="number" className="input" value={adjustForm.quantity} onChange={e => setAdjustForm(f => ({ ...f, quantity: e.target.value }))} placeholder="Enter quantity" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Reason</label>
            <select className="select w-full" value={adjustForm.reason} onChange={e => setAdjustForm(f => ({ ...f, reason: e.target.value }))}>
              <option value="">Select reason...</option>
              <option>Damaged goods</option>
              <option>Physical count correction</option>
              <option>Return from customer</option>
              <option>Production/Manufacturing</option>
              <option>Other</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}

Items.getLayout = (page) => <Layout>{page}</Layout>;
