import { useState, useEffect } from 'react';
import { Users, Search, Filter, UserPlus, Mail, Phone, ChevronLeft, ChevronRight, Eye, UserCheck, Lock, Star, TrendingUp } from 'lucide-react';
import { toast } from 'react-toastify';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import EmployeeDetailModal from '../components/EmployeeDetailModal';

interface Skill {
  name: string;
  level: string;
  yearsOfExperience: number;
}

interface Salary {
  amount: number;
  currency: string;
  frequency: string;
}

interface WorkSchedule {
  startTime: string;
  endTime: string;
  timezone: string;
  workingDays: string[];
}

interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
}

interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email: string;
}

interface Employee {
  _id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  designation: string;
  company: {
    _id: string;
    name: string;
  };
  skills: Array<{
    name: string;
    level: string;
    yearsOfExperience: number;
  }>;
  isActive: boolean;
  status: string;
  joiningDate: string;
  contractType: string;
  salary: {
    amount: number;
    currency: string;
    frequency: string;
  };
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
  employeeId: string;
  fullName: string;
  experienceLevel: string;
}

export default function Employees() {
  const { theme } = useTheme();
  const { token, fullAdmin } = useAuth();
  const isDark = theme === 'dark';
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalDocs, setTotalDocs] = useState(0);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPrevPage, setHasPrevPage] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const [loadingStats, setLoadingStats] = useState(true);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    department: '',
    role: '',
    designation: '',
    company: fullAdmin?.company?.id || '',
    skills: [{ name: '', level: 'intermediate', yearsOfExperience: 0 }] as Skill[],
    joiningDate: '',
    contractType: 'full-time',
    salary: {
      amount: 0,
      currency: 'USD',
      frequency: 'monthly'
    } as Salary,
    workSchedule: {
      startTime: '09:00',
      endTime: '18:00',
      timezone: 'UTC',
      workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']
    } as WorkSchedule,
    address: {
      street: '',
      city: '',
      state: '',
      country: '',
      zipCode: ''
    } as Address,
    emergencyContact: {
      name: '',
      relationship: '',
      phone: '',
      email: ''
    } as EmergencyContact,
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNestedChange = (parent: string, field: string, value: any) => {
    setFormData(prev => {
      const parentValue = prev[parent as keyof typeof prev] as any;
      return {
        ...prev,
        [parent]: {
          ...(parentValue || {}),
          [field]: value
        }
      };
    });
  };

  const handleSkillChange = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.map((skill, i) => 
        i === index ? { ...skill, [field]: value } : skill
      )
    }));
  };

  const addSkill = () => {
    setFormData(prev => ({
      ...prev,
      skills: [...prev.skills, { name: '', level: 'intermediate', yearsOfExperience: 0 }]
    }));
  };

  const removeSkill = (index: number) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const fetchEmployees = async (page: number = 1) => {
    if (!token) return;
    
    setLoadingList(true);
    try {
      const response = await api.getEmployeesList(token, page, 10);
      if (response.success && response.data) {
        setEmployees(response.data.employees.docs);
        setTotalPages(response.data.employees.totalPages);
        setTotalDocs(response.data.employees.totalDocs);
        setHasNextPage(response.data.employees.hasNextPage);
        setHasPrevPage(response.data.employees.hasPrevPage);
        setCurrentPage(response.data.employees.page);
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to fetch employees');
    } finally {
      setLoadingList(false);
    }
  };

  const fetchStats = async () => {
    if (!token) return;
    
    setLoadingStats(true);
    try {
      const response = await api.getEmployeeStats(token);
      if (response.success && response.data) {
        setStats(response.data.stats);
      }
    } catch (error: any) {
      console.error('Failed to fetch employee stats:', error);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    if (token && !showForm) {
      fetchEmployees(currentPage);
      fetchStats();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, currentPage, showForm]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchEmployees(page);
  };

  const filteredEmployees = employees.filter(employee => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      employee.fullName?.toLowerCase().includes(search) ||
      employee.email?.toLowerCase().includes(search) ||
      employee.phone?.toLowerCase().includes(search) ||
      employee.department?.toLowerCase().includes(search) ||
      employee.role?.toLowerCase().includes(search) ||
      employee.employeeId?.toLowerCase().includes(search)
    );
  });

  const handleViewEmployee = async (employeeId: string) => {
    if (!token) {
      toast.error('Authentication required');
      return;
    }

    setLoadingDetails(true);
    setShowDetailModal(true);
    try {
      const response = await api.getEmployeeById(employeeId, token);
      if (response.success && response.data) {
        setSelectedEmployee(response.data.employee);
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to fetch employee details');
      setShowDetailModal(false);
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      toast.error('Authentication required');
      return;
    }

    setLoading(true);
    try {
      await api.createEmployee(formData, token);
      toast.success('Employee created successfully!');
      setShowForm(false);
      // Refresh employee list and stats
      fetchEmployees(currentPage);
      fetchStats();
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        username: '',
        email: '',
        phone: '',
        password: '',
        department: '',
        role: '',
        designation: '',
        company: fullAdmin?.company?.id || '',
        skills: [{ name: '', level: 'intermediate', yearsOfExperience: 0 }],
        joiningDate: '',
        contractType: 'full-time',
        salary: { amount: 0, currency: 'USD', frequency: 'monthly' },
        workSchedule: {
          startTime: '09:00',
          endTime: '18:00',
          timezone: 'UTC',
          workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']
        },
        address: { street: '', city: '', state: '', country: '', zipCode: '' },
        emergencyContact: { name: '', relationship: '', phone: '', email: '' },
      });
    } catch (error: any) {
      // Extract detailed error message
      let errorMessage = error.message || 'Failed to create employee';
      
      // If error contains validation details, show them
      if (errorMessage.includes('enum value')) {
        errorMessage = `Invalid value selected. ${errorMessage}`;
      }
      
      toast.error(errorMessage, {
        autoClose: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className={`text-3xl font-bold transition-colors ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
            Employees
          </h1>
          <p className={`mt-1 transition-colors ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Manage your company employees
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg shadow-green-500/30"
        >
          <UserPlus size={20} />
          <span className="font-medium">{showForm ? 'Cancel' : 'Add Employee'}</span>
        </button>
      </div>

      {showForm && (
        <div className={`rounded-xl border p-6 mb-8 transition-colors ${
          isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <h2 className={`text-xl font-semibold mb-6 transition-colors ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Create New Employee
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className={`rounded-lg p-4 border transition-colors ${
              isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 transition-colors ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="Doe"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Username *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="john_doe"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="+1234567890"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="Secure password"
                  />
                </div>
              </div>
            </div>

            {/* Employment Information */}
            <div className={`rounded-lg p-4 border transition-colors ${
              isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 transition-colors ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Employment Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Department *
                  </label>
                  <select
                    required
                    value={formData.department}
                    onChange={(e) => handleInputChange('department', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  >
                    <option value="">Select Department</option>
                    <option value="development">Development</option>
                    <option value="digital-marketing">Digital Marketing</option>
                    <option value="graphics-design">Graphics Design</option>
                    <option value="hr">HR</option>
                    <option value="accounting">Accounting</option>
                    <option value="sales">Sales</option>
                    <option value="support">Support</option>
                    <option value="management">Management</option>
                    <option value="design">Design</option>
                    <option value="engineering">Engineering</option>
                    <option value="it">IT</option>
                    <option value="marketing">Marketing</option>
                    <option value="operations">Operations</option>
                    <option value="finance">Finance</option>
                    <option value="legal">Legal</option>
                    <option value="research">Research</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Role *
                  </label>
                  <select
                    required
                    value={formData.role}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  >
                    <option value="">Select Role</option>
                    <option value="employee">Employee</option>
                    <option value="junior">Junior</option>
                    <option value="senior">Senior</option>
                    <option value="lead">Lead</option>
                    <option value="manager">Manager</option>
                    <option value="director">Director</option>
                    <option value="designer">Designer</option>
                    <option value="developer">Developer</option>
                    <option value="analyst">Analyst</option>
                    <option value="specialist">Specialist</option>
                    <option value="coordinator">Coordinator</option>
                    <option value="assistant">Assistant</option>
                    <option value="consultant">Consultant</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Designation *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.designation}
                    onChange={(e) => handleInputChange('designation', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="Senior Developer"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Joining Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.joiningDate}
                    onChange={(e) => handleInputChange('joiningDate', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Contract Type *
                  </label>
                  <select
                    required
                    value={formData.contractType}
                    onChange={(e) => handleInputChange('contractType', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  >
                    <option value="full-time">Full-time</option>
                    <option value="part-time">Part-time</option>
                    <option value="contract">Contract</option>
                    <option value="intern">Intern</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Salary Information */}
            <div className={`rounded-lg p-4 border transition-colors ${
              isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 transition-colors ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Salary Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Amount *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.salary.amount}
                    onChange={(e) => handleNestedChange('salary', 'amount', parseFloat(e.target.value) || 0)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="75000"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Currency *
                  </label>
                  <select
                    required
                    value={formData.salary.currency}
                    onChange={(e) => handleNestedChange('salary', 'currency', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="INR">INR</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Frequency *
                  </label>
                  <select
                    required
                    value={formData.salary.frequency}
                    onChange={(e) => handleNestedChange('salary', 'frequency', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  >
                    <option value="monthly">Monthly</option>
                    <option value="weekly">Weekly</option>
                    <option value="bi-weekly">Bi-weekly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Work Schedule */}
            <div className={`rounded-lg p-4 border transition-colors ${
              isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 transition-colors ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Work Schedule
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Start Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.workSchedule.startTime}
                    onChange={(e) => handleNestedChange('workSchedule', 'startTime', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    End Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.workSchedule.endTime}
                    onChange={(e) => handleNestedChange('workSchedule', 'endTime', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Timezone *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.workSchedule.timezone}
                    onChange={(e) => handleNestedChange('workSchedule', 'timezone', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="UTC"
                  />
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className={`rounded-lg p-4 border transition-colors ${
              isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-semibold transition-colors ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  Skills
                </h3>
                <button
                  type="button"
                  onClick={addSkill}
                  className="px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                >
                  Add Skill
                </button>
              </div>
              {formData.skills.map((skill, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 transition-colors ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Skill Name
                    </label>
                    <input
                      type="text"
                      value={skill.name}
                      onChange={(e) => handleSkillChange(index, 'name', e.target.value)}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                        isDark
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                      placeholder="JavaScript"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 transition-colors ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Level
                    </label>
                    <select
                      value={skill.level}
                      onChange={(e) => handleSkillChange(index, 'level', e.target.value)}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                        isDark
                          ? 'bg-gray-700 border-gray-600 text-white'
                          : 'bg-white border-gray-300 text-gray-900'
                      }`}
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                      <option value="expert">Expert</option>
                    </select>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 transition-colors ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Years of Experience
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={skill.yearsOfExperience}
                      onChange={(e) => handleSkillChange(index, 'yearsOfExperience', parseInt(e.target.value) || 0)}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                        isDark
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                      placeholder="5"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => removeSkill(index)}
                      className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Address */}
            <div className={`rounded-lg p-4 border transition-colors ${
              isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 transition-colors ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Address
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Street *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address.street}
                    onChange={(e) => handleNestedChange('address', 'street', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="123 Main St"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address.city}
                    onChange={(e) => handleNestedChange('address', 'city', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="New York"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address.state}
                    onChange={(e) => handleNestedChange('address', 'state', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="NY"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Country *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address.country}
                    onChange={(e) => handleNestedChange('address', 'country', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="USA"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address.zipCode}
                    onChange={(e) => handleNestedChange('address', 'zipCode', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="10001"
                  />
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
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
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.emergencyContact.name}
                    onChange={(e) => handleNestedChange('emergencyContact', 'name', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Relationship *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.emergencyContact.relationship}
                    onChange={(e) => handleNestedChange('emergencyContact', 'relationship', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="Spouse"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.emergencyContact.phone}
                    onChange={(e) => handleNestedChange('emergencyContact', 'phone', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="+1-555-987-6543"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.emergencyContact.email}
                    onChange={(e) => handleNestedChange('emergencyContact', 'email', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="jane.doe@email.com"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className={`px-6 py-3 border rounded-lg font-medium transition-colors ${
                  isDark
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg shadow-green-500/30 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating...' : 'Create Employee'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Employee List */}
      {!showForm && (
        <>
          {/* Statistics Cards */}
          {stats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {/* Total Employees */}
              <div className={`rounded-lg border p-4 transition-colors ${
                isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600`}>
                    <Users className="text-white" size={18} />
                  </div>
                </div>
                <div>
                  <h3 className={`text-2xl font-bold mb-0.5 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stats.overview?.totalEmployees || 0}
                  </h3>
                  <p className={`text-xs transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    Total Employees
                  </p>
                </div>
              </div>

              {/* Active Employees */}
              <div className={`rounded-lg border p-4 transition-colors ${
                isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600`}>
                    <UserCheck className="text-white" size={18} />
                  </div>
                </div>
                <div>
                  <h3 className={`text-2xl font-bold mb-0.5 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stats.overview?.activeEmployees || 0}
                  </h3>
                  <p className={`text-xs transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    Active Employees
                  </p>
                  {stats.overview?.totalEmployees > 0 && (
                    <div className={`text-xs mt-1 font-medium transition-colors ${
                      isDark ? 'text-blue-400' : 'text-blue-600'
                    }`}>
                      {Math.round((stats.overview.activeEmployees / stats.overview.totalEmployees) * 100)}%
                    </div>
                  )}
                </div>
              </div>

              {/* Locked Accounts */}
              <div className={`rounded-lg border p-4 transition-colors ${
                isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg bg-gradient-to-br from-red-500 to-pink-600`}>
                    <Lock className="text-white" size={18} />
                  </div>
                </div>
                <div>
                  <h3 className={`text-2xl font-bold mb-0.5 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stats.overview?.lockedAccounts || 0}
                  </h3>
                  <p className={`text-xs transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    Locked Accounts
                  </p>
                </div>
              </div>

              {/* Average Rating */}
              <div className={`rounded-lg border p-4 transition-colors ${
                isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-600`}>
                    <Star className="text-white" size={18} />
                  </div>
                </div>
                <div>
                  <h3 className={`text-2xl font-bold mb-0.5 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stats.overview?.avgRating?.toFixed(1) || '0.0'}
                  </h3>
                  <p className={`text-xs transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    Avg Rating
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Department and Role Distribution */}
          {stats && (stats.departmentDistribution?.length > 0 || stats.roleDistribution?.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* Department Distribution */}
              {stats.departmentDistribution?.length > 0 && (
                <div className={`rounded-lg border p-4 transition-colors ${
                  isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'
                }`}>
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp size={16} className={isDark ? 'text-green-400' : 'text-green-600'} />
                    <h3 className={`text-sm font-semibold transition-colors ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      Departments
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {stats.departmentDistribution.map((dept: any, index: number) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-medium capitalize transition-colors ${
                            isDark ? 'text-gray-300' : 'text-gray-700'
                          }`}>
                            {dept._id.replace('-', ' ')}
                          </span>
                          <span className={`text-xs font-semibold transition-colors ${
                            isDark ? 'text-gray-200' : 'text-gray-900'
                          }`}>
                            {dept.count}
                          </span>
                        </div>
                        <div className={`w-full h-1.5 rounded-full overflow-hidden ${
                          isDark ? 'bg-gray-700' : 'bg-gray-200'
                        }`}>
                          <div
                            className="h-full bg-gradient-to-r from-green-500 to-emerald-600 transition-all"
                            style={{
                              width: `${stats.overview?.totalEmployees > 0 ? (dept.count / stats.overview.totalEmployees) * 100 : 0}%`
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Role Distribution */}
              {stats.roleDistribution?.length > 0 && (
                <div className={`rounded-lg border p-4 transition-colors ${
                  isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'
                }`}>
                  <div className="flex items-center gap-2 mb-3">
                    <Users size={16} className={isDark ? 'text-blue-400' : 'text-blue-600'} />
                    <h3 className={`text-sm font-semibold transition-colors ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      Roles
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {stats.roleDistribution.map((role: any, index: number) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-medium capitalize transition-colors ${
                            isDark ? 'text-gray-300' : 'text-gray-700'
                          }`}>
                            {role._id}
                          </span>
                          <span className={`text-xs font-semibold transition-colors ${
                            isDark ? 'text-gray-200' : 'text-gray-900'
                          }`}>
                            {role.count}
                          </span>
                        </div>
                        <div className={`w-full h-1.5 rounded-full overflow-hidden ${
                          isDark ? 'bg-gray-700' : 'bg-gray-200'
                        }`}>
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-600 transition-all"
                            style={{
                              width: `${stats.overview?.totalEmployees > 0 ? (role.count / stats.overview.totalEmployees) * 100 : 0}%`
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Search and Filter */}
          <div className={`rounded-lg border p-4 mb-4 transition-colors ${
            isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
                  isDark ? 'text-gray-500' : 'text-gray-400'
                }`} size={20} />
                <input
                  type="text"
                  placeholder="Search employees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                    isDark
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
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

          {/* Employee Table */}
          {loadingList ? (
            <div className={`rounded-lg border p-8 text-center transition-colors ${
              isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className={`transition-colors ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Loading employees...
              </p>
            </div>
          ) : filteredEmployees.length === 0 ? (
            <div className={`rounded-lg border p-8 text-center transition-colors ${
              isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <Users size={48} className={`mx-auto mb-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
              <h3 className={`text-lg font-semibold mb-2 transition-colors ${
                isDark ? 'text-gray-200' : 'text-gray-900'
              }`}>
                {searchTerm ? 'No employees found' : 'No employees yet'}
              </h3>
              <p className={`text-sm transition-colors ${
                isDark ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {searchTerm 
                  ? 'Try adjusting your search terms'
                  : 'Click "Add Employee" to create your first employee'
                }
              </p>
            </div>
          ) : (
            <div className={`rounded-lg border overflow-hidden transition-colors ${
              isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`border-b transition-colors ${
                    isDark ? 'bg-gray-700/50 border-gray-700' : 'bg-gray-50 border-gray-200'
                  }`}>
                    <tr>
                      <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        Employee
                      </th>
                      <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        Contact
                      </th>
                      <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        Department
                      </th>
                      <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        Role
                      </th>
                      <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        Salary
                      </th>
                      <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        Status
                      </th>
                      <th className={`px-6 py-4 text-left text-sm font-semibold transition-colors ${
                        isDark ? 'text-gray-200' : 'text-gray-900'
                      }`}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y transition-colors ${
                    isDark ? 'divide-gray-700' : 'divide-gray-200'
                  }`}>
                    {filteredEmployees.map((employee) => (
                      <tr
                        key={employee._id}
                        className={`transition-colors ${
                          isDark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-full flex items-center justify-center`}>
                              <span className="text-white font-semibold text-sm">
                                {employee.firstName?.[0]}{employee.lastName?.[0]}
                              </span>
                            </div>
                            <div>
                              <div className={`font-medium transition-colors ${
                                isDark ? 'text-gray-200' : 'text-gray-900'
                              }`}>
                                {employee.fullName || `${employee.firstName} ${employee.lastName}`}
                              </div>
                              <div className={`text-xs transition-colors ${
                                isDark ? 'text-gray-400' : 'text-gray-500'
                              }`}>
                                {employee.employeeId}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Mail size={14} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                              <span className={`text-sm transition-colors ${
                                isDark ? 'text-gray-300' : 'text-gray-700'
                              }`}>
                                {employee.email}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone size={14} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                              <span className={`text-sm transition-colors ${
                                isDark ? 'text-gray-300' : 'text-gray-700'
                              }`}>
                                {employee.phone}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <span className={`text-sm font-medium transition-colors ${
                              isDark ? 'text-gray-200' : 'text-gray-900'
                            }`}>
                              {employee.department}
                            </span>
                            {employee.designation && (
                              <div className={`text-xs transition-colors ${
                                isDark ? 'text-gray-400' : 'text-gray-500'
                              }`}>
                                {employee.designation}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                            isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700'
                          }`}>
                            {employee.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className={`text-sm font-semibold transition-colors ${
                            isDark ? 'text-gray-200' : 'text-gray-900'
                          }`}>
                            {employee.salary?.currency} {employee.salary?.amount?.toLocaleString()}
                          </div>
                          <div className={`text-xs transition-colors ${
                            isDark ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            {employee.salary?.frequency}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                            employee.isActive && employee.status === 'active'
                              ? isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700'
                              : isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-700'
                          }`}>
                            {employee.status || (employee.isActive ? 'Active' : 'Inactive')}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewEmployee(employee._id)}
                              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors text-sm font-medium ${
                                isDark
                                  ? 'text-green-400 hover:bg-green-900/20'
                                  : 'text-green-600 hover:bg-green-50'
                              }`}
                            >
                              <Eye size={16} />
                              <span>View</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className={`px-6 py-4 border-t flex items-center justify-between transition-colors ${
                  isDark ? 'border-gray-700 bg-gray-700/30' : 'border-gray-200 bg-gray-50'
                }`}>
                  <div className={`text-sm transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Showing {((currentPage - 1) * 10) + 1} to {Math.min(currentPage * 10, totalDocs)} of {totalDocs} employees
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={!hasPrevPage}
                      className={`px-4 py-2 border rounded-lg transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed ${
                        isDark
                          ? 'border-gray-600 hover:bg-gray-700 text-gray-300 disabled:hover:bg-transparent'
                          : 'border-gray-300 hover:bg-gray-50 text-gray-700 disabled:hover:bg-transparent'
                      }`}
                    >
                      <ChevronLeft size={16} className="inline" />
                    </button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = currentPage - 2 + i;
                        }
                        return (
                          <button
                            key={pageNum}
                            onClick={() => handlePageChange(pageNum)}
                            className={`px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
                              currentPage === pageNum
                                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                                : isDark
                                ? 'text-gray-300 hover:bg-gray-700'
                                : 'text-gray-700 hover:bg-gray-100'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={!hasNextPage}
                      className={`px-4 py-2 border rounded-lg transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed ${
                        isDark
                          ? 'border-gray-600 hover:bg-gray-700 text-gray-300 disabled:hover:bg-transparent'
                          : 'border-gray-300 hover:bg-gray-50 text-gray-700 disabled:hover:bg-transparent'
                      }`}
                    >
                      <ChevronRight size={16} className="inline" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Employee Detail Modal */}
      <EmployeeDetailModal
        isOpen={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedEmployee(null);
        }}
        employee={selectedEmployee}
        isDark={isDark}
        loading={loadingDetails}
        token={token}
        onUpdate={() => {
          // Refresh employee list and details
          if (selectedEmployee?._id) {
            fetchEmployees(currentPage);
            handleViewEmployee(selectedEmployee._id);
          }
        }}
      />
    </div>
  );
}

