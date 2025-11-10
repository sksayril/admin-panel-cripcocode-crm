import { DollarSign, TrendingUp, TrendingDown, FileText } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const transactions = [
  { id: 'TXN-001', date: '2024-11-05', description: 'Product Sales', amount: 12500, type: 'income', category: 'Sales' },
  { id: 'TXN-002', date: '2024-11-04', description: 'Office Supplies', amount: -450, type: 'expense', category: 'Operations' },
  { id: 'TXN-003', date: '2024-11-03', description: 'Service Revenue', amount: 3200, type: 'income', category: 'Services' },
  { id: 'TXN-004', date: '2024-11-02', description: 'Marketing Campaign', amount: -1800, type: 'expense', category: 'Marketing' },
  { id: 'TXN-005', date: '2024-11-01', description: 'Product Sales', amount: 8900, type: 'income', category: 'Sales' },
];

export default function Ledger() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = Math.abs(transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0));
  
  const netBalance = totalIncome - totalExpenses;

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className={`text-3xl font-bold transition-colors ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
            Ledger
          </h1>
          <p className={`mt-1 transition-colors ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Financial records and transactions
          </p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg shadow-green-500/30">
          <FileText size={20} />
          <span className="font-medium">Export Report</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className={`rounded-xl p-6 border transition-colors ${
          isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-green-600" size={24} />
            <span className={`text-sm font-medium transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Total Income
            </span>
          </div>
          <div className={`text-3xl font-bold transition-colors ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}>
            ${totalIncome.toLocaleString()}
          </div>
        </div>
        <div className={`rounded-xl p-6 border transition-colors ${
          isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <div className="flex items-center gap-3 mb-2">
            <TrendingDown className="text-red-600" size={24} />
            <span className={`text-sm font-medium transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Total Expenses
            </span>
          </div>
          <div className={`text-3xl font-bold transition-colors ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}>
            ${totalExpenses.toLocaleString()}
          </div>
        </div>
        <div className={`rounded-xl p-6 border transition-colors ${
          isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="text-blue-600" size={24} />
            <span className={`text-sm font-medium transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Net Balance
            </span>
          </div>
          <div className={`text-3xl font-bold ${netBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ${netBalance.toLocaleString()}
          </div>
        </div>
      </div>

      <div className={`rounded-xl border overflow-hidden transition-colors ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className={`p-6 border-b transition-colors ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <h3 className={`text-lg font-semibold transition-colors ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}>
            Recent Transactions
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={`border-b transition-colors ${
              isDark ? 'bg-gray-700/50 border-gray-700' : 'bg-gray-50 border-gray-200'
            }`}>
              <tr>
                <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                  isDark ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Transaction ID
                </th>
                <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                  isDark ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Date
                </th>
                <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                  isDark ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Description
                </th>
                <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                  isDark ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Category
                </th>
                <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                  isDark ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className={`divide-y transition-colors ${
              isDark ? 'divide-gray-700' : 'divide-gray-200'
            }`}>
              {transactions.map((transaction) => (
                <tr 
                  key={transaction.id} 
                  className={`transition-colors ${
                    isDark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'
                  }`}
                >
                  <td className={`px-6 py-4 text-sm font-medium transition-colors ${
                    isDark ? 'text-gray-200' : 'text-gray-900'
                  }`}>
                    {transaction.id}
                  </td>
                  <td className={`px-6 py-4 text-sm transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {transaction.date}
                  </td>
                  <td className={`px-6 py-4 text-sm transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {transaction.description}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      isDark 
                        ? 'bg-gray-700 text-gray-300' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {transaction.category}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-sm font-semibold ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}${Math.abs(transaction.amount).toLocaleString()}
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

