export interface StatCard {
  id: string;
  label: string;
  value: string;
  change: number;
  icon: string;
}

export interface SalesData {
  month: string;
  groupMargin: number;
  revenue: number;
}

export interface CategoryData {
  category: string;
  percentage: number;
  color: string;
}

export interface CountryData {
  country: string;
  percentage: number;
}

export interface Order {
  id: string;
  customer: string;
  product: string;
  amount: number;
  status: 'pending' | 'completed' | 'cancelled';
  date: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  orders: number;
  totalSpent: number;
  avatar?: string;
}
