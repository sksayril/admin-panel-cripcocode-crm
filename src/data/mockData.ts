import { StatCard, SalesData, CategoryData, CountryData, Order, Customer } from '../types';

export const statCards: StatCard[] = [
  { id: '1', label: 'Total customers', value: '567,899', change: 2.3, icon: 'users' },
  { id: '2', label: 'Total revenue', value: '$3.465 M', change: -0.5, icon: 'dollar-sign' },
  { id: '3', label: 'Total orders', value: '1,136 M', change: -0.2, icon: 'shopping-cart' },
  { id: '4', label: 'Total returns', value: '1,789', change: -0.6, icon: 'rotate-ccw' },
];

export const salesData: SalesData[] = [
  { month: '1 Jul', groupMargin: 35, revenue: 45 },
  { month: '2 Jul', groupMargin: 45, revenue: 38 },
  { month: '3 Jul', groupMargin: 52, revenue: 42 },
  { month: '4 Jul', groupMargin: 60, revenue: 55 },
  { month: '5 Jul', groupMargin: 48, revenue: 65 },
  { month: '6 Jul', groupMargin: 55, revenue: 48 },
  { month: '7 Jul', groupMargin: 42, revenue: 72 },
  { month: '8 Jul', groupMargin: 65, revenue: 58 },
  { month: '9 Jul', groupMargin: 52, revenue: 45 },
  { month: '10 Jul', groupMargin: 58, revenue: 68 },
  { month: '11 Jul', groupMargin: 48, revenue: 52 },
  { month: '12 Jul', groupMargin: 70, revenue: 78 },
];

export const categoryData: CategoryData[] = [
  { category: 'Living room', percentage: 25, color: '#8B5CF6' },
  { category: 'Kids', percentage: 17, color: '#6366F1' },
  { category: 'Bedroom', percentage: 12, color: '#3B82F6' },
  { category: 'Office', percentage: 13, color: '#06B6D4' },
  { category: 'Bathroom', percentage: 8, color: '#10B981' },
  { category: 'Kitchen', percentage: 9, color: '#F59E0B' },
  { category: 'Dining room', percentage: 6, color: '#EF4444' },
  { category: 'Outdoor', percentage: 2, color: '#EC4899' },
  { category: 'Lighting', percentage: 3, color: '#F97316' },
  { category: 'Decor', percentage: 5, color: '#D946EF' },
];

export const countryData: CountryData[] = [
  { country: 'Poland', percentage: 19 },
  { country: 'Austria', percentage: 15 },
  { country: 'Spain', percentage: 15 },
  { country: 'Romania', percentage: 12 },
  { country: 'France', percentage: 11 },
  { country: 'Italy', percentage: 11 },
  { country: 'Germany', percentage: 10 },
  { country: 'Ukraine', percentage: 9 },
];

export const orders: Order[] = [
  { id: 'ORD-001', customer: 'John Doe', product: 'Modern Sofa', amount: 1250, status: 'completed', date: '2024-11-05' },
  { id: 'ORD-002', customer: 'Sarah Smith', product: 'Dining Table Set', amount: 850, status: 'pending', date: '2024-11-06' },
  { id: 'ORD-003', customer: 'Mike Johnson', product: 'Office Chair', amount: 450, status: 'completed', date: '2024-11-06' },
  { id: 'ORD-004', customer: 'Emma Wilson', product: 'Bed Frame', amount: 680, status: 'cancelled', date: '2024-11-07' },
  { id: 'ORD-005', customer: 'David Brown', product: 'Kitchen Cabinet', amount: 1400, status: 'pending', date: '2024-11-07' },
];

export const customers: Customer[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', orders: 15, totalSpent: 12500 },
  { id: '2', name: 'Sarah Smith', email: 'sarah@example.com', orders: 8, totalSpent: 6800 },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', orders: 22, totalSpent: 18900 },
  { id: '4', name: 'Emma Wilson', email: 'emma@example.com', orders: 12, totalSpent: 9200 },
  { id: '5', name: 'David Brown', email: 'david@example.com', orders: 18, totalSpent: 15600 },
];
