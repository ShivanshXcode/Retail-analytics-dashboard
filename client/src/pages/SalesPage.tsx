import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Filters {
  dateRange: { start: string; end: string };
  selectedCategory: string;
  selectedRegion: string;
}

export default function SalesPage({ filters }: { filters: Filters }) {
  // Mock data for sales analytics
  const monthlyRevenue = [
    { month: 'Jan', revenue: 45000, target: 50000 },
    { month: 'Feb', revenue: 52000, target: 50000 },
    { month: 'Mar', revenue: 48000, target: 50000 },
    { month: 'Apr', revenue: 61000, target: 50000 },
    { month: 'May', revenue: 55000, target: 50000 },
    { month: 'Jun', revenue: 67000, target: 50000 },
  ];

  const categoryBreakdown = [
    { name: 'Electronics', value: 125000, fill: '#ff006e' },
    { name: 'Apparel', value: 98000, fill: '#00ffff' },
    { name: 'Home & Garden', value: 87000, fill: '#ff1493' },
    { name: 'Sports & Outdoors', value: 76000, fill: '#00ffff' },
    { name: 'Beauty & Personal Care', value: 64000, fill: '#ff006e' },
  ];

  const topProducts = [
    { name: 'Laptop Pro', sales: 45000, units: 250 },
    { name: 'Monitor 4K', sales: 38000, units: 190 },
    { name: 'Sofa Sectional', sales: 32000, units: 45 },
    { name: 'Bicycle Mountain', sales: 28000, units: 47 },
    { name: 'Perfume Luxury', sales: 22000, units: 240 },
  ];

  const kpis = [
    { label: 'Total Revenue', value: '$450,000', trend: '+12.5%' },
    { label: 'Total Orders', value: '1,245', trend: '+8.3%' },
    { label: 'Avg Order Value', value: '$361.45', trend: '+4.2%' },
    { label: 'Growth YoY', value: '23.8%', trend: '+5.1%' },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-pink-500">▸</span> SALES ANALYTICS <span className="text-cyan-500">▸</span>
        </h1>
        <p className="text-cyan-500 text-sm tracking-widest">Real-time sales performance monitoring</p>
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
        {/* Monthly Revenue Trend */}
        <div className="chart-container">
          <h3 className="chart-title">Monthly Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyRevenue}>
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
                dataKey="revenue"
                stroke="#00ffff"
                strokeWidth={2}
                dot={{ fill: '#ff006e', r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="target"
                stroke="#ff006e"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#00ffff', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Sales by Category */}
        <div className="chart-container">
          <h3 className="chart-title">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00ffff',
                  boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Products Table */}
      <div className="chart-container">
        <h3 className="chart-title">Top Performing Products</h3>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Sales Revenue</th>
                <th>Units Sold</th>
                <th>Avg Price</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, idx) => (
                <tr key={idx}>
                  <td className="font-mono">{product.name}</td>
                  <td className="text-cyan-400">${product.sales.toLocaleString()}</td>
                  <td className="text-pink-400">{product.units}</td>
                  <td className="text-cyan-400">${(product.sales / product.units).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
