import { salesData } from '../data/mockData';
import { useTheme } from '../contexts/ThemeContext';

export default function SalesChart() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const maxValue = Math.max(...salesData.map(d => Math.max(d.groupMargin, d.revenue)));
  const highlighted = salesData[5];

  return (
    <div className={`rounded-xl p-6 border transition-colors ${
      isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className={`text-lg font-semibold transition-colors ${
          isDark ? 'text-gray-100' : 'text-gray-900'
        }`}>
          Product sales
        </h3>
        <div className="flex gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span className={`transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Group margin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-400 rounded"></div>
            <span className={`transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Revenue
            </span>
          </div>
        </div>
      </div>

      <div className="relative h-64">
        <div className="absolute inset-0 flex items-end justify-between gap-2">
          {salesData.map((data, index) => {
            const groupHeight = (data.groupMargin / maxValue) * 100;
            const revenueHeight = (data.revenue / maxValue) * 100;
            const isHighlighted = data === highlighted;

            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-1 group">
                <div className="w-full flex gap-1 items-end h-full relative">
                  <div
                    className="flex-1 bg-blue-500 rounded-t transition-all hover:opacity-80 relative"
                    style={{ height: `${groupHeight}%` }}
                  >
                    {isHighlighted && (
                      <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg">
                        <div className="font-semibold">${data.groupMargin}k</div>
                        <div className="text-xs text-gray-300">Group margin</div>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                      </div>
                    )}
                  </div>
                  <div
                    className="flex-1 bg-orange-400 rounded-t transition-all hover:opacity-80"
                    style={{ height: `${revenueHeight}%` }}
                  ></div>
                </div>
                <div className={`text-xs mt-2 transition-colors ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {data.month}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={`flex items-center justify-center gap-2 mt-6 text-sm transition-colors ${
        isDark ? 'text-gray-400' : 'text-gray-600'
      }`}>
        <span>July period</span>
      </div>
    </div>
  );
}
