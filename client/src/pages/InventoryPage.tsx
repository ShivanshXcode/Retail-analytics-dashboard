import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle } from 'lucide-react';

interface Filters {
  dateRange: { start: string; end: string };
  selectedCategory: string;
  selectedRegion: string;
}

export default function InventoryPage({ filters }: { filters: Filters }) {
  // Mock inventory data
  const stockLevels = [
    { category: 'Electronics', current: 245, optimal: 300, turnover: 8.2 },
    { category: 'Apparel', current: 412, optimal: 400, turnover: 12.5 },
    { category: 'Home & Garden', current: 156, optimal: 200, turnover: 4.3 },
    { category: 'Sports & Outdoors', current: 289, optimal: 350, turnover: 9.7 },
    { category: 'Beauty & Personal Care', current: 523, optimal: 500, turnover: 15.8 },
  ];

  const lowStockAlerts = [
    { sku: 'SKU-0017', name: 'Sofa Sectional', current: 2, minLevel: 5, status: 'critical' },
    { sku: 'SKU-0020', name: 'Rug Persian', current: 4, minLevel: 10, status: 'warning' },
    { sku: 'SKU-0030', name: 'Bicycle Mountain', current: 3, minLevel: 8, status: 'critical' },
    { sku: 'SKU-0018', name: 'Dining Table', current: 6, minLevel: 12, status: 'warning' },
  ];

  const turnoverTrend = [
    { month: 'Jan', rate: 7.2 },
    { month: 'Feb', rate: 7.8 },
    { month: 'Mar', rate: 8.1 },
    { month: 'Apr', rate: 8.9 },
    { month: 'May', rate: 9.4 },
    { month: 'Jun', rate: 10.2 },
  ];

  const kpis = [
    { label: 'Total SKUs', value: '40', trend: '+0%' },
    { label: 'Low Stock Items', value: '4', trend: '-2' },
    { label: 'Avg Turnover', value: '10.1x', trend: '+15%' },
    { label: 'Stock Value', value: '$285K', trend: '+8%' },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-pink-500">▸</span> INVENTORY ANALYTICS <span className="text-cyan-500">▸</span>
        </h1>
        <p className="text-cyan-500 text-sm tracking-widest">Stock levels, turnover, and reorder management</p>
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
        {/* Stock Levels by Category */}
        <div className="chart-container">
          <h3 className="chart-title">Stock Levels by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stockLevels}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2f4f" />
              <XAxis stroke="#8892b0" />
              <YAxis stroke="#8892b0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00ffff',
                  boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
                }}
              />
              <Legend />
              <Bar dataKey="current" fill="#00ffff" radius={[4, 4, 0, 0]} />
              <Bar dataKey="optimal" fill="#ff006e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Inventory Turnover Trend */}
        <div className="chart-container">
          <h3 className="chart-title">Inventory Turnover Rate</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={turnoverTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2f4f" />
              <XAxis stroke="#8892b0" />
              <YAxis stroke="#8892b0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00ffff',
                  boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="#00ffff"
                strokeWidth={3}
                dot={{ fill: '#ff006e', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Low Stock Alerts */}
      <div className="chart-container border-2 border-red-500">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle size={20} className="text-red-500" />
          <h3 className="chart-title">Low Stock Alerts</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Product Name</th>
                <th>Current Stock</th>
                <th>Min Level</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {lowStockAlerts.map((item, idx) => (
                <tr key={idx}>
                  <td className="font-mono text-cyan-400">{item.sku}</td>
                  <td>{item.name}</td>
                  <td className={item.status === 'critical' ? 'text-red-500 font-bold' : 'text-yellow-500'}>
                    {item.current}
                  </td>
                  <td className="text-cyan-400">{item.minLevel}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded-none text-xs font-bold uppercase tracking-wider ${
                        item.status === 'critical'
                          ? 'bg-red-500/20 text-red-400 border border-red-500'
                          : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
