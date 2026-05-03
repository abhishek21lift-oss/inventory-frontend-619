import { useState } from 'react';
import useSWR from 'swr';
import toast from 'react-hot-toast';
import Layout from '../components/layout/Layout';
import Modal from '../components/shared/Modal';
import { warehousesAPI } from '../utils/api';

const fetcher = () => warehousesAPI.list().then(r => r.data);

export default function Warehouses() {
  const { data: warehouses, mutate, isLoading } = useSWR('warehouses-full', fetcher);
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ code:'', name:'', location:'', city:'', state:'', pincode:'', capacity:0 });
  const [saving, setSaving] = useState(false);

  const openCreate = () => { setEditing(null); setForm({ code:'', name:'', location:'', city:'', state:'', pincode:'', capacity:0 }); setModal('form'); };
  const openEdit = (w) => { setEditing(w); setForm(w); setModal('form'); };
  const save = async () => {
    if (!form.name || !form.code) return toast.error('Code and name required');
    setSaving(true);
    try {
      editing ? await warehousesAPI.update(editing.id, form) : await warehousesAPI.create(form);
      toast.success(editing ? 'Warehouse updated!' : 'Warehouse created!');
      mutate(); setModal(null);
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSaving(false); }
  };

  const F = (label, field, type='text') => (
    <div key={field}>
      <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">{label}</label>
      <input type={type} className="input" value={form[field]||''} onChange={e=>setForm(f=>({...f,[field]:e.target.value}))} placeholder={label} />
    </div>
  );

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button className="btn-primary text-xs py-2" onClick={openCreate}>+ Add Warehouse</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {isLoading && <div className="text-[#5a6180] text-sm col-span-2 text-center py-12">Loading...</div>}
        {(warehouses || []).map(w => {
          const usePct = w.capacity > 0 ? Math.min((w.total_stock / w.capacity) * 100, 100) : 0;
          const color = usePct > 80 ? '#ef4444' : usePct > 60 ? '#f59e0b' : '#22c55e';
          return (
            <div key={w.id} className="card cursor-pointer hover:border-[#3a4570] transition-colors" onClick={() => openEdit(w)}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#4f7fff] bg-[#4f7fff]/10 px-2 py-0.5 rounded">{w.code}</span>
                    {w.is_primary && <span className="text-[10px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded">Primary</span>}
                  </div>
                  <div className="font-semibold text-sm mt-1.5">{w.name}</div>
                  <div className="text-xs text-[#5a6180] mt-0.5">{[w.location, w.city, w.state].filter(Boolean).join(', ')}</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold font-mono text-[#e8eaf0]">{w.unique_items || 0}</div>
                  <div className="text-[10px] text-[#5a6180]">unique SKUs</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-3 text-center">
                {[['Total Stock', Math.round(w.total_stock || 0),'#4f7fff'], ['Capacity', w.capacity || '∞','#8b92a8'], ['% Used', `${usePct.toFixed(0)}%`, color]].map(([l,v,c])=>(
                  <div key={l} className="bg-[#1e2538] rounded-lg py-2">
                    <div className="font-mono font-semibold text-sm" style={{color:c}}>{v}</div>
                    <div className="text-[10px] text-[#5a6180]">{l}</div>
                  </div>
                ))}
              </div>
              <div className="w-full h-1.5 bg-[#252d42] rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{width:`${usePct}%`, background:color}}></div>
              </div>
              <div className="flex justify-between text-[10px] text-[#5a6180] mt-1.5">
                <span>0</span>
                <span>Utilization</span>
                <span>{w.capacity || '—'}</span>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={modal==='form'} onClose={()=>setModal(null)} title={editing?`Edit: ${editing.name}`:'Add Warehouse'} size="md"
        footer={<><button className="btn-ghost text-sm" onClick={()=>setModal(null)}>Cancel</button><button className="btn-primary text-sm" onClick={save} disabled={saving}>{saving?'Saving...':editing?'Update':'Create'}</button></>}>
        <div className="grid grid-cols-2 gap-3">
          {F('Warehouse Code *','code')}
          {F('Warehouse Name *','name')}
          {F('Location/Address','location')}
          {F('City','city')}
          {F('State','state')}
          {F('Pincode','pincode')}
          {F('Capacity (units)','capacity','number')}
        </div>
      </Modal>
    </div>
  );
}
Warehouses.getLayout = (page) => <Layout>{page}</Layout>;
