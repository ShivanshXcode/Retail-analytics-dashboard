import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

interface Filters {
  dateRange: { start: string; end: string };
  selectedCategory: string;
  selectedRegion: string;
}

export default function ProfitPage({ filters }: { filters: Filters }) {
  // Mock profit data
  const profitByCategory = [
    { category: 'Electronics', profit: 45000, margin: 28, revenue: 125000 },
    { category: 'Apparel', profit: 38500, margin: 39, revenue: 98000 },
    { category: 'Home & Garden', profit: 28000, margin: 32, revenue: 87000 },
    { category: 'Sports & Outdoors', profit: 22800, margin: 30, revenue: 76000 },
    { category: 'Beauty & Personal Care', profit: 19200, margin: 30, revenue: 64000 },
  ];

  const marginTrend = [
    { month: 'Jan', margin: 26.5, avgDiscount: 8.2 },
    { month: 'Feb', margin: 27.2, avgDiscount: 7.9 },
    { month: 'Mar', margin: 28.1, avgDiscount: 7.5 },
    { month: 'Apr', margin: 29.3, avgDiscount: 6.8 },
    { month: 'May', margin: 30.2, avgDiscount: 6.2 },
    { month: 'Jun', margin: 31.5, avgDiscount: 5.8 },
  ];

  const discountImpact = [
    { range: '0-5%', orders: 120, profitLoss: 0, margin: 35 },
    { range: '5-10%', orders: 280, profitLoss: 4200, margin: 28 },
    { range: '10-15%', orders: 450, profitLoss: 18000, margin: 22 },
    { range: '15-20%', orders: 280, profitLoss: 16800, margin: 16 },
    { range: '20%+', orders: 115, profitLoss: 13800, margin: 10 },
  ];

  const kpis = [
    { label: 'Total Profit', value: '$153.5K', trend: '+22%' },
    { label: 'Avg Margin', value: '32.2%', trend: '+4.1%' },
    { label: 'Profit/Order', value: '$123.24', trend: '+8.5%' },
    { label: 'Discount Impact', value: '-$52.8K', trend: '-12%' },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-pink-500">▸</span> PROFIT ANALYTICS <span className="text-cyan-500">▸</span>
        </h1>
        <p className="text-cyan-500 text-sm tracking-widest">Profitability, margins, and discount impact analysis</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="kpi-card">
            <div className="kpi-label">{kpi.label}</div>
            <div className="kpi-value">{kpi.value}</div>
            <div className={`text-xs ${kpi.trend.startsWith('-') ? 'text-red-400' : 'text-cyan-500'}`}>
              {kpi.trend}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profit by Category */}
        <div className="chart-container">
          <h3 className="chart-title">Profit by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={profitByCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2f4f" />
              <XAxis stroke="#8892b0" dataKey="category" />
              <YAxis stroke="#8892b0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00ffff',
                  boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
                }}
              />
              <Legend />
              <Bar dataKey="profit" fill="#00ffff" radius={[4, 4, 0, 0]} />
              <Bar dataKey="margin" fill="#ff006e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Margin Trend */}
        <div className="chart-container">
          <h3 className="chart-title">Profit Margin Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={marginTrend}>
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
              <Area
                type="monotone"
                dataKey="margin"
                fill="#00ffff"
                stroke="#00ffff"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Discount Impact Analysis */}
      <div className="chart-container">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={20} className="text-cyan-500" />
          <h3 className="chart-title">Discount Impact on Profitability</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Discount Range</th>
                <th>Order Count</th>
                <th>Profit Loss</th>
                <th>Margin %</th>
                <th>Recommendation</th>
              </tr>
            </thead>
            <tbody>
              {discountImpact.map((item, idx) => (
                <tr key={idx}>
                  <td className="font-mono text-cyan-400">{item.range}</td>
                  <td className="text-cyan-400">{item.orders}</td>
                  <td className={item.profitLoss > 0 ? 'text-red-400 font-bold' : 'text-cyan-400'}>
                    ${item.profitLoss.toLocaleString()}
                  </td>
                  <td className="text-cyan-400">{item.margin}%</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded-none text-xs font-bold uppercase tracking-wider ${
                        item.margin >= 30
                          ? 'bg-green-500/20 text-green-400 border border-green-500'
                          : item.margin >= 20
                            ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500'
                            : 'bg-red-500/20 text-red-400 border border-red-500'
                      }`}
                    >
                      {item.margin >= 30 ? 'Optimal' : item.margin >= 20 ? 'Caution' : 'Review'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Profitability Details */}
      <div className="chart-container">
        <h3 className="chart-title">Category Profitability Details</h3>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Revenue</th>
                <th>Profit</th>
                <th>Margin %</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {profitByCategory.map((cat, idx) => (
                <tr key={idx}>
                  <td className="font-bold text-pink-400">{cat.category}</td>
                  <td className="text-cyan-400">${cat.revenue.toLocaleString()}</td>
                  <td className="text-cyan-400">${cat.profit.toLocaleString()}</td>
                  <td className="text-cyan-400">{cat.margin}%</td>
                  <td>
                    <span className="px-2 py-1 rounded-none text-xs font-bold uppercase tracking-wider bg-green-500/20 text-green-400 border border-green-500">
                      Healthy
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
