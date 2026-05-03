import useSWR from 'swr';
import Layout from '../components/layout/Layout';
import { Table } from '../components/shared/Table';
import { Badge, Currency } from '../components/shared';
import { billsAPI } from '../utils/api';
import { format } from 'date-fns';

const fetcher = () => billsAPI.list().then(r => r.data);

export default function Bills() {
  const { data, isLoading } = useSWR('bills', fetcher);
  const columns = [
    { key:'bill_number', label:'Bill #', render:v=><span className="font-mono text-xs text-[#4f7fff]">{v}</span> },
    { key:'vendor_name', label:'Vendor', render:v=><span className="font-medium text-sm">{v}</span> },
    { key:'vendor_invoice_number', label:'Vendor Inv #', render:v=><span className="text-xs text-[#8b92a8]">{v||'—'}</span> },
    { key:'bill_date', label:'Date', render:v=><span className="text-xs text-[#8b92a8]">{v?format(new Date(v),'dd MMM yyyy'):'—'}</span> },
    { key:'total_amount', label:'Total', render:v=><Currency amount={v} className="font-semibold" /> },
    { key:'balance_due', label:'Balance', render:v=><Currency amount={v} className={parseFloat(v)>0?'text-red-400':''} /> },
    { key:'payment_status', label:'Status', render:v=><Badge status={v} /> },
  ];
  return (
    <div>
      <div className="flex justify-end mb-4">
        <button className="btn-primary text-xs py-2">+ Add Bill</button>
      </div>
      <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
        <Table columns={columns} data={data} loading={isLoading} />
      </div>
    </div>
  );
}
Bills.getLayout = (page) => <Layout>{page}</Layout>;
