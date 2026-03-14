import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { revenueData } from '../data/mockData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function RevenueChart() {
  const labels = revenueData.map((d) => d.month);
  const revenues = revenueData.map((d) => d.revenue);
  const orders = revenueData.map((d) => d.orders);

  const data = {
    labels,
    datasets: [
      {
        label: 'Revenue ($)',
        data: revenues,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.08)',
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.4,
        fill: true,
        yAxisID: 'y',
      },
      {
        label: 'Orders',
        data: orders,
        borderColor: '#a855f7',
        backgroundColor: 'rgba(168,85,247,0.04)',
        pointBackgroundColor: '#a855f7',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.4,
        fill: false,
        yAxisID: 'y1',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top' as const,
        align: 'end' as const,
        labels: {
          boxWidth: 10,
          boxHeight: 10,
          padding: 16,
          font: { size: 12 },
          color: '#6b7280',
        },
      },
      tooltip: {
        backgroundColor: '#1f2937',
        titleColor: '#f9fafb',
        bodyColor: '#d1d5db',
        padding: 12,
        borderColor: '#374151',
        borderWidth: 1,
        callbacks: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          label(ctx: any) {
            const y: number = ctx.parsed.y ?? 0;
            if (ctx.dataset.label === 'Revenue ($)') {
              return ` Revenue: $${y.toLocaleString()}`;
            }
            return ` Orders: ${y}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#9ca3af', font: { size: 12 } },
        border: { display: false },
      },
      y: {
        position: 'left' as const,
        grid: { color: '#f3f4f6' },
        ticks: {
          color: '#9ca3af',
          font: { size: 11 },
          callback: (v: string | number) => `$${Number(v) / 1000}k`,
        },
        border: { display: false },
      },
      y1: {
        position: 'right' as const,
        grid: { drawOnChartArea: false },
        ticks: { color: '#9ca3af', font: { size: 11 } },
        border: { display: false },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-gray-900">Revenue Overview</h3>
        <p className="text-sm text-gray-500 mt-0.5">Monthly revenue and orders — last 12 months</p>
      </div>
      <div className="h-64">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
