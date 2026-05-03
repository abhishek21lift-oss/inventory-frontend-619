import { useState } from 'react';
import useSWR from 'swr';
import Layout from '../components/layout/Layout';
import { reportsAPI } from '../utils/api';
import { Currency } from '../components/shared';

const TABS = ['Inventory Valuation','Sales Report','Purchase Report','GST Report','Stock Movement'];

export default function Reports() {
  const [tab, setTab] = useState(0);
  const [dateFrom, setDateFrom] = useState(() => {
    const d = new Date(); d.setDate(1);
    return d.toISOString().split('T')[0];
  });
  const [dateTo, setDateTo] = useState(new Date().toISOString().split('T')[0]);

  const { data: invVal } = useSWR(tab===0?'inv-val':null, () => reportsAPI.inventoryValuation().then(r=>r.data));
  const { data: sales } = useSWR(tab===1?`sales-${dateFrom}-${dateTo}`:null, () => reportsAPI.sales({ date_from:dateFrom, date_to:dateTo }).then(r=>r.data));
  const { data: purchase } = useSWR(tab===2?`purch-${dateFrom}-${dateTo}`:null, () => reportsAPI.purchases({ date_from:dateFrom, date_to:dateTo }).then(r=>r.data));
  const { data: gst } = useSWR(tab===3?`gst-${dateFrom}-${dateTo}`:null, () => reportsAPI.gst({ date_from:dateFrom, date_to:dateTo }).then(r=>r.data));
  const { data: movement } = useSWR(tab===4?'movement':null, () => reportsAPI.stockMovement().then(r=>r.data));

  return (
    <div>
      {/* Tab bar */}
      <div className="flex gap-1 mb-5 bg-[#161b27] border border-[#2a3450] rounded-xl p-1 w-fit">
        {TABS.map((t, i) => (
          <button key={t} onClick={() => setTab(i)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${i===tab?'bg-[#4f7fff] text-white':'text-[#5a6180] hover:text-[#8b92a8]'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Date range (for date-based tabs) */}
      {tab > 0 && tab < 4 && (
        <div className="flex items-center gap-2 mb-4">
          <label className="text-xs text-[#8b92a8]">From</label>
          <input type="date" className="input w-36 py-1.5 text-xs" value={dateFrom} onChange={e=>setDateFrom(e.target.value)} />
          <label className="text-xs text-[#8b92a8]">To</label>
          <input type="date" className="input w-36 py-1.5 text-xs" value={dateTo} onChange={e=>setDateTo(e.target.value)} />
          <button className="btn-ghost text-xs py-1.5">⬇ Export</button>
        </div>
      )}

      {/* Inventory Valuation */}
      {tab===0 && invVal && (
        <div>
          <div className="grid grid-cols-4 gap-3 mb-5">
            {[
              ['Total Items', invVal.summary?.total_items, '#4f7fff'],
              ['Cost Value', `₹${((invVal.summary?.total_cost_value||0)/100000).toFixed(1)}L`, '#22c55e'],
              ['Selling Value', `₹${((invVal.summary?.total_selling_value||0)/100000).toFixed(1)}L`, '#a855f7'],
              ['Potential Profit', `₹${((invVal.summary?.potential_profit||0)/100000).toFixed(1)}L`, '#f59e0b'],
            ].map(([l,v,c])=>(
              <div key={l} className="card text-center py-4">
                <div className="text-xl font-bold font-mono" style={{color:c}}>{v}</div>
                <div className="text-xs text-[#5a6180] mt-1">{l}</div>
              </div>
            ))}
          </div>
          <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#2a3450] font-semibold text-sm">Item-wise Valuation</div>
            <table className="w-full">
              <thead><tr>
                {['Item','SKU','HSN','Qty','Cost Price','Selling Price','Cost Value','Selling Value','Margin'].map(h=><th key={h} className="th">{h}</th>)}
              </tr></thead>
              <tbody>
                {(invVal.items||[]).map(item=>{
                  const margin = item.total_cost_value > 0 ? ((item.potential_profit/item.total_cost_value)*100).toFixed(1) : 0;
                  return (
                    <tr key={item.id} className="table-row">
                      <td className="td font-medium">{item.name}</td>
                      <td className="td font-mono text-xs text-[#4f7fff]">{item.sku}</td>
                      <td className="td text-xs text-[#8b92a8]">{item.hsn_code||'—'}</td>
                      <td className="td font-mono">{item.total_qty} {item.uom}</td>
                      <td className="td"><Currency amount={item.cost_price} /></td>
                      <td className="td"><Currency amount={item.selling_price} /></td>
                      <td className="td"><Currency amount={item.total_cost_value} /></td>
                      <td className="td"><Currency amount={item.total_selling_value} /></td>
                      <td className="td">
                        <span className={`text-xs font-medium ${parseFloat(margin)>20?'text-green-400':parseFloat(margin)>0?'text-amber-400':'text-red-400'}`}>
                          {margin}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sales Report */}
      {tab===1 && sales && (
        <div>
          <div className="grid grid-cols-4 gap-3 mb-5">
            {[
              ['Total Orders', sales.summary?.total_orders, '#4f7fff'],
              ['Revenue', `₹${((sales.summary?.total_revenue||0)/100000).toFixed(1)}L`, '#22c55e'],
              ['GST Collected', `₹${((sales.summary?.total_gst||0)/100000).toFixed(1)}L`, '#a855f7'],
              ['Avg Order', `₹${parseInt(sales.summary?.avg_order_value||0).toLocaleString('en-IN')}`, '#f59e0b'],
            ].map(([l,v,c])=>(
              <div key={l} className="card text-center py-4">
                <div className="text-xl font-bold font-mono" style={{color:c}}>{v}</div>
                <div className="text-xs text-[#5a6180] mt-1">{l}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[#2a3450] font-semibold text-sm">Top Customers</div>
              <table className="w-full"><thead><tr><th className="th">Customer</th><th className="th">Orders</th><th className="th">Revenue</th></tr></thead>
                <tbody>{(sales.byCustomer||[]).map(c=><tr key={c.customer_name} className="table-row"><td className="td font-medium">{c.customer_name}</td><td className="td">{c.orders}</td><td className="td"><Currency amount={c.revenue} /></td></tr>)}</tbody>
              </table>
            </div>
            <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[#2a3450] font-semibold text-sm">Top Items</div>
              <table className="w-full"><thead><tr><th className="th">Item</th><th className="th">Qty Sold</th><th className="th">Revenue</th></tr></thead>
                <tbody>{(sales.byItem||[]).map(i=><tr key={i.name} className="table-row"><td className="td font-medium">{i.name}</td><td className="td font-mono">{parseInt(i.qty_sold)}</td><td className="td"><Currency amount={i.revenue} /></td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* GST Report */}
      {tab===3 && gst && (
        <div>
          <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#2a3450] font-semibold text-sm">GST Summary ({dateFrom} to {dateTo})</div>
            <table className="w-full">
              <thead><tr><th className="th">GST Rate</th><th className="th">Taxable Value</th><th className="th">CGST</th><th className="th">SGST</th><th className="th">Total GST</th></tr></thead>
              <tbody>
                {(gst.gstBreakdown||[]).map(g=>(
                  <tr key={g.gst_rate} className="table-row">
                    <td className="td"><span className="font-mono font-semibold text-[#4f7fff]">{g.gst_rate}%</span></td>
                    <td className="td"><Currency amount={g.taxable_value} /></td>
                    <td className="td"><Currency amount={g.cgst} /></td>
                    <td className="td"><Currency amount={g.sgst} /></td>
                    <td className="td font-semibold"><Currency amount={g.gst_collected} /></td>
                  </tr>
                ))}
                {!gst.gstBreakdown?.length && <tr><td className="td text-[#5a6180] text-center" colSpan={5}>No GST data for this period</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Stock Movement */}
      {tab===4 && (
        <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-[#2a3450] font-semibold text-sm">Stock Movement Log</div>
          <table className="w-full">
            <thead><tr><th className="th">Item</th><th className="th">Warehouse</th><th className="th">Type</th><th className="th">Qty</th><th className="th">Before</th><th className="th">After</th><th className="th">By</th><th className="th">Date</th></tr></thead>
            <tbody>
              {(movement||[]).slice(0,50).map(m=>(
                <tr key={m.id} className="table-row">
                  <td className="td"><div className="font-medium text-sm">{m.item_name}</div><div className="text-[10px] text-[#5a6180] font-mono">{m.sku}</div></td>
                  <td className="td text-xs text-[#8b92a8]">{m.warehouse_name}</td>
                  <td className="td"><span className="text-xs bg-[#252d42] px-1.5 py-0.5 rounded">{m.transaction_type?.replace(/_/g,' ')}</span></td>
                  <td className="td font-mono text-xs">{m.quantity > 0 ? '+' : ''}{m.quantity}</td>
                  <td className="td font-mono text-xs text-[#8b92a8]">{m.quantity_before}</td>
                  <td className="td font-mono text-xs text-[#22c55e]">{m.quantity_after}</td>
                  <td className="td text-xs text-[#8b92a8]">{m.user_name||'System'}</td>
                  <td className="td text-xs text-[#5a6180]">{m.created_at?new Date(m.created_at).toLocaleString('en-IN'):'—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Purchase Report */}
      {tab===2 && purchase && (
        <div>
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[['Total POs', purchase.summary?.total_pos, '#4f7fff'],['Total Spend', `₹${((purchase.summary?.total_spend||0)/100000).toFixed(1)}L`, '#22c55e'],['GST Paid', `₹${((purchase.summary?.total_gst||0)/100000).toFixed(1)}L`, '#a855f7']].map(([l,v,c])=>(
              <div key={l} className="card text-center py-4"><div className="text-xl font-bold font-mono" style={{color:c}}>{v}</div><div className="text-xs text-[#5a6180] mt-1">{l}</div></div>
            ))}
          </div>
          <div className="bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#2a3450] font-semibold text-sm">Spend by Vendor</div>
            <table className="w-full"><thead><tr><th className="th">Vendor</th><th className="th">POs</th><th className="th">Spend</th></tr></thead>
              <tbody>{(purchase.byVendor||[]).map(v=><tr key={v.vendor_name} className="table-row"><td className="td font-medium">{v.vendor_name}</td><td className="td">{v.pos}</td><td className="td"><Currency amount={v.spend} /></td></tr>)}</tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
Reports.getLayout = (page) => <Layout>{page}</Layout>;
