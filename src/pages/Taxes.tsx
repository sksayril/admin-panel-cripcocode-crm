import { FileText, Calculator, Download, Calendar } from 'lucide-react';

const taxRecords = [
  { id: 'TAX-001', period: 'Q4 2024', type: 'Sales Tax', amount: 12500, status: 'paid', dueDate: '2024-12-15', paidDate: '2024-12-10' },
  { id: 'TAX-002', period: 'Q4 2024', type: 'Income Tax', amount: 45000, status: 'pending', dueDate: '2025-01-15', paidDate: '-' },
  { id: 'TAX-003', period: 'Q3 2024', type: 'Sales Tax', amount: 11800, status: 'paid', dueDate: '2024-09-15', paidDate: '2024-09-12' },
  { id: 'TAX-004', period: 'Q3 2024', type: 'Income Tax', amount: 42000, status: 'paid', dueDate: '2024-10-15', paidDate: '2024-10-10' },
];

export default function Taxes() {
  const totalPaid = taxRecords
    .filter(t => t.status === 'paid')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalPending = taxRecords
    .filter(t => t.status === 'pending')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Taxes</h1>
          <p className="text-gray-500 mt-1">Tax management and reports</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-all">
            <Download size={20} />
            <span className="font-medium">Export</span>
          </button>
          <button className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white px-6 py-3 rounded-lg hover:from-teal-600 hover:to-teal-700 transition-all shadow-lg shadow-teal-500/30">
            <Calculator size={20} />
            <span className="font-medium">Calculate Tax</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="text-blue-600" size={24} />
            <span className="text-sm font-medium text-gray-600">Total Paid</span>
          </div>
          <div className="text-3xl font-bold text-green-600">${totalPaid.toLocaleString()}</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="text-orange-600" size={24} />
            <span className="text-sm font-medium text-gray-600">Pending</span>
          </div>
          <div className="text-3xl font-bold text-orange-600">${totalPending.toLocaleString()}</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Calculator className="text-purple-600" size={24} />
            <span className="text-sm font-medium text-gray-600">Total Tax</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">${(totalPaid + totalPending).toLocaleString()}</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Tax Records</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tax ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Period</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Amount</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Due Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Paid Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {taxRecords.map((tax) => (
                <tr key={tax.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{tax.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{tax.period}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{tax.type}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">${tax.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                      tax.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {tax.status.charAt(0).toUpperCase() + tax.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{tax.dueDate}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{tax.paidDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

