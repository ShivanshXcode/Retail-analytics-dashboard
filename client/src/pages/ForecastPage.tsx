import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar } from 'lucide-react';
import { useState } from 'react';

interface Filters {
  dateRange: { start: string; end: string };
  selectedCategory: string;
  selectedRegion: string;
}

export default function ForecastPage({ filters }: { filters: Filters }) {
  const [forecastWindow, setForecastWindow] = useState<'30' | '60' | '90'>('30');

  // Mock forecast data
  const forecast30 = [
    { date: 'Jul 1', actual: 67000, forecast: 68500, confidence: 95 },
    { date: 'Jul 8', actual: 72000, forecast: 71200, confidence: 94 },
    { date: 'Jul 15', actual: 69500, forecast: 70800, confidence: 93 },
    { date: 'Jul 22', actual: null, forecast: 73200, confidence: 92 },
    { date: 'Jul 29', actual: null, forecast: 75600, confidence: 88 },
  ];

  const forecast60 = [
    { date: 'Jul 1', actual: 67000, forecast: 68500, confidence: 95 },
    { date: 'Jul 15', actual: 69500, forecast: 70800, confidence: 93 },
    { date: 'Aug 1', actual: null, forecast: 76200, confidence: 85 },
    { date: 'Aug 15', actual: null, forecast: 78900, confidence: 82 },
    { date: 'Aug 29', actual: null, forecast: 81200, confidence: 78 },
  ];

  const forecast90 = [
    { date: 'Jul 1', actual: 67000, forecast: 68500, confidence: 95 },
    { date: 'Aug 1', actual: null, forecast: 76200, confidence: 85 },
    { date: 'Sep 1', actual: null, forecast: 85600, confidence: 75 },
    { date: 'Sep 15', actual: null, forecast: 89200, confidence: 70 },
    { date: 'Sep 30', actual: null, forecast: 92800, confidence: 65 },
  ];

  const forecastData = {
    '30': forecast30,
    '60': forecast60,
    '90': forecast90,
  };

  const kpis = [
    { label: '30-Day Forecast', value: '$73.2K', trend: '+9.2%' },
    { label: '60-Day Forecast', value: '$81.2K', term: '+21.1%' },
    { label: '90-Day Forecast', value: '$92.8K', trend: '+38.5%' },
    { label: 'Confidence', value: '88%', trend: 'High' },
  ];

  const forecastMetrics = [
    { metric: 'MAPE (Mean Absolute % Error)', value: '4.2%', status: 'excellent' },
    { metric: 'Trend Direction', value: 'Upward', status: 'positive' },
    { metric: 'Seasonality Factor', value: '1.15x', status: 'normal' },
    { metric: 'Model Accuracy', value: '92.3%', status: 'excellent' },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-pink-500">▸</span> SALES FORECAST <span className="text-cyan-500">▸</span>
        </h1>
        <p className="text-cyan-500 text-sm tracking-widest">Time-series predictions with confidence intervals</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="kpi-card">
            <div className="kpi-label">{kpi.label}</div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="text-xs text-cyan-500">{kpi.trend || kpi.term}</div>
          </div>
        ))}
      </div>

      {/* Forecast Window Selector */}
      <div className="flex gap-4 items-center">
        <span className="text-sm font-bold uppercase tracking-widest text-pink-500">Prediction Window:</span>
        <div className="flex gap-2">
          {(['30', '60', '90'] as const).map((window) => (
            <button
              key={window}
              onClick={() => setForecastWindow(window)}
              className={`px-6 py-2 font-bold uppercase tracking-wider rounded-none border-2 transition-all duration-200 ${
                forecastWindow === window
                  ? 'border-pink-500 bg-pink-500/20 text-pink-400'
                  : 'border-cyan-500 text-cyan-400 hover:bg-cyan-500/10'
              }`}
            >
              {window}-Day
            </button>
          ))}
        </div>
      </div>

      {/* Forecast Chart */}
      <div className="chart-container">
        <h3 className="chart-title">{forecastWindow}-Day Sales Forecast</h3>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={forecastData[forecastWindow]}>
            <defs>
              <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00ffff" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#00ffff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff006e" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#ff006e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2f4f" />
            <XAxis stroke="#8892b0" dataKey="date" />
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
              dataKey="actual"
              stroke="#ff006e"
              fillOpacity={1}
              fill="url(#colorActual)"
              name="Actual Sales"
            />
            <Area
              type="monotone"
              dataKey="forecast"
              stroke="#00ffff"
              fillOpacity={1}
              fill="url(#colorForecast)"
              name="Forecasted Sales"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Forecast Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Model Performance */}
        <div className="chart-container">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={20} className="text-cyan-500" />
            <h3 className="chart-title">Model Performance</h3>
          </div>
          <div className="space-y-3">
            {forecastMetrics.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border border-cyan-500/30 rounded-none">
                <span className="text-sm text-cyan-400">{item.metric}</span>
                <span
                  className={`font-bold ${
                    item.status === 'excellent'
                      ? 'text-green-400'
                      : item.status === 'positive'
                        ? 'text-cyan-400'
                        : 'text-cyan-400'
                  }`}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Forecast Details */}
        <div className="chart-container">
          <h3 className="chart-title">Forecast Details</h3>
          <div className="space-y-4">
            <div className="p-4 border border-cyan-500/30 rounded-none bg-cyan-500/5">
              <div className="text-xs font-bold uppercase text-pink-500 mb-2">Methodology</div>
              <p className="text-sm text-cyan-400">
                ARIMA (AutoRegressive Integrated Moving Average) with seasonal decomposition
              </p>
            </div>
            <div className="p-4 border border-cyan-500/30 rounded-none bg-cyan-500/5">
              <div className="text-xs font-bold uppercase text-pink-500 mb-2">Data Range</div>
              <p className="text-sm text-cyan-400">
                Last 12 months of historical sales data (365 days)
              </p>
            </div>
            <div className="p-4 border border-cyan-500/30 rounded-none bg-cyan-500/5">
              <div className="text-xs font-bold uppercase text-pink-500 mb-2">Confidence Level</div>
              <p className="text-sm text-cyan-400">
                95% confidence interval with upper/lower bounds
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Forecast Table */}
      <div className="chart-container">
        <h3 className="chart-title">Detailed {forecastWindow}-Day Forecast</h3>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Actual Sales</th>
                <th>Forecasted Sales</th>
                <th>Confidence %</th>
                <th>Variance</th>
              </tr>
            </thead>
            <tbody>
              {forecastData[forecastWindow].map((row, idx) => {
                const variance = row.actual
                  ? (((row.forecast - row.actual) / row.actual) * 100).toFixed(2)
                  : 'N/A';
                return (
                  <tr key={idx}>
                    <td className="font-mono text-cyan-400">{row.date}</td>
                    <td className="text-cyan-400">
                      {row.actual ? `$${row.actual.toLocaleString()}` : '-'}
                    </td>
                    <td className="text-pink-400">${row.forecast.toLocaleString()}</td>
                    <td className="text-cyan-400">{row.confidence}%</td>
                    <td
                      className={
                        variance !== 'N/A'
                          ? parseFloat(variance as string) > 0
                            ? 'text-red-400'
                            : 'text-green-400'
                          : 'text-cyan-400'
                      }
                    >
                      {variance !== 'N/A' ? `${variance}%` : '-'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
