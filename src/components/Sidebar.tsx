import { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  ShoppingCart,
  Route,
  Users,
  UserPlus,
  Tag,
  Package,
  FileText,
  Settings,
  Moon,
  Sun,
  LogOut,
  ChevronLeft,
  ChevronRight,
  User
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import ProfileModal from './ProfileModal';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  section?: string;
  gradient?: string;
}

const menuItems: MenuItem[] = [
  { 
    id: 'dashboard', 
    label: 'Dashboard', 
    icon: <LayoutDashboard size={20} />, 
    path: '/',
    section: 'MARKETING',
    gradient: 'from-green-500 to-emerald-600'
  },
  { 
    id: 'marketplace', 
    label: 'Marketplace', 
    icon: <ShoppingBag size={20} />,
    path: '/marketplace',
    gradient: 'from-green-400 to-teal-600'
  },
  { 
    id: 'orders', 
    label: 'Orders', 
    icon: <ShoppingCart size={20} />,
    path: '/orders',
    gradient: 'from-emerald-500 to-green-600'
  },
  { 
    id: 'tracking', 
    label: 'Tracking', 
    icon: <Route size={20} />,
    path: '/tracking',
    gradient: 'from-teal-500 to-cyan-600'
  },
  { 
    id: 'customers', 
    label: 'Customers', 
    icon: <Users size={20} />,
    path: '/customers',
    gradient: 'from-green-600 to-emerald-700'
  },
  { 
    id: 'employees', 
    label: 'Employees', 
    icon: <UserPlus size={20} />,
    path: '/employees',
    gradient: 'from-green-500 to-emerald-600'
  },
  { 
    id: 'discounts', 
    label: 'Discounts', 
    icon: <Tag size={20} />,
    path: '/discounts',
    gradient: 'from-emerald-400 to-green-500'
  },
  { 
    id: 'ledger', 
    label: 'Ledger', 
    icon: <Package size={20} />, 
    path: '/ledger',
    section: 'PAYMENTS',
    gradient: 'from-green-500 to-teal-600'
  },
  { 
    id: 'taxes', 
    label: 'Taxes', 
    icon: <FileText size={20} />,
    path: '/taxes',
    gradient: 'from-emerald-600 to-green-700'
  },
];

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const { theme, toggleTheme } = useTheme();
  const { user, fullAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const isDark = theme === 'dark';
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = async () => {
    toast.info(
      <div>
        <p className="font-semibold mb-1">Confirm Logout</p>
        <p className="text-sm">Are you sure you want to logout?</p>
        <div className="flex gap-2 mt-3">
          <button
            onClick={async () => {
              toast.dismiss();
              try {
                await logout();
                toast.success('Logged out successfully');
                navigate('/login');
              } catch (error: any) {
                toast.error(error.message || 'Logout failed');
              }
            }}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
          >
            Yes, Logout
          </button>
          <button
            onClick={() => toast.dismiss()}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
          >
            Cancel
          </button>
        </div>
      </div>,
      {
        position: 'top-center',
        autoClose: false,
        closeOnClick: false,
        draggable: false,
        closeButton: true,
      }
    );
  };

  const getUserInitials = () => {
    if (user?.fullname) {
      return user.fullname
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return 'AD';
  };

  const getUserName = () => {
    return user?.fullname || user?.username || 'Admin';
  };

  const getUserRole = () => {
    if (fullAdmin?.role) {
      return fullAdmin.role;
    }
    if (user?.role) {
      return user.role.charAt(0).toUpperCase() + user.role.slice(1);
    }
    if (fullAdmin?.adminArea) {
      return fullAdmin.adminArea;
    }
    if (user?.adminArea) {
      return user.adminArea;
    }
    return 'Admin';
  };

  const getCompanyName = () => {
    return fullAdmin?.company?.name || 'Company';
  };

  const getDepartment = () => {
    return fullAdmin?.department || user?.department || '';
  };

  return (
    <>
      <div className={`fixed left-0 top-0 h-full transition-all duration-300 z-30 shadow-2xl ${
        isOpen ? 'w-64' : 'w-20'
      } ${
        isDark 
          ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 border-r border-gray-700/50' 
          : 'bg-gradient-to-b from-white via-green-50/30 to-white border-r border-green-100'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo Section with Green/White Theme */}
          <div className={`flex items-center justify-between p-4 border-b transition-colors ${
            isDark 
              ? 'border-gray-700/50 bg-gradient-to-r from-green-600/20 to-emerald-600/20' 
              : 'border-green-100 bg-gradient-to-r from-green-50 to-emerald-50'
          }`}>
            {isOpen ? (
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg ${
                  isDark ? 'shadow-green-500/50' : 'shadow-green-400/50'
                }`}>
                  <span className="text-white font-bold text-lg">F</span>
                </div>
                <span className={`font-bold text-lg bg-gradient-to-r bg-clip-text text-transparent ${
                  isDark 
                    ? 'from-green-200 to-emerald-200' 
                    : 'from-green-600 to-emerald-600'
                }`}>
                  Flup
                </span>
              </div>
            ) : (
              <div className={`w-10 h-10 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto shadow-lg ${
                isDark ? 'shadow-green-500/50' : 'shadow-green-400/50'
              }`}>
                <span className="text-white font-bold text-lg">F</span>
              </div>
            )}
          </div>

          <nav className="flex-1 overflow-y-auto py-4 px-2">
            {menuItems.map((item) => (
              <div key={item.id}>
                {item.section && (
                  <div className={`px-4 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {isOpen ? item.section : item.section.charAt(0)}
                  </div>
                )}
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `group relative w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-xl transition-all duration-200 ${
                      isActive
                        ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg shadow-black/20`
                        : isDark
                        ? 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                        : 'text-gray-700 hover:bg-green-50 hover:text-green-700'
                    }`
                  }
                  title={!isOpen ? item.label : ''}
                >
                  {({ isActive }) => (
                    <>
                      <span className={`transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`}>
                        {item.icon}
                      </span>
                      {isOpen && (
                        <span className={`font-medium ${
                          isActive 
                            ? 'text-white' 
                            : isDark 
                            ? 'text-gray-300' 
                            : 'text-gray-700'
                        }`}>
                          {item.label}
                        </span>
                      )}
                      {isActive && (
                        <div className="absolute right-2 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      )}
                    </>
                  )}
                </NavLink>
              </div>
            ))}

            {/* System Section */}
            <div className={`mt-8 border-t pt-4 transition-colors ${
              isDark ? 'border-gray-700/50' : 'border-green-100'
            }`}>
              <div className={`px-4 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                isDark ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {isOpen ? 'SYSTEM' : 'S'}
              </div>
              <button className={`w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-xl transition-all duration-200 group ${
                isDark
                  ? 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                  : 'text-gray-700 hover:bg-green-50 hover:text-green-700'
              }`}>
                <Settings size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                {isOpen && <span className="font-medium">Settings</span>}
              </button>
              <button 
                onClick={toggleTheme}
                className={`w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-xl transition-all duration-200 group ${
                  isDark
                    ? 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                    : 'text-gray-700 hover:bg-green-50 hover:text-green-700'
                }`}
              >
                {isDark ? (
                  <Sun size={20} className="group-hover:scale-110 transition-transform duration-300" />
                ) : (
                  <Moon size={20} className="group-hover:scale-110 transition-transform duration-300" />
                )}
                {isOpen && <span className="font-medium">{isDark ? 'Light mode' : 'Dark mode'}</span>}
              </button>
            </div>
          </nav>

          {/* User Profile Section */}
          <div className={`border-t p-4 bg-gradient-to-t transition-colors ${
            isDark 
              ? 'border-gray-700/50 from-gray-800/50' 
              : 'border-green-100 from-green-50/50'
          } to-transparent`}>
            {isOpen ? (
              <button
                onClick={() => setShowProfile(true)}
                className={`w-full flex items-center gap-3 mb-4 p-3 rounded-xl border transition-colors ${
                  isDark
                    ? 'bg-gradient-to-r from-green-600/20 to-emerald-600/20 border-gray-700/50 hover:from-green-600/30 hover:to-emerald-600/30'
                    : 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 hover:from-green-100 hover:to-emerald-100'
                }`}
              >
                <div className={`w-12 h-12 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-lg ring-2 transition-colors ${
                  isDark 
                    ? 'shadow-green-500/50 ring-gray-700' 
                    : 'shadow-green-400/50 ring-green-200'
                }`}>
                  <span className="text-white font-semibold text-sm">{getUserInitials()}</span>
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className={`font-semibold text-sm truncate transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {getUserName()}
                  </div>
                  <div className={`text-xs truncate transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {getUserRole()}
                  </div>
                  {getDepartment() && (
                    <div className={`text-xs truncate transition-colors mt-0.5 ${
                      isDark ? 'text-gray-500' : 'text-gray-600'
                    }`}>
                      {getDepartment()}
                    </div>
                  )}
                  {fullAdmin?.company && (
                    <div className={`text-xs truncate transition-colors mt-0.5 ${
                      isDark ? 'text-green-400' : 'text-green-600'
                    }`}>
                      {getCompanyName()}
                    </div>
                  )}
                </div>
                <User size={16} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
              </button>
            ) : (
              <div className={`w-12 h-12 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg ring-2 transition-colors ${
                isDark 
                  ? 'shadow-green-500/50 ring-gray-700' 
                  : 'shadow-green-400/50 ring-green-200'
              }`}>
                <span className="text-white font-semibold text-sm">{getUserInitials()}</span>
              </div>
            )}
            <button 
              onClick={handleLogout}
              className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all duration-200 border border-transparent hover:border-red-500/30 group ${
                isDark
                  ? 'text-gray-300 hover:bg-gradient-to-r hover:from-red-600/20 hover:to-pink-600/20'
                  : 'text-gray-700 hover:bg-red-50 hover:text-red-600'
              }`}
            >
              <LogOut size={18} className="group-hover:scale-110 transition-transform duration-300" />
              {isOpen && <span className="font-medium">Log out</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Profile Modal */}
      <ProfileModal isOpen={showProfile} onClose={() => setShowProfile(false)} />

      {/* Toggle Button with Premium Styling */}
      <button
        onClick={onToggle}
        className={`fixed left-0 top-1/2 -translate-y-1/2 rounded-r-xl p-2.5 shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 z-40 group border ${
          isDark
            ? 'bg-gradient-to-r from-gray-800 to-gray-900 border-gray-700'
            : 'bg-gradient-to-r from-white to-green-50 border-green-200'
        }`}
        style={{ left: isOpen ? '256px' : '72px' }}
      >
        {isOpen ? (
          <ChevronLeft size={20} className={`transition-colors ${
            isDark ? 'text-gray-300 group-hover:text-white' : 'text-gray-600 group-hover:text-green-600'
          }`} />
        ) : (
          <ChevronRight size={20} className={`transition-colors ${
            isDark ? 'text-gray-300 group-hover:text-white' : 'text-gray-600 group-hover:text-green-600'
          }`} />
        )}
      </button>
    </>
  );
}
