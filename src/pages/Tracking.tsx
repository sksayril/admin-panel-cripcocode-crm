import { Package, Truck, CheckCircle, Clock } from 'lucide-react';

const shipments = [
  { id: 'SHP-001', order: 'ORD-001', customer: 'John Doe', status: 'delivered', eta: '2024-11-05', location: 'New York, NY' },
  { id: 'SHP-002', order: 'ORD-002', customer: 'Sarah Smith', status: 'in-transit', eta: '2024-11-08', location: 'Chicago, IL' },
  { id: 'SHP-003', order: 'ORD-003', customer: 'Mike Johnson', status: 'processing', eta: '2024-11-10', location: 'Warehouse' },
  { id: 'SHP-004', order: 'ORD-005', customer: 'David Brown', status: 'pending', eta: '2024-11-12', location: 'Pending' },
];

export default function Tracking() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle className="text-green-600" size={20} />;
      case 'in-transit': return <Truck className="text-blue-600" size={20} />;
      case 'processing': return <Package className="text-orange-600" size={20} />;
      default: return <Clock className="text-gray-600" size={20} />;
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tracking</h1>
          <p className="text-gray-500 mt-1">Monitor shipment status and delivery</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="text-gray-600" size={24} />
            <span className="text-sm font-medium text-gray-600">Pending</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">1</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Package className="text-orange-600" size={24} />
            <span className="text-sm font-medium text-gray-600">Processing</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">1</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Truck className="text-blue-600" size={24} />
            <span className="text-sm font-medium text-gray-600">In Transit</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">1</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="text-green-600" size={24} />
            <span className="text-sm font-medium text-gray-600">Delivered</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">1</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Shipment ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Order ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Customer</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Location</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">ETA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {shipments.map((shipment) => (
                <tr key={shipment.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{shipment.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{shipment.order}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{shipment.customer}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(shipment.status)}
                      <span className="text-sm font-medium capitalize">{shipment.status.replace('-', ' ')}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{shipment.location}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{shipment.eta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
