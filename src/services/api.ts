const BASE_URL = 'http://localhost:3500';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AdminUser {
  id: string;
  fullname: string;
  username: string;
  email: string;
  phone: string;
  role: string;
  company: string;
  department: string;
  adminArea: string;
  createdAt: string;
  isAdmin: boolean;
}

export interface Permissions {
  canManageUsers: boolean;
  canManageAdmins: boolean;
  canAccessAllData: boolean;
  canModifySystem: boolean;
  canManageCompany?: boolean;
  canViewReports?: boolean;
  canManageProjects?: boolean;
  canManageBilling?: boolean;
}

export interface Company {
  id: string;
  name: string;
  description: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
  industry: string;
  size: string;
  website: string;
  isActive: boolean;
  subscriptionPlan: string;
  stats: {
    totalProjects: number;
    totalAdmins: number;
    totalUsers: number;
  };
  fullAddress: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface FullAdminUser {
  id: string;
  fullname: string;
  username: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  adminArea: string;
  permissions: Permissions;
  isActive: boolean;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  loginAttempts: number;
  status: string;
  isLocked: boolean;
  createdAt: string;
  updatedAt: string;
  company: Company;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: AdminUser;
    token: string;
    tokenType: string;
    expiresIn: string;
    permissions: Permissions;
  };
}

export interface AdminResponse {
  success: boolean;
  message: string;
  data: {
    admin: FullAdminUser;
  };
}

export const api = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${BASE_URL}/api/auth/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Login failed' }));
      throw new Error(error.message || 'Login failed');
    }

    return response.json();
  },

  async getAdmin(adminId: string, token: string): Promise<AdminResponse> {
    const response = await fetch(`${BASE_URL}/api/admin/${adminId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Failed to fetch admin details' }));
      throw new Error(error.message || 'Failed to fetch admin details');
    }

    return response.json();
  },

  async logout(token: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${BASE_URL}/api/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Logout failed' }));
      throw new Error(error.message || 'Logout failed');
    }

    return response.json();
  },

  async createEmployee(data: any, token: string): Promise<{ success: boolean; message: string; data: any }> {
    const response = await fetch(`${BASE_URL}/api/employee/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Failed to create employee' }));
      // Extract the full error message including validation details
      const errorMessage = error.message || error.error || 'Failed to create employee';
      throw new Error(errorMessage);
    }

    return response.json();
  },

  async getEmployeesList(token: string, page: number = 1, limit: number = 10): Promise<{
    success: boolean;
    message: string;
    data: {
      message: string;
      employees: {
        docs: any[];
        totalDocs: number;
        limit: number;
        totalPages: number;
        page: number;
        pagingCounter: number;
        hasPrevPage: boolean;
        hasNextPage: boolean;
        prevPage: number | null;
        nextPage: number | null;
      };
    };
  }> {
    const response = await fetch(`${BASE_URL}/api/employee/list?page=${page}&limit=${limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Failed to fetch employees' }));
      throw new Error(error.message || 'Failed to fetch employees');
    }

    return response.json();
  },

  async getEmployeeById(employeeId: string, token: string): Promise<{
    success: boolean;
    message: string;
    data: {
      message: string;
      employee: any;
    };
  }> {
    const response = await fetch(`${BASE_URL}/api/employee/${employeeId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Failed to fetch employee details' }));
      throw new Error(error.message || 'Failed to fetch employee details');
    }

    return response.json();
  },

  async updateEmployee(employeeId: string, data: any, token: string): Promise<{
    success: boolean;
    message: string;
    data: any;
  }> {
    const response = await fetch(`${BASE_URL}/api/employee/${employeeId}/update`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Failed to update employee' }));
      throw new Error(error.message || 'Failed to update employee');
    }

    return response.json();
  },

  async deactivateEmployee(employeeId: string, token: string): Promise<{
    success: boolean;
    message: string;
    data: any;
  }> {
    const response = await fetch(`${BASE_URL}/api/employee/${employeeId}/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Failed to deactivate employee' }));
      throw new Error(error.message || 'Failed to deactivate employee');
    }

    return response.json();
  },

  async reactivateEmployee(employeeId: string, token: string): Promise<{
    success: boolean;
    message: string;
    data: any;
  }> {
    const response = await fetch(`${BASE_URL}/api/employee/${employeeId}/reactivate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Failed to reactivate employee' }));
      throw new Error(error.message || 'Failed to reactivate employee');
    }

    return response.json();
  },

  async getEmployeeStats(token: string): Promise<{
    success: boolean;
    message: string;
    data: {
      message: string;
      stats: {
        overview: {
          _id: null;
          totalEmployees: number;
          activeEmployees: number;
          lockedAccounts: number;
          avgRating: number;
        };
        departmentDistribution: Array<{
          _id: string;
          count: number;
          avgRating: number;
        }>;
        roleDistribution: Array<{
          _id: string;
          count: number;
          avgRating: number;
        }>;
      };
    };
  }> {
    const response = await fetch(`${BASE_URL}/api/employee/stats/overview`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Failed to fetch employee statistics' }));
      throw new Error(error.message || 'Failed to fetch employee statistics');
    }

    return response.json();
  },
};

