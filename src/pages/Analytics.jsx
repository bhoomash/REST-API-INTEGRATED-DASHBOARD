import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { Card } from '../components/common/Card';
import { Select } from '../components/common/Select';
import { Skeleton } from '../components/common/Skeleton';
import { ChartWrapper } from '../components/charts/ChartWrapper';
import { LineChart } from '../components/charts/LineChart';
import { BarChart } from '../components/charts/BarChart';
import { PieChart } from '../components/charts/PieChart';
import { DoughnutChart } from '../components/charts/DoughnutChart';
import { analyticsApi, productApi } from '../services/api';
import { formatCurrency, formatNumber } from '../utils/formatters';
import { FiTrendingUp, FiShoppingBag, FiDollarSign, FiAward } from 'react-icons/fi';

export const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [data, setData] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    try {
      const [analyticsRes, productsRes] = await Promise.all([
        analyticsApi.getOverview(),
        productApi.getAll({ limit: 5, sortBy: 'sales', sortOrder: 'desc' }),
      ]);
      setData(analyticsRes);
      setTopProducts(productsRes.data);
    } catch (err) {
      console.error('Failed to load analytics', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange, fetchAnalytics]);

  const timeRangeOptions = useMemo(
    () => [
      { value: '7d', label: 'Last 7 Days' },
      { value: '30d', label: 'Last 30 Days' },
      { value: '90d', label: 'Last 90 Days' },
      { value: '1y', label: 'Past 1 Year' },
    ],
    []
  );

  return (
    <div className="bg-white">
      <PageHeader
        title="Deep Analytics & Insights"
        description="Comprehensive analysis of financial growth, Indian tech hub attribution, and category breakdown."
        action={
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-700 font-extrabold">Time Horizon:</span>
            <Select
              options={timeRangeOptions}
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="w-36 py-1.5 font-bold text-xs"
            />
          </div>
        }
      />

      {/* Revenue & Growth Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <Card bodyClassName="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold text-slate-900 uppercase">Gross Platform Revenue</span>
            <FiDollarSign className="text-slate-900 h-5 w-5" />
          </div>
          {loading ? (
            <Skeleton className="h-8 w-32" />
          ) : (
            <div>
              <p className="text-2xl font-extrabold text-slate-900">{formatCurrency(28495000)}</p>
              <p className="text-xs text-slate-900 font-bold mt-1 flex items-center">
                <FiTrendingUp className="mr-1" /> +18.2% vs previous period
              </p>
            </div>
          )}
        </Card>

        <Card bodyClassName="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold text-slate-900 uppercase">Average Order Value</span>
            <FiShoppingBag className="text-slate-900 h-5 w-5" />
          </div>
          {loading ? (
            <Skeleton className="h-8 w-32" />
          ) : (
            <div>
              <p className="text-2xl font-extrabold text-slate-900">{formatCurrency(74205)}</p>
              <p className="text-xs text-slate-900 font-bold mt-1 flex items-center">
                <FiTrendingUp className="mr-1" /> +5.4% expansion
              </p>
            </div>
          )}
        </Card>

        <Card bodyClassName="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold text-slate-900 uppercase">Conversion Efficiency</span>
            <FiAward className="text-slate-900 h-5 w-5" />
          </div>
          {loading ? (
            <Skeleton className="h-8 w-32" />
          ) : (
            <div>
              <p className="text-2xl font-extrabold text-slate-900">3.84%</p>
              <p className="text-xs text-slate-900 font-bold mt-1 flex items-center">
                <FiTrendingUp className="mr-1" /> +1.2% benchmark beat
              </p>
            </div>
          )}
        </Card>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartWrapper title="Sales Trend Analysis (INR)" subtitle="Revenue progression over selected time horizon">
          {loading ? (
            <Skeleton className="h-full w-full" />
          ) : (
            <LineChart labels={data?.salesTrend?.labels} data={data?.salesTrend?.revenue} color="#0f172a" />
          )}
        </ChartWrapper>

        <ChartWrapper title="Monthly Growth Breakdown" subtitle="Completed orders transaction rate">
          {loading ? (
            <Skeleton className="h-full w-full" />
          ) : (
            <BarChart labels={data?.salesTrend?.labels} data={data?.salesTrend?.orders} label="Completed Transactions" color="#0f172a" />
          )}
        </ChartWrapper>
      </div>

      {/* Category & Top Products Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartWrapper title="Category Distribution" subtitle="Inventory sales share per product line">
          {loading ? (
            <Skeleton className="h-full w-full" />
          ) : (
            <PieChart labels={data?.categoryDistribution?.labels} data={data?.categoryDistribution?.data} />
          )}
        </ChartWrapper>

        <ChartWrapper title="Regional Tech Hub Attribution" subtitle="Acquisition by regional hub">
          {loading ? (
            <Skeleton className="h-full w-full" />
          ) : (
            <DoughnutChart labels={data?.trafficSources?.labels} data={data?.trafficSources?.data} />
          )}
        </ChartWrapper>

        <Card title="Top Selling Products" subtitle="Highest grossing SKU inventory">
          <div className="divide-y divide-slate-100">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="py-3 flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-lg" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-28 mb-1" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                  </div>
                ))
              : topProducts.map((p, idx) => (
                  <div key={p.id} className="py-3 flex items-center justify-between first:pt-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <div className="h-7 w-7 rounded-lg bg-slate-900 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                        #{idx + 1}
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-slate-900 truncate max-w-[140px]">
                          {p.name}
                        </p>
                        <p className="text-[10px] text-slate-500 font-medium">{p.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-extrabold text-slate-900">{formatCurrency(p.price)}</p>
                      <p className="text-[10px] text-slate-500 font-medium">{formatNumber(p.sales)} sales</p>
                    </div>
                  </div>
                ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
