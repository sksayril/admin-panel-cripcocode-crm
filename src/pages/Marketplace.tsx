import { Search, Grid, List, SlidersHorizontal } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const products = [
  { id: 1, name: 'Modern Sofa', category: 'Living room', price: 1250, image: 'from-blue-400 to-blue-600', stock: 12 },
  { id: 2, name: 'Dining Table', category: 'Dining room', price: 850, image: 'from-orange-400 to-orange-600', stock: 8 },
  { id: 3, name: 'Office Chair', category: 'Office', price: 450, image: 'from-green-400 to-green-600', stock: 24 },
  { id: 4, name: 'Bed Frame', category: 'Bedroom', price: 680, image: 'from-purple-400 to-purple-600', stock: 15 },
  { id: 5, name: 'Kitchen Cabinet', category: 'Kitchen', price: 1400, image: 'from-pink-400 to-pink-600', stock: 6 },
  { id: 6, name: 'Bookshelf', category: 'Office', price: 320, image: 'from-teal-400 to-teal-600', stock: 18 },
];

export default function Marketplace() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className={`text-3xl font-bold transition-colors ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
            Marketplace
          </h1>
          <p className={`mt-1 transition-colors ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Browse and manage products
          </p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg shadow-green-500/30">
          <span className="font-medium">Add Product</span>
        </button>
      </div>

      <div className={`rounded-xl border p-6 mb-6 transition-colors ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                  isDark 
                    ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <SlidersHorizontal size={20} />
            <span>Filters</span>
          </button>
          <div className="flex gap-2 border border-gray-300 rounded-lg p-1">
            <button className="p-2 bg-teal-50 text-teal-600 rounded">
              <Grid size={20} />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <List size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div 
            key={product.id} 
            className={`rounded-xl border overflow-hidden hover:shadow-lg transition-all group ${
              isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}
          >
            <div className={`h-48 bg-gradient-to-br ${product.image} flex items-center justify-center`}>
              <div className="text-white text-6xl font-light opacity-50">
                {product.name.charAt(0)}
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className={`font-semibold text-lg transition-colors ${
                    isDark ? 'text-gray-100' : 'text-gray-900'
                  }`}>
                    {product.name}
                  </h3>
                  <p className={`text-sm transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {product.category}
                  </p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  product.stock > 15 
                    ? isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700' :
                  product.stock > 10 
                    ? isDark ? 'bg-yellow-900/30 text-yellow-400' : 'bg-yellow-100 text-yellow-700' :
                  isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-700'
                }`}>
                  {product.stock} in stock
                </span>
              </div>
              <div className={`flex items-center justify-between mt-4 pt-4 border-t transition-colors ${
                isDark ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <span className={`text-2xl font-bold transition-colors ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>
                  ${product.price}
                </span>
                <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-colors text-sm font-medium">
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
