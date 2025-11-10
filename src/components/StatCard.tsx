import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, RotateCcw } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface StatCardProps {
  label: string;
  value: string;
  change: number;
  icon: string;
}

const iconMap: Record<string, React.ReactNode> = {
  'users': <Users size={20} />,
  'dollar-sign': <DollarSign size={20} />,
  'shopping-cart': <ShoppingCart size={20} />,
  'rotate-ccw': <RotateCcw size={20} />,
};

export default function StatCard({ label, value, change, icon }: StatCardProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const isPositive = change >= 0;

  return (
    <div className={`rounded-xl p-6 border hover:shadow-lg transition-all ${
      isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`flex items-center gap-2 transition-colors ${
          isDark ? 'text-gray-400' : 'text-gray-600'
        }`}>
          {iconMap[icon]}
          <span className="text-sm font-medium">{label}</span>
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div className={`text-3xl font-bold transition-colors ${
          isDark ? 'text-gray-100' : 'text-gray-900'
        }`}>
          {value}
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${
          isPositive ? 'text-green-600' : 'text-red-600'
        }`}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{Math.abs(change)}%</span>
        </div>
      </div>
    </div>
  );
}
