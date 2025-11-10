import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useTheme } from './contexts/ThemeContext';
import { useAuth } from './contexts/AuthContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import Employees from './pages/Employees';
import Tracking from './pages/Tracking';
import Discounts from './pages/Discounts';
import Ledger from './pages/Ledger';
import Taxes from './pages/Taxes';

function CompanyName() {
  const { fullAdmin } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  if (!fullAdmin?.company) return null;

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-colors ${
      isDark 
        ? 'bg-green-900/20 border-green-700/50' 
        : 'bg-green-50 border-green-200'
    }`}>
      <span className={`text-xs font-medium transition-colors ${
        isDark ? 'text-green-400' : 'text-green-700'
      }`}>
        Company:
      </span>
      <span className={`text-sm font-semibold transition-colors ${
        isDark ? 'text-green-300' : 'text-green-800'
      }`}>
        {fullAdmin.company.name}
      </span>
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { theme } = useTheme();
  const { loading } = useAuth();
  const isDark = theme === 'dark';

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors ${
        isDark ? 'bg-gray-900' : 'bg-gray-50'
      }`}>
        <div className="text-center">
          <div className={`w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4`}></div>
          <p className={`transition-colors ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={isDark ? 'dark' : 'light'}
        toastClassName="rounded-lg"
      />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className={`min-h-screen transition-colors duration-300 ${
                isDark ? 'bg-gray-900' : 'bg-gray-50'
              }`}>
                <Sidebar
                  isOpen={sidebarOpen}
                  onToggle={() => setSidebarOpen(!sidebarOpen)}
                />
                <div
                  className={`transition-all duration-300 ${
                    sidebarOpen ? 'ml-64' : 'ml-20'
                  }`}
                >
                  <header className={`border-b px-8 py-4 sticky top-0 z-20 shadow-sm transition-colors ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700' 
                      : 'bg-white border-gray-200'
                    }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className={`text-sm transition-colors ${
                          isDark ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          Time period: <span className={`font-medium transition-colors ${
                            isDark ? 'text-gray-200' : 'text-gray-900'
                          }`}>Last 30 days</span>
                        </div>
                        <CompanyName />
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`text-sm transition-colors ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}>November 7, 2025</span>
                      </div>
                    </div>
                  </header>
                  <main className="min-h-[calc(100vh-73px)]">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/marketplace" element={<Marketplace />} />
                      <Route path="/orders" element={<Orders />} />
                      <Route path="/customers" element={<Customers />} />
                      <Route path="/employees" element={<Employees />} />
                      <Route path="/tracking" element={<Tracking />} />
                      <Route path="/discounts" element={<Discounts />} />
                      <Route path="/ledger" element={<Ledger />} />
                      <Route path="/taxes" element={<Taxes />} />
                    </Routes>
                  </main>
                </div>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
