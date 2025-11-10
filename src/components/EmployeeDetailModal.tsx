import { useState } from 'react';
import { X, Mail, Phone, MapPin, Calendar, DollarSign, Briefcase, Users, Award, Clock, Shield, Building2, UserCheck, UserX, Lock, Eye, EyeOff, Edit, Ban, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import { api } from '../services/api';
import UpdateEmployeeModal from './UpdateEmployeeModal';

interface EmployeeDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  employee: any;
  isDark: boolean;
  loading?: boolean;
  token?: string | null;
  onUpdate?: () => void;
}

export default function EmployeeDetailModal({ isOpen, onClose, employee, isDark, loading, token, onUpdate }: EmployeeDetailModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  
  if (!isOpen) return null;

  const handleDeactivate = async () => {
    if (!token || !employee?._id) {
      toast.error('Authentication required');
      return;
    }

    toast.info(
      <div>
        <p className="font-semibold mb-1">Confirm Deactivation</p>
        <p className="text-sm mb-3">Are you sure you want to deactivate this employee?</p>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              toast.dismiss();
              setActionLoading(true);
              try {
                await api.deactivateEmployee(employee._id, token);
                toast.success('Employee deactivated successfully');
                if (onUpdate) {
                  onUpdate();
                }
                onClose();
              } catch (error: any) {
                toast.error(error.message || 'Failed to deactivate employee');
              } finally {
                setActionLoading(false);
              }
            }}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
          >
            Yes, Deactivate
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

  const handleReactivate = async () => {
    if (!token || !employee?._id) {
      toast.error('Authentication required');
      return;
    }

    toast.info(
      <div>
        <p className="font-semibold mb-1">Confirm Reactivation</p>
        <p className="text-sm mb-3">Are you sure you want to reactivate this employee?</p>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              toast.dismiss();
              setActionLoading(true);
              try {
                await api.reactivateEmployee(employee._id, token);
                toast.success('Employee reactivated successfully');
                if (onUpdate) {
                  onUpdate();
                }
                onClose();
              } catch (error: any) {
                toast.error(error.message || 'Failed to reactivate employee');
              } finally {
                setActionLoading(false);
              }
            }}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
          >
            Yes, Reactivate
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

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className={`w-full max-w-4xl max-h-[90vh] rounded-xl border overflow-hidden transition-colors ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        {/* Header */}
        <div className={`px-6 py-4 border-b flex items-center justify-between transition-colors ${
          isDark ? 'border-gray-700 bg-gray-700/50' : 'border-gray-200 bg-gray-50'
        }`}>
          <h2 className={`text-xl font-semibold transition-colors ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Employee Details
          </h2>
          <div className="flex items-center gap-2">
            {employee && token && (
              <>
                <button
                  onClick={() => setShowUpdateModal(true)}
                  disabled={actionLoading}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed ${
                    isDark
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-green-500 hover:bg-green-600 text-white'
                  }`}
                >
                  <Edit size={16} />
                  <span>Update</span>
                </button>
                {employee.isActive && employee.status === 'active' ? (
                  <button
                    onClick={handleDeactivate}
                    disabled={actionLoading}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed ${
                      isDark
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-red-500 hover:bg-red-600 text-white'
                    }`}
                  >
                    <Ban size={16} />
                    <span>Deactivate</span>
                  </button>
                ) : (
                  <button
                    onClick={handleReactivate}
                    disabled={actionLoading}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed ${
                      isDark
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : 'bg-green-500 hover:bg-green-600 text-white'
                    }`}
                  >
                    <CheckCircle size={16} />
                    <span>Reactivate</span>
                  </button>
                )}
              </>
            )}
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                isDark ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)] p-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : employee ? (
            <div className="space-y-6">
              {/* Personal Information */}
              <div className={`rounded-lg p-4 border transition-colors ${
                isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
              }`}>
                <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 transition-colors ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  <Users size={20} />
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Full Name
                    </label>
                    <p className={`font-medium transition-colors ${
                      isDark ? 'text-gray-200' : 'text-gray-900'
                    }`}>
                      {employee.fullName || `${employee.firstName} ${employee.lastName}`}
                    </p>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Employee ID
                    </label>
                    <p className={`font-medium transition-colors ${
                      isDark ? 'text-gray-200' : 'text-gray-900'
                    }`}>
                      {employee.employeeId}
                    </p>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Username
                    </label>
                    <p className={`transition-colors ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {employee.username}
                    </p>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Email
                    </label>
                    <div className="flex items-center gap-2">
                      <Mail size={14} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.email}
                      </p>
                      {employee.isEmailVerified ? (
                        <UserCheck size={14} className="text-green-500" />
                      ) : (
                        <UserX size={14} className="text-gray-400" />
                      )}
                    </div>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Phone
                    </label>
                    <div className="flex items-center gap-2">
                      <Phone size={14} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.phone}
                      </p>
                      {employee.isPhoneVerified ? (
                        <UserCheck size={14} className="text-green-500" />
                      ) : (
                        <UserX size={14} className="text-gray-400" />
                      )}
                    </div>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Password
                    </label>
                    <div className="flex items-center gap-2">
                      <Lock size={14} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                      <div className="flex-1 flex items-center gap-2">
                        <p className={`transition-colors font-mono ${
                          isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          {showPassword ? (employee.password || employee.originalPassword || 'N/A') : '••••••••'}
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className={`p-1 rounded transition-colors ${
                            isDark ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-600'
                          }`}
                        >
                          {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Experience Level
                    </label>
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700'
                    }`}>
                      {employee.experienceLevel || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Employment Information */}
              <div className={`rounded-lg p-4 border transition-colors ${
                isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
              }`}>
                <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 transition-colors ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  <Briefcase size={20} />
                  Employment Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Department
                    </label>
                    <p className={`font-medium transition-colors ${
                      isDark ? 'text-gray-200' : 'text-gray-900'
                    }`}>
                      {employee.department}
                    </p>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Role
                    </label>
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700'
                    }`}>
                      {employee.role}
                    </span>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Designation
                    </label>
                    <p className={`transition-colors ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {employee.designation}
                    </p>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Contract Type
                    </label>
                    <p className={`transition-colors ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {employee.contractType}
                    </p>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Joining Date
                    </label>
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {formatDate(employee.joiningDate)}
                      </p>
                    </div>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Status
                    </label>
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      employee.isActive && employee.status === 'active'
                        ? isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700'
                        : isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-700'
                    }`}>
                      {employee.status || (employee.isActive ? 'Active' : 'Inactive')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Salary Information */}
              {employee.salary && (
                <div className={`rounded-lg p-4 border transition-colors ${
                  isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    <DollarSign size={20} />
                    Salary Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Amount
                      </label>
                      <p className={`text-lg font-semibold transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        {employee.salary.currency} {employee.salary.amount?.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Currency
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.salary.currency}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Frequency
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.salary.frequency}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Work Schedule */}
              {employee.workSchedule && (
                <div className={`rounded-lg p-4 border transition-colors ${
                  isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    <Clock size={20} />
                    Work Schedule
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Start Time
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.workSchedule.startTime}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        End Time
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.workSchedule.endTime}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Timezone
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.workSchedule.timezone}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Working Days
                      </label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {employee.workSchedule.workingDays?.map((day: string, index: number) => (
                          <span key={index} className={`px-2 py-1 rounded text-xs font-medium ${
                            isDark ? 'bg-gray-600 text-gray-300' : 'bg-gray-200 text-gray-700'
                          }`}>
                            {day.charAt(0).toUpperCase() + day.slice(1)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Skills */}
              {employee.skills && employee.skills.length > 0 && (
                <div className={`rounded-lg p-4 border transition-colors ${
                  isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    <Award size={20} />
                    Skills
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {employee.skills.map((skill: any, index: number) => (
                      <div key={index} className={`p-3 rounded-lg border transition-colors ${
                        isDark ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`font-medium transition-colors ${
                            isDark ? 'text-gray-200' : 'text-gray-900'
                          }`}>
                            {skill.name}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700'
                          }`}>
                            {skill.level}
                          </span>
                        </div>
                        <p className={`text-xs transition-colors ${
                          isDark ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          {skill.yearsOfExperience} {skill.yearsOfExperience === 1 ? 'year' : 'years'} of experience
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Address */}
              {employee.address && (
                <div className={`rounded-lg p-4 border transition-colors ${
                  isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    <MapPin size={20} />
                    Address
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Street
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.address.street}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        City
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.address.city}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        State
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.address.state}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Country
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.address.country}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        ZIP Code
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.address.zipCode}
                      </p>
                    </div>
                    {employee.fullAddress && (
                      <div className="md:col-span-2">
                        <label className={`text-xs font-medium mb-1 block transition-colors ${
                          isDark ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          Full Address
                        </label>
                        <p className={`transition-colors ${
                          isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          {employee.fullAddress}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Emergency Contact */}
              {employee.emergencyContact && (
                <div className={`rounded-lg p-4 border transition-colors ${
                  isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    Emergency Contact
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Name
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.emergencyContact.name}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Relationship
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.emergencyContact.relationship}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Phone
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.emergencyContact.phone}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Email
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.emergencyContact.email}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Company Information */}
              {employee.company && (
                <div className={`rounded-lg p-4 border transition-colors ${
                  isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    <Building2 size={20} />
                    Company Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Company Name
                      </label>
                      <p className={`font-medium transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        {employee.company.name}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Industry
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.company.industry}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Email
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.company.email}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Phone
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.company.phone}
                      </p>
                    </div>
                    {employee.company.website && (
                      <div>
                        <label className={`text-xs font-medium mb-1 block transition-colors ${
                          isDark ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          Website
                        </label>
                        <a
                          href={employee.company.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`text-green-500 hover:text-green-600 transition-colors ${
                            isDark ? 'hover:text-green-400' : ''
                          }`}
                        >
                          {employee.company.website}
                        </a>
                      </div>
                    )}
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Subscription Plan
                      </label>
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                        isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {employee.company.subscriptionPlan}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Permissions */}
              {employee.permissions && (
                <div className={`rounded-lg p-4 border transition-colors ${
                  isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    <Shield size={20} />
                    Permissions
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Object.entries(employee.permissions).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <span className={`text-sm transition-colors ${
                          isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        </span>
                        {value ? (
                          <span className="text-green-500">✓</span>
                        ) : (
                          <span className="text-gray-400">✗</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Performance */}
              {employee.performance && (
                <div className={`rounded-lg p-4 border transition-colors ${
                  isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
                }`}>
                  <h3 className={`text-lg font-semibold mb-4 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    Performance
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Completed Tasks
                      </label>
                      <p className={`text-lg font-semibold transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        {employee.performance.completedTasks || 0}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Total Projects
                      </label>
                      <p className={`text-lg font-semibold transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        {employee.performance.totalProjects || 0}
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Average Rating
                      </label>
                      <p className={`text-lg font-semibold transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        {employee.performance.averageRating || 0}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Additional Info */}
              <div className={`rounded-lg p-4 border transition-colors ${
                isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
              }`}>
                <h3 className={`text-lg font-semibold mb-4 transition-colors ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  Additional Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Created At
                    </label>
                    <p className={`transition-colors ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {formatDate(employee.createdAt)}
                    </p>
                  </div>
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Last Updated
                    </label>
                    <p className={`transition-colors ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {formatDate(employee.updatedAt)}
                    </p>
                  </div>
                  {employee.createdBy && (
                    <div>
                      <label className={`text-xs font-medium mb-1 block transition-colors ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Created By
                      </label>
                      <p className={`transition-colors ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {employee.createdBy.email || 'N/A'}
                      </p>
                    </div>
                  )}
                  <div>
                    <label className={`text-xs font-medium mb-1 block transition-colors ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      Login Attempts
                    </label>
                    <p className={`transition-colors ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {employee.loginAttempts || 0}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                No employee data available
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Update Employee Modal */}
      {token && (
        <UpdateEmployeeModal
          isOpen={showUpdateModal}
          onClose={() => setShowUpdateModal(false)}
          employee={employee}
          isDark={isDark}
          token={token}
          onSuccess={() => {
            if (onUpdate) {
              onUpdate();
            }
            setShowUpdateModal(false);
          }}
        />
      )}
    </div>
  );
}

