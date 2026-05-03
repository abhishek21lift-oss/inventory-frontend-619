import useSWR from 'swr';
import Layout from '../components/layout/Layout';
import { Table } from '../components/shared/Table';
import { Currency } from '../components/shared';
import { paymentsAPI } from '../utils/api';
import { format } from 'date-fns';

const fetcher = () => paymentsAPI.list().then(r => r.data);

export default function Payments() {
  const { data, isLoading } = useSWR('payments', fetcher);
  const columns = [
    { key:'payment_number', label:'Payment #', render:v=><span className="font-mono text-xs text-[#4f7fff]">{v}</span> },
    { key:'payment_type', label:'Type', render:v=><span className="text-xs capitalize text-[#8b92a8]">{v}</span> },
    { key:'customer_name', label:'Customer', render:v=><span className="text-sm">{v||'—'}</span> },
    { key:'vendor_name', label:'Vendor', render:v=><span className="text-sm text-[#8b92a8]">{v||'—'}</span> },
    { key:'amount', label:'Amount', render:v=><Currency amount={v} className="font-semibold text-[#22c55e]" /> },
    { key:'payment_date', label:'Date', render:v=><span className="text-xs text-[#8b92a8]">{v?format(new Date(v),'dd MMM yyyy'):'—'}</span> },
    { key:'payment_method', label:'Method', render:v=><span className="text-xs bg-[#252d42] px-2 py-0.5 rounded text-[#8b92a8]">{v||'—'}</span> },
    { key:'reference_number', label:'Ref #', render:v=><span className="text-xs font-mono text-[#8b92a8]">{v||'—'}</span> },
  ];
  return (
    <div>
      <div className="flex justify-end mb-4">
        <button className="btn-primary text-xs py-2">+ Record Payment</button>
      </div>
      <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
        <Table columns={columns} data={data} loading={isLoading} />
      </div>
    </div>
  );
}
Payments.getLayout = (page) => <Layout>{page}</Layout>;
