import useSWR from 'swr';
import Layout from '../components/layout/Layout';
import { Table } from '../components/shared/Table';
import { Badge } from '../components/shared';
import { shipmentsAPI } from '../utils/api';
import { format } from 'date-fns';

const fetcher = () => shipmentsAPI.list().then(r => r.data);

export default function Shipments() {
  const { data, isLoading } = useSWR('shipments', fetcher);
  const columns = [
    { key:'shipment_number', label:'Shipment #', render:v=><span className="font-mono text-xs text-[#4f7fff]">{v}</span> },
    { key:'customer_name', label:'Customer', render:v=><span className="font-medium text-sm">{v}</span> },
    { key:'warehouse_name', label:'From WH', render:v=><span className="text-xs text-[#8b92a8]">{v||'—'}</span> },
    { key:'shipment_date', label:'Shipped', render:v=><span className="text-xs text-[#8b92a8]">{v?format(new Date(v),'dd MMM yyyy'):'—'}</span> },
    { key:'expected_delivery_date', label:'Expected', render:v=><span className="text-xs text-[#8b92a8]">{v?format(new Date(v),'dd MMM yyyy'):'—'}</span> },
    { key:'carrier', label:'Carrier', render:v=><span className="text-xs">{v||'—'}</span> },
    { key:'tracking_number', label:'Tracking', render:v=><span className="text-xs font-mono text-[#4f7fff]">{v||'—'}</span> },
    { key:'status', label:'Status', render:v=><Badge status={v} /> },
  ];
  return (
    <div>
      <div className="flex justify-end mb-4">
        <button className="btn-primary text-xs py-2">+ Create Shipment</button>
      </div>
      <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
        <Table columns={columns} data={data} loading={isLoading} />
      </div>
    </div>
  );
}
Shipments.getLayout = (page) => <Layout>{page}</Layout>;
