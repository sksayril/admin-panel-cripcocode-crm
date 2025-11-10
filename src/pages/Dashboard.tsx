import { Plus } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import StatCard from '../components/StatCard';
import SalesChart from '../components/SalesChart';
import CategoryChart from '../components/CategoryChart';
import CountryChart from '../components/CountryChart';
import { statCards } from '../data/mockData';

export default function Dashboard() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className={`text-3xl font-bold transition-colors ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
            Dashboard
          </h1>
          <p className={`mt-1 transition-colors ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Welcome back, Harper!
          </p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg shadow-green-500/30">
          <Plus size={20} />
          <span className="font-medium">Add data</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card) => (
          <StatCard
            key={card.id}
            label={card.label}
            value={card.value}
            change={card.change}
            icon={card.icon}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>
        <div className="lg:col-span-1">
          <CountryChart />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryChart />
        <div className={`rounded-xl p-6 border transition-colors ${
          isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 transition-colors ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}>
            Recent Activity
          </h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${
                  isDark 
                    ? 'hover:bg-gray-700' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isDark
                    ? 'bg-gradient-to-br from-green-600/30 to-emerald-600/30'
                    : 'bg-gradient-to-br from-green-100 to-emerald-200'
                }`}>
                  <span className={`font-semibold text-sm ${
                    isDark ? 'text-green-400' : 'text-green-600'
                  }`}>
                    U{i}
                  </span>
                </div>
                <div className="flex-1">
                  <div className={`font-medium transition-colors ${
                    isDark ? 'text-gray-100' : 'text-gray-900'
                  }`}>
                    New order placed
                  </div>
                  <div className={`text-sm transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    Customer #{1000 + i} made a purchase
                  </div>
                </div>
                <div className={`text-sm transition-colors ${
                  isDark ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  {i}h ago
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
