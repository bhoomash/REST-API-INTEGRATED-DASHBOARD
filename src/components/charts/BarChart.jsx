import React from 'react';
import { Bar } from 'react-chartjs-2';
import { defaultOptions, CORPORATE_PALETTE } from '../../constants/chartConfigs';

export const BarChart = React.memo(({ labels = [], data = [], label = 'Orders', color = CORPORATE_PALETTE.blue }) => {
  const chartData = {
    labels,
    datasets: [
      {
        label,
        data,
        backgroundColor: color,
        borderRadius: 4,
        maxBarThickness: 32,
      },
    ],
  };

  return <Bar data={chartData} options={defaultOptions} />;
});

BarChart.displayName = 'BarChart';
