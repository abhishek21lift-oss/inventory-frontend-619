import { useState } from 'react';
import useSWR from 'swr';
import Layout from '../components/layout/Layout';
import { Table } from '../components/shared/Table';
import { Badge, Currency } from '../components/shared';
import { invoicesAPI } from '../utils/api';
import { format } from 'date-fns';

const fetcher = () => invoicesAPI.list().then(r => r.data);

export default function Invoices() {
  const { data, isLoading } = useSWR('invoices', fetcher);
  const columns = [
    { key:'invoice_number', label:'Invoice #', render:v=><span className="font-mono text-xs text-[#4f7fff]">{v}</span> },
    { key:'customer_name', label:'Customer', render:v=><span className="font-medium text-sm">{v}</span> },
    { key:'invoice_date', label:'Date', render:v=><span className="text-xs text-[#8b92a8]">{v?format(new Date(v),'dd MMM yyyy'):'—'}</span> },
    { key:'due_date', label:'Due Date', render:v=><span className="text-xs text-[#8b92a8]">{v?format(new Date(v),'dd MMM yyyy'):'—'}</span> },
    { key:'total_amount', label:'Total', render:v=><Currency amount={v} className="font-semibold" /> },
    { key:'balance_due', label:'Balance Due', render:v=><Currency amount={v} className={parseFloat(v)>0?'text-red-400':''} /> },
    { key:'payment_status', label:'Status', render:v=><Badge status={v} /> },
  ];
  return (
    <div>
      <div className="flex justify-end mb-4">
        <button className="btn-primary text-xs py-2" onClick={()=>{}}>+ Create Invoice</button>
      </div>
      <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-[#2a3450]">
          <span className="text-xs text-[#5a6180]">{(data||[]).length} invoices</span>
        </div>
        <Table columns={columns} data={data} loading={isLoading} />
      </div>
    </div>
  );
}
Invoices.getLayout = (page) => <Layout>{page}</Layout>;
