import { useState } from 'react';
import useSWR from 'swr';
import toast from 'react-hot-toast';
import Layout from '../components/layout/Layout';
import Modal from '../components/shared/Modal';
import { Table, Pagination } from '../components/shared/Table';
import { Badge, Currency } from '../components/shared';
import { purchaseOrdersAPI, vendorsAPI, itemsAPI, warehousesAPI } from '../utils/api';
import { format } from 'date-fns';

const fetcher = (p) => purchaseOrdersAPI.list(p).then(r => r.data);
const vFetcher = () => vendorsAPI.list({ limit: 200 }).then(r => r.data.data);
const iFetcher = () => itemsAPI.list({ limit: 500 }).then(r => r.data.data);
const wFetcher = () => warehousesAPI.list().then(r => r.data);

const LINE_DEF = { item_id:'', quantity:1, unit_cost:0, gst_rate:18 };

export default function Purchase() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ status:'' });
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ vendor_id:'', warehouse_id:'', order_date:new Date().toISOString().split('T')[0], expected_date:'', notes:'', lines:[{...LINE_DEF}] });
  const [saving, setSaving] = useState(false);

  const params = { page, limit:15, ...filters };
  const { data, mutate, isLoading } = useSWR(JSON.stringify(params), () => fetcher(params));
  const { data: vendors } = useSWR('vendors-all', vFetcher);
  const { data: items } = useSWR('items-all-po', iFetcher);
  const { data: warehouses } = useSWR('warehouses', wFetcher);

  const addLine = () => setForm(f => ({ ...f, lines:[...f.lines, {...LINE_DEF}] }));
  const removeLine = (i) => setForm(f => ({ ...f, lines:f.lines.filter((_,idx)=>idx!==i) }));
  const updateLine = (i, field, val) => {
    setForm(f => {
      const lines = [...f.lines];
      lines[i] = { ...lines[i], [field]:val };
      if (field === 'item_id') {
        const item = items?.find(it => it.id === val);
        if (item) { lines[i].unit_cost = item.cost_price || 0; lines[i].gst_rate = item.gst_rate; }
      }
      return { ...f, lines };
    });
  };

  const totals = () => {
    let sub=0, tax=0;
    form.lines.forEach(l => { const ls=l.quantity*l.unit_cost; sub+=ls; tax+=ls*(l.gst_rate||18)/100; });
    return { sub, tax, total:sub+tax };
  };

  const save = async () => {
    if (!form.vendor_id || !form.order_date) return toast.error('Vendor and date required');
    setSaving(true);
    try {
      await purchaseOrdersAPI.create(form);
      toast.success('Purchase order created!');
      mutate(); setModal(null);
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSaving(false); }
  };

  const changeStatus = async (po, status) => {
    try { await purchaseOrdersAPI.updateStatus(po.id, status); toast.success('Status updated'); mutate(); }
    catch { toast.error('Update failed'); }
  };

  const { sub, tax, total } = totals();

  const columns = [
    { key:'po_number', label:'PO #', render:v=><span className="font-mono text-xs text-[#4f7fff]">{v}</span> },
    { key:'vendor_name', label:'Vendor', render:v=><span className="font-medium text-sm">{v}</span> },
    { key:'order_date', label:'Date', render:v=><span className="text-xs text-[#8b92a8]">{v?format(new Date(v),'dd MMM yyyy'):'—'}</span> },
    { key:'expected_date', label:'Expected', render:v=><span className="text-xs text-[#8b92a8]">{v?format(new Date(v),'dd MMM yyyy'):'—'}</span> },
    { key:'total_amount', label:'Amount', render:v=><Currency amount={v} className="font-semibold" /> },
    { key:'status', label:'Status', render:v=><Badge status={v} /> },
    { key:'id', label:'Actions', noClick:true, render:(_,row)=>(
      <div className="flex gap-1" onClick={e=>e.stopPropagation()}>
        {row.status==='draft' && <button className="btn-ghost text-[11px] px-2 py-1" onClick={()=>changeStatus(row,'approved')}>Approve</button>}
        {row.status==='approved' && <button className="btn-ghost text-[11px] px-2 py-1" onClick={()=>changeStatus(row,'received')}>Receive</button>}
      </div>
    )},
  ];

  return (
    <div>
      <div className="flex gap-2.5 mb-4">
        <select className="select text-xs py-2" value={filters.status} onChange={e=>setFilters(f=>({...f,status:e.target.value}))}>
          <option value="">All Status</option>
          {['draft','pending_approval','approved','partial','received','cancelled'].map(s=><option key={s} value={s}>{s.replace('_',' ')}</option>)}
        </select>
        <button className="btn-primary text-xs py-2 ml-auto" onClick={()=>{ setForm({ vendor_id:'', warehouse_id:'', order_date:new Date().toISOString().split('T')[0], expected_date:'', notes:'', lines:[{...LINE_DEF}] }); setModal('create'); }}>+ New PO</button>
      </div>
      <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
        <Table columns={columns} data={data?.data} loading={isLoading} />
        <Pagination page={page} total={data?.pagination?.total||0} limit={15} onChange={setPage} />
      </div>

      <Modal open={modal==='create'} onClose={()=>setModal(null)} title="New Purchase Order" size="xl"
        footer={<><button className="btn-ghost text-sm" onClick={()=>setModal(null)}>Cancel</button><button className="btn-primary text-sm" onClick={save} disabled={saving}>{saving?'Creating...':'Create PO'}</button></>}>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="col-span-2">
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Vendor *</label>
            <select className="select w-full" value={form.vendor_id} onChange={e=>setForm(f=>({...f,vendor_id:e.target.value}))}>
              <option value="">Select vendor...</option>
              {(vendors||[]).map(v=><option key={v.id} value={v.id}>{v.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Order Date *</label>
            <input type="date" className="input" value={form.order_date} onChange={e=>setForm(f=>({...f,order_date:e.target.value}))} />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Deliver To</label>
            <select className="select w-full" value={form.warehouse_id} onChange={e=>setForm(f=>({...f,warehouse_id:e.target.value}))}>
              <option value="">Select warehouse...</option>
              {(warehouses||[]).map(w=><option key={w.id} value={w.id}>{w.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Expected Date</label>
            <input type="date" className="input" value={form.expected_date} onChange={e=>setForm(f=>({...f,expected_date:e.target.value}))} />
          </div>
        </div>
        <div className="mb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#8b92a8] uppercase tracking-wide">Items</span>
            <button className="text-xs text-[#4f7fff] hover:underline" onClick={addLine}>+ Add Line</button>
          </div>
          <div className="border border-[#2a3450] rounded-lg overflow-hidden">
            <table className="w-full">
              <thead><tr>
                {['Item','Qty','Unit Cost','GST %','Total',''].map(h=><th key={h} className="th text-[10px] py-2">{h}</th>)}
              </tr></thead>
              <tbody>
                {form.lines.map((line,i) => {
                  const ls = line.quantity * line.unit_cost;
                  const gt = ls * (line.gst_rate||18) / 100;
                  return (
                    <tr key={i} className="border-t border-[#2a3450]">
                      <td className="td py-1.5">
                        <select className="select w-full text-xs py-1" value={line.item_id} onChange={e=>updateLine(i,'item_id',e.target.value)}>
                          <option value="">Select item...</option>
                          {(items||[]).map(it=><option key={it.id} value={it.id}>{it.name} ({it.sku})</option>)}
                        </select>
                      </td>
                      {['quantity','unit_cost','gst_rate'].map(f=>(
                        <td key={f} className="td py-1.5">
                          <input type="number" className="input text-xs py-1" value={line[f]} onChange={e=>updateLine(i,f,e.target.value)} />
                        </td>
                      ))}
                      <td className="td py-1.5 text-xs font-mono text-[#22c55e]">₹{(ls+gt).toFixed(0)}</td>
                      <td className="td py-1.5"><button onClick={()=>removeLine(i)} className="text-[#ef4444] text-xs">✕</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <div className="flex justify-end">
          <div className="w-48 space-y-1 text-xs">
            <div className="flex justify-between text-[#8b92a8]"><span>Subtotal</span><span className="font-mono">₹{sub.toFixed(0)}</span></div>
            <div className="flex justify-between text-[#8b92a8]"><span>GST</span><span className="font-mono">₹{tax.toFixed(0)}</span></div>
            <div className="flex justify-between text-[#e8eaf0] font-semibold border-t border-[#2a3450] pt-1"><span>Total</span><span className="font-mono">₹{total.toFixed(0)}</span></div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
Purchase.getLayout = (page) => <Layout>{page}</Layout>;
