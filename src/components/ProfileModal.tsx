import { X, Mail, Phone, Building, MapPin, Globe, Calendar, Shield, CheckCircle, XCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const { fullAdmin } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  if (!isOpen || !fullAdmin) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className={`w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl transition-colors ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      } border`}>
        {/* Header */}
        <div className={`sticky top-0 flex items-center justify-between p-6 border-b transition-colors ${
          isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <h2 className={`text-2xl font-bold transition-colors ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Admin Profile
          </h2>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              isDark 
                ? 'hover:bg-gray-700 text-gray-400 hover:text-white' 
                : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
            }`}
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Personal Information */}
          <div className={`rounded-xl p-6 border transition-colors ${
            isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
          }`}>
            <h3 className={`text-lg font-semibold mb-4 transition-colors ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`text-xs font-medium mb-1 block transition-colors ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Full Name
                </label>
                <p className={`text-sm font-medium transition-colors ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {fullAdmin.fullname}
                </p>
              </div>
              <div>
                <label className={`text-xs font-medium mb-1 block transition-colors ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Username
                </label>
                <p className={`text-sm font-medium transition-colors ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {fullAdmin.username}
                </p>
              </div>
              <div>
                <label className={`text-xs font-medium mb-1 block transition-colors ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Email
                </label>
                <div className="flex items-center gap-2">
                  <Mail size={16} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                  <p className={`text-sm font-medium transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {fullAdmin.email}
                  </p>
                  {fullAdmin.isEmailVerified ? (
                    <CheckCircle size={16} className="text-green-500" />
                  ) : (
                    <XCircle size={16} className="text-red-500" />
                  )}
                </div>
              </div>
              <div>
                <label className={`text-xs font-medium mb-1 block transition-colors ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Phone
                </label>
                <div className="flex items-center gap-2">
                  <Phone size={16} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                  <p className={`text-sm font-medium transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {fullAdmin.phone}
                  </p>
                  {fullAdmin.isPhoneVerified ? (
                    <CheckCircle size={16} className="text-green-500" />
                  ) : (
                    <XCircle size={16} className="text-red-500" />
                  )}
                </div>
              </div>
              <div>
                <label className={`text-xs font-medium mb-1 block transition-colors ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Role
                </label>
                <p className={`text-sm font-medium transition-colors ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {fullAdmin.role}
                </p>
              </div>
              <div>
                <label className={`text-xs font-medium mb-1 block transition-colors ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Department
                </label>
                <p className={`text-sm font-medium transition-colors ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {fullAdmin.department}
                </p>
              </div>
              <div>
                <label className={`text-xs font-medium mb-1 block transition-colors ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Admin Area
                </label>
                <p className={`text-sm font-medium transition-colors ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {fullAdmin.adminArea}
                </p>
              </div>
              <div>
                <label className={`text-xs font-medium mb-1 block transition-colors ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Status
                </label>
                <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                  fullAdmin.isActive && fullAdmin.status === 'active'
                    ? isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700'
                    : isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-700'
                }`}>
                  {fullAdmin.status}
                </span>
              </div>
            </div>
          </div>

          {/* Company Information */}
          {fullAdmin.company && (
            <div className={`rounded-xl p-6 border transition-colors ${
              isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 transition-colors ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                <Building size={20} />
                Company Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={`text-xs font-medium mb-1 block transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Company Name
                  </label>
                  <p className={`text-sm font-medium transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {fullAdmin.company.name}
                  </p>
                </div>
                <div>
                  <label className={`text-xs font-medium mb-1 block transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Industry
                  </label>
                  <p className={`text-sm font-medium transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {fullAdmin.company.industry}
                  </p>
                </div>
                <div>
                  <label className={`text-xs font-medium mb-1 block transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Email
                  </label>
                  <div className="flex items-center gap-2">
                    <Mail size={16} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                    <p className={`text-sm font-medium transition-colors ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      {fullAdmin.company.email}
                    </p>
                  </div>
                </div>
                <div>
                  <label className={`text-xs font-medium mb-1 block transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Phone
                  </label>
                  <div className="flex items-center gap-2">
                    <Phone size={16} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                    <p className={`text-sm font-medium transition-colors ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      {fullAdmin.company.phone}
                    </p>
                  </div>
                </div>
                <div>
                  <label className={`text-xs font-medium mb-1 block transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Address
                  </label>
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className={`mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                    <p className={`text-sm font-medium transition-colors ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      {fullAdmin.company.fullAddress}
                    </p>
                  </div>
                </div>
                <div>
                  <label className={`text-xs font-medium mb-1 block transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Website
                  </label>
                  <div className="flex items-center gap-2">
                    <Globe size={16} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                    <a 
                      href={fullAdmin.company.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`text-sm font-medium transition-colors ${
                        isDark ? 'text-green-400 hover:text-green-300' : 'text-green-600 hover:text-green-700'
                      }`}
                    >
                      {fullAdmin.company.website}
                    </a>
                  </div>
                </div>
                <div>
                  <label className={`text-xs font-medium mb-1 block transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Subscription Plan
                  </label>
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                    isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700'
                  }`}>
                    {fullAdmin.company.subscriptionPlan}
                  </span>
                </div>
                <div>
                  <label className={`text-xs font-medium mb-1 block transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Company Size
                  </label>
                  <p className={`text-sm font-medium transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {fullAdmin.company.size}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Permissions */}
          {fullAdmin.permissions && (
            <div className={`rounded-xl p-6 border transition-colors ${
              isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 transition-colors ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                <Shield size={20} />
                Permissions
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.entries(fullAdmin.permissions).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-2">
                    {value ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <XCircle size={16} className="text-red-500" />
                    )}
                    <span className={`text-sm transition-colors ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Stats */}
          {fullAdmin.company?.stats && (
            <div className={`rounded-xl p-6 border transition-colors ${
              isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 transition-colors ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                <Calendar size={20} />
                Company Statistics
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className={`text-2xl font-bold transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {fullAdmin.company.stats.totalProjects}
                  </p>
                  <p className={`text-xs mt-1 transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Projects
                  </p>
                </div>
                <div className="text-center">
                  <p className={`text-2xl font-bold transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {fullAdmin.company.stats.totalAdmins}
                  </p>
                  <p className={`text-xs mt-1 transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Admins
                  </p>
                </div>
                <div className="text-center">
                  <p className={`text-2xl font-bold transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {fullAdmin.company.stats.totalUsers}
                  </p>
                  <p className={`text-xs mt-1 transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Users
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

