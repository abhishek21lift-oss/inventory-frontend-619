import { useState } from 'react';
import useSWR from 'swr';
import toast from 'react-hot-toast';
import Layout from '../components/layout/Layout';
import Modal from '../components/shared/Modal';
import { Table, Pagination } from '../components/shared/Table';
import { Badge, Avatar } from '../components/shared';
import { vendorsAPI } from '../utils/api';

const fetcher = (p) => vendorsAPI.list(p).then(r => r.data);
const DEF = { name:'', email:'', phone:'', gstin:'', pan:'', address:'', city:'', state:'', pincode:'', payment_terms:30, bank_name:'', bank_account:'', bank_ifsc:'', notes:'' };

export default function Vendors() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(DEF);
  const [saving, setSaving] = useState(false);

  const params = { page, limit: 15, search };
  const { data, mutate, isLoading } = useSWR(JSON.stringify(params), () => fetcher(params));

  const openCreate = () => { setEditing(null); setForm(DEF); setModal('form'); };
  const openEdit = (v) => { setEditing(v); setForm({ ...DEF, ...v }); setModal('form'); };

  const save = async () => {
    if (!form.name) return toast.error('Name is required');
    setSaving(true);
    try {
      editing ? await vendorsAPI.update(editing.id, form) : await vendorsAPI.create(form);
      toast.success(editing ? 'Vendor updated!' : 'Vendor created!');
      mutate(); setModal(null);
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSaving(false); }
  };

  const F = (label, field, type='text', span='') => (
    <div key={field} className={span}>
      <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">{label}</label>
      <input type={type} className="input" value={form[field]||''} onChange={e=>setForm(f=>({...f,[field]:e.target.value}))} placeholder={label} />
    </div>
  );

  const columns = [
    { key:'name', label:'Vendor', render:(v,row)=><div className="flex items-center gap-2.5"><Avatar name={v} /><div><div className="font-medium text-sm">{v}</div><div className="text-[10px] text-[#5a6180]">{row.vendor_code}</div></div></div> },
    { key:'email', label:'Email', render:v=><span className="text-xs text-[#8b92a8]">{v||'—'}</span> },
    { key:'phone', label:'Phone', render:v=><span className="text-xs font-mono">{v||'—'}</span> },
    { key:'gstin', label:'GSTIN', render:v=><span className="text-xs font-mono text-[#8b92a8]">{v||'—'}</span> },
    { key:'city', label:'City', render:v=><span className="text-xs">{v||'—'}</span> },
    { key:'payment_terms', label:'Payment Terms', render:v=><span className="text-xs">{v} days</span> },
    { key:'is_active', label:'Status', render:v=><Badge status={v?'active':'inactive'} /> },
    { key:'id', label:'', noClick:true, render:(_,row)=><button className="btn-ghost text-[11px] px-2 py-1" onClick={e=>{e.stopPropagation();openEdit(row);}}>Edit</button> },
  ];

  return (
    <div>
      <div className="flex gap-2.5 mb-4">
        <div className="flex items-center gap-2 bg-[#161b27] border border-[#2a3450] rounded-lg px-3 py-2 flex-1">
          <span className="text-[#5a6180] text-xs">🔍</span>
          <input className="bg-transparent outline-none text-[#e8eaf0] text-xs w-full placeholder-[#5a6180]"
            placeholder="Search vendors..." value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}} />
        </div>
        <button className="btn-primary text-xs py-2" onClick={openCreate}>+ Add Vendor</button>
      </div>
      <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
        <Table columns={columns} data={data?.data} loading={isLoading} onRowClick={openEdit} />
        <Pagination page={page} total={data?.pagination?.total||0} limit={15} onChange={setPage} />
      </div>

      <Modal open={modal==='form'} onClose={()=>setModal(null)} title={editing?`Edit: ${editing.name}`:'Add Vendor'} size="lg"
        footer={<><button className="btn-ghost text-sm" onClick={()=>setModal(null)}>Cancel</button><button className="btn-primary text-sm" onClick={save} disabled={saving}>{saving?'Saving...':editing?'Update':'Create'}</button></>}>
        <div className="grid grid-cols-2 gap-3">
          {F('Company Name *','name','text','col-span-2')}
          {F('Email','email','email')}
          {F('Phone','phone')}
          {F('GSTIN','gstin','text','col-span-2')}
          {F('PAN','pan')}
          {F('Payment Terms (days)','payment_terms','number')}
          <div className="col-span-2"><label className="block text-xs font-medium text-[#8b92a8] mb-2">Bank Details</label></div>
          {F('Bank Name','bank_name')}
          {F('Account Number','bank_account')}
          {F('IFSC Code','bank_ifsc')}
          {F('Address','address','text','col-span-2')}
          {F('City','city')}
          {F('State','state')}
          {F('Pincode','pincode')}
        </div>
      </Modal>
    </div>
  );
}
Vendors.getLayout = (page) => <Layout>{page}</Layout>;
