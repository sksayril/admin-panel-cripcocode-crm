import { countryData } from '../data/mockData';
import { useTheme } from '../contexts/ThemeContext';

export default function CountryChart() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const maxPercentage = Math.max(...countryData.map(c => c.percentage));

  return (
    <div className={`rounded-xl p-6 border transition-colors ${
      isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <h3 className={`text-lg font-semibold mb-6 transition-colors ${
        isDark ? 'text-gray-100' : 'text-gray-900'
      }`}>
        Sales by countries
      </h3>

      <div className="space-y-4">
        {countryData.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <span className={`text-sm w-20 transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {item.country}
            </span>
            <div className={`flex-1 rounded-full h-2 overflow-hidden transition-colors ${
              isDark ? 'bg-gray-700' : 'bg-gray-100'
            }`}>
              <div
                className="h-full bg-gradient-to-r from-green-400 to-emerald-600 rounded-full transition-all"
                style={{ width: `${(item.percentage / maxPercentage) * 100}%` }}
              ></div>
            </div>
            <span className={`text-sm font-semibold w-8 text-right transition-colors ${
              isDark ? 'text-gray-200' : 'text-gray-900'
            }`}>
              {item.percentage}%
            </span>
          </div>
        ))}
      </div>

      <div className={`mt-6 pt-6 border-t transition-colors ${
        isDark ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <div className="flex items-center justify-center gap-2">
          <div className={`w-24 h-24 rounded-lg p-2 transition-colors ${
            isDark 
              ? 'bg-gradient-to-br from-green-900/30 to-emerald-900/30' 
              : 'bg-gradient-to-br from-green-100 to-emerald-200'
          }`}>
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path d="M20,50 L40,30 L60,40 L80,20" stroke={isDark ? "#10B981" : "#14B8A6"} strokeWidth="3" fill="none" />
              <path d="M20,50 L40,30 L60,40 L80,20 L80,80 L20,80 Z" fill={isDark ? "#10B981" : "#14B8A6"} fillOpacity="0.2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
