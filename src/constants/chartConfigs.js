import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

// Register Chart.js elements once
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const CORPORATE_PALETTE = {
  blue: '#000000',
  blueLight: 'rgba(0, 0, 0, 0.05)',
  emerald: '#1e293b',
  amber: '#475569',
  purple: '#64748b',
  indigo: '#94a3b8',
  rose: '#cbd5e1',
  slate: '#000000',
};

export const defaultOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        font: { family: 'Inter', size: 12, weight: 'bold' },
        color: '#000000',
        usePointStyle: true,
        padding: 16,
      },
    },
    tooltip: {
      backgroundColor: '#000000',
      titleColor: '#ffffff',
      bodyColor: '#ffffff',
      titleFont: { family: 'Inter', size: 13, weight: 'bold' },
      bodyFont: { family: 'Inter', size: 12 },
      padding: 12,
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { font: { family: 'Inter', size: 11, weight: 'bold' }, color: '#000000' },
    },
    y: {
      grid: { color: 'rgba(0, 0, 0, 0.1)' },
      ticks: { font: { family: 'Inter', size: 11, weight: 'bold' }, color: '#000000' },
    },
  },
};
