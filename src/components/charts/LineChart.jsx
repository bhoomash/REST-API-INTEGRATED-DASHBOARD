import React from 'react';
import { Line } from 'react-chartjs-2';
import { defaultOptions, CORPORATE_PALETTE } from '../../constants/chartConfigs';

export const LineChart = React.memo(({ labels = [], data = [], label = 'Revenue ($)', color = CORPORATE_PALETTE.blue }) => {
  const chartData = {
    labels,
    datasets: [
      {
        label,
        data,
        borderColor: color,
        backgroundColor: `${color}15`,
        borderWidth: 2,
        tension: 0.3,
        fill: true,
        pointBackgroundColor: color,
        pointBorderColor: '#ffffff',
        pointHoverRadius: 6,
      },
    ],
  };

  return <Line data={chartData} options={defaultOptions} />;
});

LineChart.displayName = 'LineChart';
