import { useState } from 'react';
import { BarChart, LineChart, PieChart, TrendingUp } from 'lucide-react';
import SalesPage from '@/pages/SalesPage';
import InventoryPage from '@/pages/InventoryPage';
import CustomersPage from '@/pages/CustomersPage';
import ProfitPage from '@/pages/ProfitPage';
import ForecastPage from '@/pages/ForecastPage';

type Section = 'sales' | 'inventory' | 'customers' | 'profit' | 'forecast';

export default function AnalyticsDashboard() {
  const [activeSection, setActiveSection] = useState<Section>('sales');
  const [dateRange, setDateRange] = useState({ start: '2025-01-01', end: '2026-06-30' });
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedRegion, setSelectedRegion] = useState<string>('');

  const sections: { id: Section; label: string; icon: React.ReactNode }[] = [
    { id: 'sales', label: 'Sales', icon: <BarChart size={20} /> },
    { id: 'inventory', label: 'Inventory', icon: <TrendingUp size={20} /> },
    { id: 'customers', label: 'Customers', icon: <LineChart size={20} /> },
    { id: 'profit', label: 'Profit', icon: <PieChart size={20} /> },
    { id: 'forecast', label: 'Forecast', icon: <TrendingUp size={20} /> },
  ];

  const renderSection = () => {
    const filters = { dateRange, selectedCategory, selectedRegion };
    switch (activeSection) {
      case 'sales':
        return <SalesPage filters={filters} />;
      case 'inventory':
        return <InventoryPage filters={filters} />;
      case 'customers':
        return <CustomersPage filters={filters} />;
      case 'profit':
        return <ProfitPage filters={filters} />;
      case 'forecast':
        return <ForecastPage filters={filters} />;
      default:
        return <SalesPage filters={filters} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Scan line effect */}
      <div className="scan-line" />

      <div className="flex h-screen">
        {/* Sidebar Navigation */}
        <aside className="sidebar w-64 overflow-y-auto border-r-2 border-cyan-500">
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-widest">
              <span className="text-pink-500">◆</span> RETAIL <span className="text-cyan-500">◆</span>
            </h1>
            <p className="text-xs text-cyan-500 mt-1 tracking-widest">ANALYTICS NEXUS</p>
          </div>

          <nav className="sidebar-nav">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`sidebar-link w-full flex items-center gap-3 ${
                  activeSection === section.id ? 'active' : ''
                }`}
              >
                {section.icon}
                {section.label}
              </button>
            ))}
          </nav>

          {/* Filter Panel */}
          <div className="mt-12 pt-8 border-t-2 border-cyan-500">
            <h3 className="text-xs font-bold uppercase tracking-widest text-pink-500 mb-4">
              Global Filters
            </h3>

            <div className="space-y-4">
              {/* Date Range */}
              <div>
                <label className="block text-xs font-bold uppercase text-cyan-500 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) =>
                    setDateRange({ ...dateRange, start: e.target.value })
                  }
                  className="input w-full text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-cyan-500 mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) =>
                    setDateRange({ ...dateRange, end: e.target.value })
                  }
                  className="input w-full text-xs"
                />
              </div>

              {/* Category Filter */}
              <div>
                <label className="block text-xs font-bold uppercase text-cyan-500 mb-2">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="input w-full text-xs"
                >
                  <option value="">All Categories</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Apparel">Apparel</option>
                  <option value="Home & Garden">Home & Garden</option>
                  <option value="Sports & Outdoors">Sports & Outdoors</option>
                  <option value="Beauty & Personal Care">Beauty & Personal Care</option>
                </select>
              </div>

              {/* Region Filter */}
              <div>
                <label className="block text-xs font-bold uppercase text-cyan-500 mb-2">
                  Region
                </label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="input w-full text-xs"
                >
                  <option value="">All Regions</option>
                  <option value="North">North</option>
                  <option value="South">South</option>
                  <option value="East">East</option>
                  <option value="West">West</option>
                  <option value="Central">Central</option>
                </select>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-background to-muted">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}
