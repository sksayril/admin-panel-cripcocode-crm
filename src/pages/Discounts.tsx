import { Plus, Tag, Percent } from 'lucide-react';

const discounts = [
  { id: '1', code: 'SUMMER25', type: 'percentage', value: 25, usage: 145, limit: 500, status: 'active', expires: '2024-12-31' },
  { id: '2', code: 'FIRST50', type: 'fixed', value: 50, usage: 89, limit: 200, status: 'active', expires: '2024-11-30' },
  { id: '3', code: 'WELCOME10', type: 'percentage', value: 10, usage: 456, limit: 1000, status: 'active', expires: '2024-12-31' },
  { id: '4', code: 'OLDCODE', type: 'percentage', value: 15, usage: 50, limit: 50, status: 'expired', expires: '2024-10-31' },
];

export default function Discounts() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Discounts</h1>
          <p className="text-gray-500 mt-1">Manage promotional codes and offers</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white px-6 py-3 rounded-lg hover:from-teal-600 hover:to-teal-700 transition-all shadow-lg shadow-teal-500/30">
          <Plus size={20} />
          <span className="font-medium">Create Discount</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Tag className="text-teal-600" size={24} />
            <span className="text-sm font-medium text-gray-600">Active Codes</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">3</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Percent className="text-blue-600" size={24} />
            <span className="text-sm font-medium text-gray-600">Total Usage</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">690</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Tag className="text-orange-600" size={24} />
            <span className="text-sm font-medium text-gray-600">Total Savings</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">$24.5K</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Code</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Value</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Usage</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Expires</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {discounts.map((discount) => (
                <tr key={discount.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Tag className="text-teal-600" size={16} />
                      <span className="font-mono font-medium text-gray-900">{discount.code}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-700 capitalize">{discount.type}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-gray-900">
                      {discount.type === 'percentage' ? `${discount.value}%` : `$${discount.value}`}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-100 rounded-full h-2 w-24">
                        <div
                          className="h-full bg-teal-600 rounded-full"
                          style={{ width: `${(discount.usage / discount.limit) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{discount.usage}/{discount.limit}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                      discount.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {discount.status.charAt(0).toUpperCase() + discount.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{discount.expires}</td>
                  <td className="px-6 py-4">
                    <button className="text-teal-600 hover:text-teal-700 font-medium text-sm">
                      Edit
                    </button>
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
