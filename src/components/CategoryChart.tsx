import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { categoryData } from '../data/mockData';

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ['#3b82f6', '#a855f7', '#10b981', '#f59e0b', '#ef4444'];

export default function CategoryChart() {
  const data = {
    labels: categoryData.map((d) => d.label),
    datasets: [
      {
        data: categoryData.map((d) => d.value),
        backgroundColor: COLORS,
        borderColor: COLORS.map(() => '#fff'),
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          boxWidth: 10,
          boxHeight: 10,
          padding: 12,
          font: { size: 12 },
          color: '#6b7280',
        },
      },
      tooltip: {
        backgroundColor: '#1f2937',
        titleColor: '#f9fafb',
        bodyColor: '#d1d5db',
        padding: 12,
        callbacks: {
          label(ctx: { label: string; parsed: number }) {
            return `  ${ctx.label}: ${ctx.parsed}%`;
          },
        },
      },
    },
  };

  const total = categoryData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-gray-900">Sales by Category</h3>
        <p className="text-sm text-gray-500 mt-0.5">Revenue share per category</p>
      </div>
      <div className="relative h-52">
        <Doughnut data={data} options={options} />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" style={{ top: '-16px' }}>
          <span className="text-2xl font-bold text-gray-900">{total}%</span>
          <span className="text-xs text-gray-400">total share</span>
        </div>
      </div>
    </div>
  );
}
