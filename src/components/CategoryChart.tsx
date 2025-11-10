import { categoryData } from '../data/mockData';
import { useTheme } from '../contexts/ThemeContext';

export default function CategoryChart() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  let currentAngle = 0;
  const radius = 80;
  const centerX = 120;
  const centerY = 120;
  const innerRadius = 50;

  const createArc = (startAngle: number, endAngle: number) => {
    const x1 = centerX + radius * Math.cos((startAngle * Math.PI) / 180);
    const y1 = centerY + radius * Math.sin((startAngle * Math.PI) / 180);
    const x2 = centerX + radius * Math.cos((endAngle * Math.PI) / 180);
    const y2 = centerY + radius * Math.sin((endAngle * Math.PI) / 180);
    const x3 = centerX + innerRadius * Math.cos((endAngle * Math.PI) / 180);
    const y3 = centerY + innerRadius * Math.sin((endAngle * Math.PI) / 180);
    const x4 = centerX + innerRadius * Math.cos((startAngle * Math.PI) / 180);
    const y4 = centerY + innerRadius * Math.sin((startAngle * Math.PI) / 180);

    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4} Z`;
  };

  return (
    <div className={`rounded-xl p-6 border transition-colors ${
      isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <h3 className={`text-lg font-semibold mb-6 transition-colors ${
        isDark ? 'text-gray-100' : 'text-gray-900'
      }`}>
        Sales by product category
      </h3>

      <div className="flex items-center justify-center">
        <svg width="240" height="240" viewBox="0 0 240 240">
          {categoryData.map((item, index) => {
            const angle = (item.percentage / 100) * 360;
            const startAngle = currentAngle - 90;
            const endAngle = startAngle + angle;
            currentAngle += angle;

            return (
              <path
                key={index}
                d={createArc(startAngle, endAngle)}
                fill={item.color}
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-6">
        {categoryData.map((item, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
            <span className={`transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {item.category}
            </span>
            <span className={`font-medium ml-auto transition-colors ${
              isDark ? 'text-gray-200' : 'text-gray-900'
            }`}>
              {item.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
