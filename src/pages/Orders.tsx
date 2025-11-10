import { Search, Filter, Download } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { orders } from '../data/mockData';

export default function Orders() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className={`text-3xl font-bold transition-colors ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
            Orders
          </h1>
          <p className={`mt-1 transition-colors ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Manage all your customer orders
          </p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg shadow-green-500/30">
          <Download size={20} />
          <span className="font-medium">Export</span>
        </button>
      </div>

      <div className={`rounded-xl border overflow-hidden transition-colors ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className={`p-6 border-b transition-colors ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
                isDark ? 'text-gray-500' : 'text-gray-400'
              }`} size={20} />
              <input
                type="text"
                placeholder="Search orders..."
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                  isDark 
                    ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
            </div>
            <button className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${
              isDark
                ? 'border-gray-600 hover:bg-gray-700 text-gray-300'
                : 'border-gray-300 hover:bg-gray-50 text-gray-700'
            }`}>
              <Filter size={20} />
              <span>Filter</span>
            </button>
          </div>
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
                  Order ID
                </th>
                <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                  isDark ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Customer
                </th>
                <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                  isDark ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Product
                </th>
                <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                  isDark ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Amount
                </th>
                <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                  isDark ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Status
                </th>
                <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                  isDark ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Date
                </th>
              </tr>
            </thead>
            <tbody className={`divide-y transition-colors ${
              isDark ? 'divide-gray-700' : 'divide-gray-200'
            }`}>
              {orders.map((order) => (
                <tr 
                  key={order.id} 
                  className={`transition-colors ${
                    isDark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'
                  }`}
                >
                  <td className={`px-6 py-4 text-sm font-medium transition-colors ${
                    isDark ? 'text-gray-200' : 'text-gray-900'
                  }`}>
                    {order.id}
                  </td>
                  <td className={`px-6 py-4 text-sm transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {order.customer}
                  </td>
                  <td className={`px-6 py-4 text-sm transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {order.product}
                  </td>
                  <td className={`px-6 py-4 text-sm font-semibold transition-colors ${
                    isDark ? 'text-gray-200' : 'text-gray-900'
                  }`}>
                    ${order.amount}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                      order.status === 'completed' 
                        ? isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700' :
                      order.status === 'pending' 
                        ? isDark ? 'bg-yellow-900/30 text-yellow-400' : 'bg-yellow-100 text-yellow-700' :
                      isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-700'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-sm transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {order.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={`p-6 border-t flex items-center justify-between transition-colors ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <div className={`text-sm transition-colors ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Showing 1 to {orders.length} of {orders.length} orders
          </div>
          <div className="flex gap-2">
            <button className={`px-4 py-2 border rounded-lg transition-colors text-sm font-medium ${
              isDark
                ? 'border-gray-600 hover:bg-gray-700 text-gray-300'
                : 'border-gray-300 hover:bg-gray-50 text-gray-700'
            }`}>
              Previous
            </button>
            <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-colors text-sm font-medium">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
