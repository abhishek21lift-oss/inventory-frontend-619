import { useEffect, useRef } from 'react';
import useSWR from 'swr';
import Layout from '../components/layout/Layout';
import { KPICard, Currency, Badge } from '../components/shared';
import { dashboardAPI } from '../utils/api';
import { format } from 'date-fns';

const fetcher = () => dashboardAPI.get().then(r => r.data);

export default function Dashboard() {
  const { data, isLoading } = useSWR('dashboard', fetcher, { refreshInterval: 60000 });
  const revenueChartRef = useRef(null);
  const catChartRef = useRef(null);
  const chartInstances = useRef({});

  useEffect(() => {
    if (!data || typeof window === 'undefined') return;
    import('chart.js/auto').then(({ default: Chart }) => {
      // Destroy existing
      Object.values(chartInstances.current).forEach(c => c.destroy());
      chartInstances.current = {};

      if (revenueChartRef.current) {
        const trend = data.salesTrend || [];
        chartInstances.current.revenue = new Chart(revenueChartRef.current, {
          type: 'bar',
          data: {
            labels: trend.map(t => t.month),
            datasets: [
              {
                label: 'Revenue (L)',
                data: trend.map(t => (parseFloat(t.revenue) / 100000).toFixed(1)),
                backgroundColor: 'rgba(79,127,255,0.2)',
                borderColor: '#4f7fff',
                borderWidth: 2,
                borderRadius: 4,
                type: 'line',
                tension: 0.4,
                pointBackgroundColor: '#4f7fff',
                pointRadius: 4,
                fill: true,
              },
              {
                label: 'Orders',
                data: trend.map(t => t.order_count),
                backgroundColor: 'rgba(34,197,94,0.3)',
                borderColor: '#22c55e',
                borderWidth: 1.5,
                borderRadius: 4,
              },
            ],
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: '#2a3450' }, ticks: { color: '#5a6180', font: { size: 11 } } },
              y: { grid: { color: '#2a3450' }, ticks: { color: '#5a6180', font: { size: 11 } } },
            },
          },
        });
      }

      if (catChartRef.current) {
        const cats = data.categoryDistribution || [];
        chartInstances.current.cat = new Chart(catChartRef.current, {
          type: 'doughnut',
          data: {
            labels: cats.map(c => c.category),
            datasets: [{
              data: cats.map(c => parseFloat(c.value) || 1),
              backgroundColor: ['#4f7fff', '#22c55e', '#a855f7', '#f59e0b', '#ef4444', '#06b6d4', '#e879f9', '#8b92a8'],
              borderWidth: 0,
              hoverOffset: 4,
            }],
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            cutout: '65%',
          },
        });
      }
    });
    return () => { Object.values(chartInstances.current).forEach(c => c?.destroy()); };
  }, [data]);

  const kpis = data?.kpis || {};

  return (
    <div>
      {/* AI Insight */}
      <div className="flex gap-3 p-3.5 rounded-xl mb-5 border"
        style={{ background: 'linear-gradient(135deg,rgba(168,85,247,0.06),rgba(79,127,255,0.06))', borderColor: 'rgba(168,85,247,0.2)' }}>
        <span className="text-lg">✦</span>
        <p className="text-sm text-[#8b92a8] leading-relaxed">
          <span className="text-[#a855f7] font-medium">AI Insight: </span>
          Based on current sales velocity, <strong className="text-[#e8eaf0]">Safety Helmet Pro</strong> will exhaust in ~9 days.
          Consider placing a reorder of 200 units from <strong className="text-[#e8eaf0]">Safety First Ltd</strong>.
          {kpis.low_stock_count > 0 && ` Also, ${kpis.low_stock_count} items are below reorder level.`}
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-3.5 mb-5">
        <KPICard label="Revenue (MTD)" value={`₹${((kpis.monthly_revenue || 0) / 100000).toFixed(1)}L`} change="14.2% vs last month" changeUp icon="₹" color="blue" />
        <KPICard label="Sales Orders" value={kpis.sales_orders_count || 0} change="22 new this week" changeUp icon="📦" color="green" />
        <KPICard label="Purchase Orders" value={kpis.purchase_orders_count || 0} change="12 pending approval" icon="🚚" color="amber" />
        <KPICard label="Low Stock Items" value={(kpis.low_stock_count || 0) + (kpis.out_of_stock_count || 0)} change="Needs attention" icon="⚠" color="red" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-3.5 mb-5">
        <div className="col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-semibold text-sm text-[#e8eaf0]">Revenue & Order Trend</div>
              <div className="text-xs text-[#5a6180]">Last 8 months</div>
            </div>
            <div className="flex gap-3 text-xs text-[#8b92a8]">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-[#4f7fff]"></span>Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-[#22c55e]"></span>Orders</span>
            </div>
          </div>
          <div style={{ height: '200px' }}>
            <canvas ref={revenueChartRef} role="img" aria-label="Monthly revenue trend"></canvas>
          </div>
        </div>
        <div className="card">
          <div className="font-semibold text-sm text-[#e8eaf0] mb-4">Inventory by Category</div>
          <div style={{ height: '170px' }}>
            <canvas ref={catChartRef} role="img" aria-label="Category distribution"></canvas>
          </div>
          <div className="mt-3 space-y-1">
            {(data?.categoryDistribution || []).slice(0, 4).map((c, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded" style={{ background: ['#4f7fff','#22c55e','#a855f7','#f59e0b'][i] }}></div>
                  <span className="text-[#8b92a8]">{c.category}</span>
                </div>
                <span className="text-[#5a6180]">{c.item_count} items</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tables row */}
      <div className="grid grid-cols-3 gap-3.5">
        <div className="col-span-2 bg-[#161b27] border border-[#2a3450] rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a3450]">
            <div className="font-semibold text-sm">Recent Sales Orders</div>
            <a href="/sales" className="text-xs text-[#4f7fff] hover:underline">View All →</a>
          </div>
          <table className="w-full">
            <thead>
              <tr>
                <th className="th">Order ID</th>
                <th className="th">Customer</th>
                <th className="th">Amount</th>
                <th className="th">Status</th>
              </tr>
            </thead>
            <tbody>
              {(data?.recentOrders || []).map(o => (
                <tr key={o.id} className="table-row" onClick={() => window.location.href = '/sales'}>
                  <td className="td mono text-[#4f7fff]">{o.so_number}</td>
                  <td className="td font-medium">{o.customer_name}</td>
                  <td className="td"><Currency amount={o.total_amount} /></td>
                  <td className="td"><Badge status={o.status} /></td>
                </tr>
              ))}
              {!data?.recentOrders?.length && (
                <tr><td className="td text-[#5a6180] text-center" colSpan={4}>No orders yet</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="font-semibold text-sm text-[#e8eaf0] mb-3">Activity Feed</div>
          <div className="space-y-3">
            {(data?.recentActivity || []).slice(0, 6).map((a, i) => (
              <div key={i} className="flex gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#4f7fff] flex-shrink-0 mt-1.5"></div>
                <div>
                  <div className="text-xs text-[#8b92a8]">
                    <span className="text-[#e8eaf0] font-medium">{a.action}</span> on {a.entity_type}
                  </div>
                  <div className="text-[10px] text-[#5a6180]">by {a.user_name} · {a.created_at ? format(new Date(a.created_at), 'MMM d, HH:mm') : ''}</div>
                </div>
              </div>
            ))}
            {!data?.recentActivity?.length && (
              <div className="text-xs text-[#5a6180] text-center py-4">No recent activity</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

Dashboard.getLayout = (page) => <Layout>{page}</Layout>;
