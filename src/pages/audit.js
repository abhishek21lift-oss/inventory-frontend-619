import { useState } from 'react';
import useSWR from 'swr';
import Layout from '../components/layout/Layout';
import { Table } from '../components/shared/Table';
import { auditAPI } from '../utils/api';

const fetcher = (p) => auditAPI.list(p).then(r => r.data);

export default function Audit() {
  const [filters, setFilters] = useState({ entity_type:'' });
  const { data, isLoading } = useSWR(JSON.stringify(filters), () => fetcher(filters));

  const columns = [
    { key:'action', label:'Action', render:v=><span className="text-xs bg-[#252d42] px-2 py-0.5 rounded font-mono">{v}</span> },
    { key:'entity_type', label:'Entity', render:v=><span className="text-xs text-[#8b92a8]">{v}</span> },
    { key:'entity_id', label:'ID', render:v=><span className="font-mono text-[10px] text-[#5a6180]">{v?.slice(0,8)+'...'||'—'}</span> },
    { key:'user_name', label:'By', render:v=><span className="text-xs">{v||'System'}</span> },
    { key:'ip_address', label:'IP', render:v=><span className="font-mono text-xs text-[#5a6180]">{v||'—'}</span> },
    { key:'created_at', label:'Time', render:v=><span className="text-xs text-[#8b92a8]">{v?new Date(v).toLocaleString('en-IN'):'—'}</span> },
  ];

  const ENTITY_TYPES = ['item','sales_order','purchase_order','customer','vendor','warehouse','invoice','payment','shipment'];

  return (
    <div>
      <div className="flex gap-2.5 mb-4">
        <select className="select text-xs py-2" value={filters.entity_type} onChange={e=>setFilters(f=>({...f,entity_type:e.target.value}))}>
          <option value="">All Entities</option>
          {ENTITY_TYPES.map(e=><option key={e} value={e}>{e}</option>)}
        </select>
        <button className="btn-ghost text-xs py-2">⬇ Export Logs</button>
      </div>
      <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-[#2a3450] flex items-center gap-2">
          <span className="font-semibold text-sm">Audit Trail</span>
          <span className="text-xs text-[#5a6180] bg-[#252d42] px-2 py-0.5 rounded">{(data||[]).length} entries</span>
        </div>
        <Table columns={columns} data={data} loading={isLoading} />
      </div>
    </div>
  );
}
Audit.getLayout = (page) => <Layout>{page}</Layout>;
