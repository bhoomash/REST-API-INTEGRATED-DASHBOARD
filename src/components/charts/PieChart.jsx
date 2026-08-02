import React from 'react';
import { Pie } from 'react-chartjs-2';
import { CORPORATE_PALETTE } from '../../constants/chartConfigs';

export const PieChart = React.memo(({ labels = [], data = [] }) => {
  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: [
          CORPORATE_PALETTE.blue,
          CORPORATE_PALETTE.emerald,
          CORPORATE_PALETTE.indigo,
          CORPORATE_PALETTE.amber,
          CORPORATE_PALETTE.purple,
          CORPORATE_PALETTE.rose,
        ],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { font: { family: 'Inter', size: 12 }, usePointStyle: true, padding: 16 },
      },
      tooltip: {
        backgroundColor: '#0f172a',
        padding: 12,
        cornerRadius: 8,
      },
    },
  };

  return <Pie data={chartData} options={options} />;
});

PieChart.displayName = 'PieChart';
