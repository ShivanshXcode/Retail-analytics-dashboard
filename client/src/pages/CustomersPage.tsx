import { BarChart, Bar, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users } from 'lucide-react';

interface Filters {
  dateRange: { start: string; end: string };
  selectedCategory: string;
  selectedRegion: string;
}

export default function CustomersPage({ filters }: { filters: Filters }) {
  // Mock RFM segmentation data
  const rfmSegments = [
    { segment: 'Champions', count: 45, revenue: 125000, frequency: 8.2, recency: 2 },
    { segment: 'Loyal', count: 78, revenue: 98000, frequency: 6.5, recency: 8 },
    { segment: 'Potential', count: 34, revenue: 42000, frequency: 3.2, recency: 15 },
    { segment: 'At Risk', count: 28, revenue: 35000, frequency: 2.1, recency: 45 },
    { segment: 'Lost', count: 15, revenue: 12000, frequency: 0.8, recency: 120 },
  ];

  const topCustomers = [
    { id: 'C-001', name: 'Acme Corp', revenue: 28500, orders: 12, segment: 'Champion' },
    { id: 'C-002', name: 'TechStart Inc', revenue: 24300, orders: 10, segment: 'Champion' },
    { id: 'C-003', name: 'Global Retail', revenue: 19800, orders: 8, segment: 'Loyal' },
    { id: 'C-004', name: 'Fashion Hub', revenue: 18200, orders: 7, segment: 'Loyal' },
    { id: 'C-005', name: 'Smart Solutions', revenue: 15600, orders: 6, segment: 'Loyal' },
  ];

  const purchaseFrequency = [
    { range: '1-5', count: 42, percentage: 21 },
    { range: '6-10', count: 65, percentage: 32.5 },
    { range: '11-20', count: 58, percentage: 29 },
    { range: '21-50', count: 28, percentage: 14 },
    { range: '50+', count: 7, percentage: 3.5 },
  ];

  const kpis = [
    { label: 'Total Customers', value: '200', trend: '+12%' },
    { label: 'Avg Customer LTV', value: '$2,245', trend: '+18%' },
    { label: 'Repeat Rate', value: '68%', trend: '+5%' },
    { label: 'Churn Rate', value: '7.5%', trend: '-2%' },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-pink-500">▸</span> CUSTOMER ANALYTICS <span className="text-cyan-500">▸</span>
        </h1>
        <p className="text-cyan-500 text-sm tracking-widest">RFM segmentation, behavior analysis, and lifetime value</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="kpi-card">
            <div className="kpi-label">{kpi.label}</div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="text-xs text-cyan-500">{kpi.trend}</div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RFM Segments */}
        <div className="chart-container">
          <h3 className="chart-title">Customer Segments (RFM)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={rfmSegments}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2f4f" />
              <XAxis stroke="#8892b0" dataKey="segment" />
              <YAxis stroke="#8892b0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00ffff',
                  boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
                }}
              />
              <Legend />
              <Bar dataKey="count" fill="#00ffff" radius={[4, 4, 0, 0]} />
              <Bar dataKey="revenue" fill="#ff006e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Purchase Frequency Distribution */}
        <div className="chart-container">
          <h3 className="chart-title">Purchase Frequency Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={purchaseFrequency}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2f4f" />
              <XAxis stroke="#8892b0" dataKey="range" />
              <YAxis stroke="#8892b0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00ffff',
                  boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
                }}
              />
              <Legend />
              <Bar dataKey="count" fill="#00ffff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Customers */}
      <div className="chart-container">
        <div className="flex items-center gap-2 mb-4">
          <Users size={20} className="text-cyan-500" />
          <h3 className="chart-title">Top Customers by Revenue</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Company Name</th>
                <th>Total Revenue</th>
                <th>Order Count</th>
                <th>Segment</th>
              </tr>
            </thead>
            <tbody>
              {topCustomers.map((customer, idx) => (
                <tr key={idx}>
                  <td className="font-mono text-cyan-400">{customer.id}</td>
                  <td>{customer.name}</td>
                  <td className="text-cyan-400">${customer.revenue.toLocaleString()}</td>
                  <td className="text-pink-400">{customer.orders}</td>
                  <td>
                    <span className="px-2 py-1 rounded-none text-xs font-bold uppercase tracking-wider bg-pink-500/20 text-pink-400 border border-pink-500">
                      {customer.segment}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RFM Segment Details */}
      <div className="chart-container">
        <h3 className="chart-title">RFM Segment Details</h3>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Segment</th>
                <th>Customer Count</th>
                <th>Total Revenue</th>
                <th>Avg Frequency</th>
                <th>Avg Recency (Days)</th>
              </tr>
            </thead>
            <tbody>
              {rfmSegments.map((seg, idx) => (
                <tr key={idx}>
                  <td className="font-bold text-pink-400">{seg.segment}</td>
                  <td className="text-cyan-400">{seg.count}</td>
                  <td className="text-cyan-400">${seg.revenue.toLocaleString()}</td>
                  <td className="text-cyan-400">{seg.frequency.toFixed(1)}x</td>
                  <td className="text-cyan-400">{seg.recency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
