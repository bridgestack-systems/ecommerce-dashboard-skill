export interface Order {
  id: string;
  customer: string;
  email: string;
  product: string;
  category: string;
  amount: number;
  status: 'completed' | 'processing' | 'shipped' | 'cancelled' | 'refunded';
  date: string;
  items: number;
}

export interface MetricCard {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
  color: 'blue' | 'green' | 'purple' | 'orange';
}

export interface ChartDataPoint {
  label: string;
  value: number;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  orders: number;
}

export type SortField = keyof Pick<Order, 'customer' | 'product' | 'amount' | 'date' | 'status'>;
export type SortDirection = 'asc' | 'desc';

export type NavSection = 'dashboard' | 'products' | 'customers' | 'analytics';
