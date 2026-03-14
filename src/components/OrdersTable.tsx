import { useState, useMemo } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Order, SortField, SortDirection } from '../types';
import clsx from 'clsx';

interface OrdersTableProps {
  orders: Order[];
}

const STATUS_STYLES: Record<Order['status'], string> = {
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  processing: 'bg-blue-50 text-blue-700 border-blue-200',
  shipped: 'bg-purple-50 text-purple-700 border-purple-200',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
  refunded: 'bg-gray-100 text-gray-600 border-gray-200',
};

const PAGE_SIZE = 10;

export default function OrdersTable({ orders }: OrdersTableProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<Order['status'] | 'all'>('all');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDir, setSortDir] = useState<SortDirection>('desc');
  const [page, setPage] = useState(1);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setPage(1);
  };

  const filtered = useMemo(() => {
    return orders
      .filter((o) => {
        const q = search.toLowerCase();
        const matchSearch = !q || o.customer.toLowerCase().includes(q) || o.id.toLowerCase().includes(q) || o.product.toLowerCase().includes(q);
        const matchStatus = statusFilter === 'all' || o.status === statusFilter;
        return matchSearch && matchStatus;
      })
      .sort((a, b) => {
        let diff = 0;
        if (sortField === 'amount') diff = a.amount - b.amount;
        else if (sortField === 'date') diff = a.date.localeCompare(b.date);
        else diff = String(a[sortField]).localeCompare(String(b[sortField]));
        return sortDir === 'asc' ? diff : -diff;
      });
  }, [orders, search, statusFilter, sortField, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown size={13} className="text-gray-400" />;
    return sortDir === 'asc' ? <ArrowUp size={13} className="text-blue-500" /> : <ArrowDown size={13} className="text-blue-500" />;
  };

  const thClass = (_field: SortField) =>
    clsx('text-left text-xs font-semibold text-gray-500 uppercase tracking-wide cursor-pointer select-none whitespace-nowrap px-3 py-3 hover:text-gray-700 transition-colors');

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h3 className="text-base font-semibold text-gray-900">Recent Orders</h3>
          <p className="text-sm text-gray-500">{filtered.length} orders found</p>
        </div>
        <div className="sm:ml-auto flex flex-col sm:flex-row gap-2">
          {/* Search */}
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search orders..."
              className="pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-48"
            />
          </div>
          {/* Status filter */}
          <div className="relative">
            <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value as Order['status'] | 'all'); setPage(1); }}
              className="pl-8 pr-8 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="cancelled">Cancelled</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className={thClass('customer')} onClick={() => handleSort('customer')}>
                <span className="flex items-center gap-1.5">Customer <SortIcon field="customer" /></span>
              </th>
              <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 py-3 whitespace-nowrap">
                Order ID
              </th>
              <th className={thClass('product')} onClick={() => handleSort('product')}>
                <span className="flex items-center gap-1.5">Product <SortIcon field="product" /></span>
              </th>
              <th className={thClass('amount')} onClick={() => handleSort('amount')}>
                <span className="flex items-center gap-1.5">Amount <SortIcon field="amount" /></span>
              </th>
              <th className={thClass('status')} onClick={() => handleSort('status')}>
                <span className="flex items-center gap-1.5">Status <SortIcon field="status" /></span>
              </th>
              <th className={thClass('date')} onClick={() => handleSort('date')}>
                <span className="flex items-center gap-1.5">Date <SortIcon field="date" /></span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-gray-400 text-sm">No orders found</td>
              </tr>
            ) : (
              paginated.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-3 py-3">
                    <div>
                      <p className="text-sm font-medium text-gray-900 whitespace-nowrap">{order.customer}</p>
                      <p className="text-xs text-gray-400">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className="text-sm font-mono text-gray-600">{order.id}</span>
                  </td>
                  <td className="px-3 py-3">
                    <div>
                      <p className="text-sm text-gray-700 whitespace-nowrap">{order.product}</p>
                      <p className="text-xs text-gray-400">{order.category} · {order.items} item{order.items > 1 ? 's' : ''}</p>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className="text-sm font-semibold text-gray-900">${order.amount.toLocaleString()}</span>
                  </td>
                  <td className="px-3 py-3">
                    <span className={clsx(
                      'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border capitalize',
                      STATUS_STYLES[order.status]
                    )}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="text-sm text-gray-500 whitespace-nowrap">{order.date}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={clsx(
                    'w-7 h-7 rounded-lg text-xs font-medium',
                    page === p ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  {p}
                </button>
              );
            })}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
