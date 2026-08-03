import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Avatar } from '../components/common/Avatar';
import { Skeleton } from '../components/common/Skeleton';
import { ChartWrapper } from '../components/charts/ChartWrapper';
import { LineChart } from '../components/charts/LineChart';
import { BarChart } from '../components/charts/BarChart';
import { DoughnutChart } from '../components/charts/DoughnutChart';
import { analyticsApi, userApi } from '../services/api';
import { formatCurrency, formatNumber, formatPercentage } from '../utils/formatters';
import { storage } from '../utils/storage';
import {
  FiUsers,
  FiDollarSign,
  FiShoppingBag,
  FiBox,
  FiActivity,
  FiTrendingUp,
  FiTrendingDown,
  FiRefreshCw,
} from 'react-icons/fi';

export const Dashboard = () => {
  const [data, setData] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      // Refresh DB cache to ensure Indian mock data is rendered
      storage.remove('hv_db_users');
      storage.remove('hv_db_products');

      const [analyticsRes, usersRes] = await Promise.all([
        analyticsApi.getOverview(),
        userApi.getAll({ limit: 5 }),
      ]);
      setData(analyticsRes);
      setRecentUsers(usersRes.data);
    } catch (err) {
      console.error('Failed to load dashboard data', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const kpis = useMemo(
    () => [
      {
        title: 'Total Users',
        value: formatNumber(data?.kpi?.totalUsers?.value),
        change: data?.kpi?.totalUsers?.change,
        isPositive: data?.kpi?.totalUsers?.isPositive,
        icon: FiUsers,
      },
      {
        title: 'Total Revenue',
        value: formatCurrency(data?.kpi?.revenue?.value),
        change: data?.kpi?.revenue?.change,
        isPositive: data?.kpi?.revenue?.isPositive,
        icon: FiDollarSign,
      },
      {
        title: 'Total Orders',
        value: formatNumber(data?.kpi?.orders?.value),
        change: data?.kpi?.orders?.change,
        isPositive: data?.kpi?.orders?.isPositive,
        icon: FiShoppingBag,
      },
      {
        title: 'Total Products',
        value: formatNumber(data?.kpi?.products?.value),
        change: data?.kpi?.products?.change,
        isPositive: data?.kpi?.products?.isPositive,
        icon: FiBox,
      },
      {
        title: 'Active Users',
        value: formatNumber(data?.kpi?.activeUsers?.value),
        change: data?.kpi?.activeUsers?.change,
        isPositive: data?.kpi?.activeUsers?.isPositive,
        icon: FiActivity,
      },
      {
        title: 'Growth Rate',
        value: formatPercentage(data?.kpi?.growthRate?.value),
        change: data?.kpi?.growthRate?.change,
        isPositive: data?.kpi?.growthRate?.isPositive,
        icon: FiTrendingUp,
      },
    ],
    [data]
  );


  return (
    <div className="bg-white">
      <PageHeader
        title="Executive Overview"
        description="Real-time system telemetry, Indian enterprise revenue distribution, and growth metrics."
        action={
          <Button variant="primary" size="sm" icon={FiRefreshCw} onClick={fetchDashboardData} loading={loading}>
            Refresh Telemetry
          </Button>
        }
      />

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="p-5">
                <Skeleton className="h-4 w-24 mb-3" />
                <Skeleton className="h-8 w-36 mb-2" />
                <Skeleton className="h-3 w-20" />
              </Card>
            ))
          : kpis.map((kpi, index) => {
              const Icon = kpi.icon;
              return (
                <Card key={index} bodyClassName="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                      {kpi.title}
                    </span>
                    <div className="p-2.5 rounded-lg bg-white border border-slate-300 text-slate-900">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      {kpi.value}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-bold">
                      {kpi.isPositive ? (
                        <span className="inline-flex items-center bg-slate-900 text-white px-2 py-0.5 rounded font-extrabold">
                          <FiTrendingUp className="mr-1 h-3 w-3" />
                          {kpi.change}%
                        </span>
                      ) : (
                        <span className="inline-flex items-center bg-white text-slate-900 border border-slate-300 px-2 py-0.5 rounded font-extrabold">
                          <FiTrendingDown className="mr-1 h-3 w-3" />
                          {kpi.change}%
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div>
          <ChartWrapper
            title="Revenue Performance Trend (INR)"
            subtitle="Monthly gross revenue metrics across Indian enterprise accounts"
          >
            {loading ? (
              <Skeleton className="h-full w-full" />
            ) : (
              <LineChart labels={data?.salesTrend?.labels} data={data?.salesTrend?.revenue} color="#0f172a" />
            )}
          </ChartWrapper>
        </div>

        <div>
          <ChartWrapper title="Indian Tech Hub Acquisition" subtitle="User acquisition by regional enterprise hub">
            {loading ? (
              <Skeleton className="h-full w-full" />
            ) : (
              <DoughnutChart labels={data?.trafficSources?.labels} data={data?.trafficSources?.data} />
            )}
          </ChartWrapper>
        </div>
      </div>

      {/* Bar Chart & Recent Users Table Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Monthly Orders Volume" subtitle="Total completed order transactions per month">
          {loading ? (
            <Skeleton className="h-full w-full" />
          ) : (
            <BarChart labels={data?.salesTrend?.labels} data={data?.salesTrend?.orders} label="Orders" color="#0f172a" />
          )}
        </ChartWrapper>

        <Card title="Recently Onboarded Users" subtitle="Latest team members registered in the portal">
          <div className="divide-y divide-slate-100">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="py-3 flex items-center gap-3">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-32 mb-1" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                ))
              : recentUsers.map((u) => (
                  <div key={u.id} className="py-3 flex items-center justify-between first:pt-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <Avatar src={u.avatar} name={u.name} size="md" />
                      <div>
                        <p className="text-xs font-extrabold text-slate-900">{u.name}</p>
                        <p className="text-[11px] text-slate-500 font-medium">{u.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={u.role === 'Admin' ? 'info' : 'neutral'}>{u.role}</Badge>
                      <span className="text-[10px] text-slate-600 font-bold hidden sm:inline">{u.lastActive}</span>
                    </div>
                  </div>
                ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
