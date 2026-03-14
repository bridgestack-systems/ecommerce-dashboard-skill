import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { topProductsData } from '../data/mockData';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function TopProductsChart() {
  const data = {
    labels: topProductsData.map((d) => d.label),
    datasets: [
      {
        label: 'Revenue ($)',
        data: topProductsData.map((d) => d.value),
        backgroundColor: [
          'rgba(59,130,246,0.85)',
          'rgba(99,102,241,0.85)',
          'rgba(168,85,247,0.85)',
          'rgba(16,185,129,0.85)',
          'rgba(245,158,11,0.85)',
          'rgba(239,68,68,0.85)',
          'rgba(20,184,166,0.85)',
        ],
        borderRadius: 6,
        borderSkipped: false,
        hoverBackgroundColor: [
          'rgba(59,130,246,1)',
          'rgba(99,102,241,1)',
          'rgba(168,85,247,1)',
          'rgba(16,185,129,1)',
          'rgba(245,158,11,1)',
          'rgba(239,68,68,1)',
          'rgba(20,184,166,1)',
        ],
      },
    ],
  };

  const options = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1f2937',
        titleColor: '#f9fafb',
        bodyColor: '#d1d5db',
        padding: 12,
        callbacks: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          label(ctx: any) {
            return ` $${(ctx.parsed.x ?? 0).toLocaleString()}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { color: '#f3f4f6' },
        ticks: {
          color: '#9ca3af',
          font: { size: 11 },
          callback: (v: string | number) => `$${Number(v) / 1000}k`,
        },
        border: { display: false },
      },
      y: {
        grid: { display: false },
        ticks: {
          color: '#374151',
          font: { size: 12 },
        },
        border: { display: false },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-gray-900">Top Products</h3>
        <p className="text-sm text-gray-500 mt-0.5">Revenue by product — last 30 days</p>
      </div>
      <div className="h-64">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
