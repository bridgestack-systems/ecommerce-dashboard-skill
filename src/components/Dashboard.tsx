import { DollarSign, ShoppingBag, Users, TrendingUp } from 'lucide-react';
import MetricCard from './MetricCard';
import RevenueChart from './RevenueChart';
import CategoryChart from './CategoryChart';
import TopProductsChart from './TopProductsChart';
import OrdersTable from './OrdersTable';
import { metrics } from '../data/mockData';
import type { Order } from '../types';

interface DashboardProps {
  orders: Order[];
}

export default function Dashboard({ orders }: DashboardProps) {
  const cards = [
    {
      title: 'Total Revenue',
      value: metrics.totalRevenue,
      change: metrics.revenueChange,
      changeLabel: 'vs. last month',
      icon: <DollarSign size={20} />,
      color: 'blue' as const,
    },
    {
      title: 'Total Orders',
      value: metrics.totalOrders.toLocaleString(),
      change: metrics.ordersChange,
      changeLabel: 'vs. last month',
      icon: <ShoppingBag size={20} />,
      color: 'green' as const,
    },
    {
      title: 'Total Customers',
      value: metrics.totalCustomers.toLocaleString(),
      change: metrics.customersChange,
      changeLabel: 'vs. last month',
      icon: <Users size={20} />,
      color: 'purple' as const,
    },
    {
      title: 'Conversion Rate',
      value: metrics.conversionRate,
      change: metrics.conversionChange,
      changeLabel: 'vs. last month',
      icon: <TrendingUp size={20} />,
      color: 'orange' as const,
    },
  ];

  return (
    <main className="p-4 md:p-6 space-y-6">
      {/* Page title */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">Welcome back, Alex. Here's what's happening today.</p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => (
          <MetricCard key={card.title} {...card} />
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <CategoryChart />
      </div>

      {/* Top products */}
      <TopProductsChart />

      {/* Orders table */}
      <OrdersTable orders={orders} />
    </main>
  );
}
