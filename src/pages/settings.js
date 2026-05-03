import { useState, useEffect } from 'react';
import useSWR from 'swr';
import toast from 'react-hot-toast';
import Layout from '../components/layout/Layout';
import { settingsAPI, usersAPI } from '../utils/api';
import { Badge, Avatar } from '../components/shared';
import Modal from '../components/shared/Modal';

const fetcher = () => settingsAPI.get().then(r => r.data);
const uFetcher = () => usersAPI.list().then(r => r.data);

export default function Settings() {
  const [tab, setTab] = useState(0);
  const { data: settings, mutate } = useSWR('settings', fetcher);
  const { data: users, mutate: mutateUsers } = useSWR('users', uFetcher);
  const [form, setForm] = useState({});
  const [userModal, setUserModal] = useState(false);
  const [uForm, setUForm] = useState({ name:'', email:'', role:'staff', phone:'', password:'' });
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (settings) setForm(settings); }, [settings]);

  const saveSettings = async () => {
    setSaving(true);
    try { await settingsAPI.update(form); toast.success('Settings saved!'); mutate(); }
    catch { toast.error('Save failed'); }
    finally { setSaving(false); }
  };

  const saveUser = async () => {
    if (!uForm.name || !uForm.email || !uForm.password) return toast.error('Name, email, password required');
    setSaving(true);
    try { await usersAPI.create(uForm); toast.success('User created!'); mutateUsers(); setUserModal(false); }
    catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSaving(false); }
  };

  const F = (label, field, type='text') => (
    <div key={field}>
      <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">{label}</label>
      <input type={type} className="input" value={form[field]||''} onChange={e=>setForm(f=>({...f,[field]:e.target.value}))} placeholder={label} />
    </div>
  );

  const TABS = ['Company Info','Users & Roles','Integrations'];

  return (
    <div className="max-w-4xl">
      <div className="flex gap-1 mb-5 bg-[#161b27] border border-[#2a3450] rounded-xl p-1 w-fit">
        {TABS.map((t, i) => (
          <button key={t} onClick={() => setTab(i)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${i===tab?'bg-[#4f7fff] text-white':'text-[#5a6180] hover:text-[#8b92a8]'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab===0 && (
        <div className="card">
          <div className="font-semibold text-sm mb-4 text-[#e8eaf0]">Company Information</div>
          <div className="grid grid-cols-2 gap-3">
            {F('Company Name','company_name')}
            {F('GSTIN','gstin')}
            {F('PAN','pan')}
            {F('Email','email','email')}
            {F('Phone','phone')}
            {F('Address','address')}
            {F('City','city')}
            {F('State','state')}
            {F('Pincode','pincode')}
            <div>
              <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Financial Year Start</label>
              <select className="select w-full" value={form.financial_year_start||'April'} onChange={e=>setForm(f=>({...f,financial_year_start:e.target.value}))}>
                {['April','January'].map(m=><option key={m} value={m}>{m}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#2a3450]">
            <div className="font-semibold text-xs text-[#8b92a8] mb-3 uppercase tracking-wide">Document Number Prefixes</div>
            <div className="grid grid-cols-3 gap-3">
              {F('Invoice Prefix','invoice_prefix')}
              {F('Sales Order Prefix','so_prefix')}
              {F('Purchase Order Prefix','po_prefix')}
            </div>
          </div>
          <button className="btn-primary mt-4 text-sm" onClick={saveSettings} disabled={saving}>{saving?'Saving...':'Save Settings'}</button>
        </div>
      )}

      {tab===1 && (
        <div>
          <div className="flex justify-end mb-3">
            <button className="btn-primary text-xs py-2" onClick={()=>{setUForm({name:'',email:'',role:'staff',phone:'',password:''});setUserModal(true);}}>+ Add User</button>
          </div>
          <div className="card">
            <table className="w-full">
              <thead><tr><th className="th">User</th><th className="th">Role</th><th className="th">Status</th><th className="th">Last Login</th></tr></thead>
              <tbody>
                {(users||[]).map(u=>(
                  <tr key={u.id} className="table-row">
                    <td className="td"><div className="flex items-center gap-2.5"><Avatar name={u.name} size="sm" /><div><div className="font-medium text-sm">{u.name}</div><div className="text-[10px] text-[#5a6180]">{u.email}</div></div></div></td>
                    <td className="td"><span className="text-xs bg-[#4f7fff]/10 text-[#4f7fff] px-2 py-0.5 rounded capitalize">{u.role?.replace('_',' ')}</span></td>
                    <td className="td"><Badge status={u.is_active?'active':'inactive'} /></td>
                    <td className="td text-xs text-[#5a6180]">{u.last_login_at?new Date(u.last_login_at).toLocaleDateString('en-IN'):'Never'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab===2 && (
        <div className="space-y-3">
          {[
            { name:'Tally ERP', desc:'Sync accounting data with Tally', icon:'🧮', status:'disconnected' },
            { name:'Razorpay', desc:'Payment gateway integration', icon:'💳', status:'disconnected' },
            { name:'Shiprocket', desc:'Shipping & logistics automation', icon:'🚚', status:'disconnected' },
            { name:'GST Portal', desc:'Direct GST filing integration', icon:'🏛', status:'disconnected' },
            { name:'WhatsApp Business', desc:'Send order updates via WhatsApp', icon:'💬', status:'disconnected' },
          ].map(i=>(
            <div key={i.name} className="card flex items-center gap-4">
              <div className="text-2xl">{i.icon}</div>
              <div className="flex-1"><div className="font-medium text-sm">{i.name}</div><div className="text-xs text-[#5a6180]">{i.desc}</div></div>
              <button className="btn-ghost text-xs py-1.5">Connect</button>
            </div>
          ))}
        </div>
      )}

      <Modal open={userModal} onClose={()=>setUserModal(false)} title="Add New User" size="sm"
        footer={<><button className="btn-ghost text-sm" onClick={()=>setUserModal(false)}>Cancel</button><button className="btn-primary text-sm" onClick={saveUser} disabled={saving}>{saving?'Creating...':'Create User'}</button></>}>
        <div className="space-y-3">
          {[['Full Name','name','text'],['Email','email','email'],['Phone','phone','tel'],['Password','password','password']].map(([l,f,t])=>(
            <div key={f}>
              <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">{l}</label>
              <input type={t} className="input" value={uForm[f]||''} onChange={e=>setUForm(u=>({...u,[f]:e.target.value}))} placeholder={l} />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium text-[#8b92a8] mb-1.5">Role</label>
            <select className="select w-full" value={uForm.role} onChange={e=>setUForm(u=>({...u,role:e.target.value}))}>
              {['super_admin','admin','manager','staff','viewer'].map(r=><option key={r} value={r}>{r.replace('_',' ')}</option>)}
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
Settings.getLayout = (page) => <Layout>{page}</Layout>;
