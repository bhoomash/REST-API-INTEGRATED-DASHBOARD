import React from 'react';
import { Card } from '../common/Card';

export const ChartWrapper = React.memo(({ title, subtitle, action, height = 'h-72', children }) => {
  return (
    <Card title={title} subtitle={subtitle} action={action} bodyClassName="p-4 sm:p-6">
      <div className={`relative w-full ${height} flex items-center justify-center`}>
        {children}
      </div>
    </Card>
  );
});

ChartWrapper.displayName = 'ChartWrapper';
