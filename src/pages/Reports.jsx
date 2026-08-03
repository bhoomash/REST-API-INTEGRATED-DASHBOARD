import React, { useState, useEffect, useCallback, useMemo } from 'react';
import toast from 'react-hot-toast';
import { PageHeader } from '../components/common/PageHeader';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Table } from '../components/data/Table';
import { Select } from '../components/common/Select';
import { reportApi } from '../services/api';
import { exportToCSV } from '../utils/csvExport';
import { FiDownload, FiFileText, FiRefreshCw } from 'react-icons/fi';

export const Reports = () => {
  const [reportType, setReportType] = useState('sales');
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReport = useCallback(async (type) => {
    setLoading(true);
    try {
      const data = await reportApi.generate(type);
      setReportData(data);
    } catch (err) {
      console.error('Failed to generate report', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReport(reportType);
  }, [reportType, fetchReport]);

  const handleExport = useCallback(() => {
    if (!reportData || reportData.length === 0) {
      toast.error('No report data available to export.');
      return;
    }
    exportToCSV(reportData, `${reportType}_report_${new Date().toISOString().split('T')[0]}`);
    toast.success(`Successfully exported ${reportType} report to CSV.`);
  }, [reportData, reportType]);

  const columns = useMemo(
    () =>
      reportData.length > 0
        ? Object.keys(reportData[0]).map((key) => ({
            key,
            title: key.replace(/([A-Z])/g, ' $1').toUpperCase(),
            render: (val) => (typeof val === 'object' ? JSON.stringify(val) : String(val ?? '')),
          }))
        : [],
    [reportData]
  );


  return (
    <div className="bg-white">
      <PageHeader
        title="Enterprise System Reports"
        description="Generate audit logs, financial summaries, user rosters, and inventory reports."
        action={
          <Button variant="primary" icon={FiDownload} onClick={handleExport} disabled={loading || reportData.length === 0}>
            Export CSV
          </Button>
        }
      />

      {/* Report Selection Filter Card */}
      <Card bodyClassName="p-5" className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-slate-100 text-slate-900 rounded-lg border border-slate-300">
              <FiFileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Select Audit Report Module</h3>
              <p className="text-xs text-slate-500 font-medium">Choose dataset to generate structured data summary</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Select
              options={[
                { value: 'sales', label: 'Sales & Transactions Report' },
                { value: 'users', label: 'User Directory & Roster' },
                { value: 'products', label: 'Inventory & Product Valuation' },
              ]}
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-64 py-2 font-bold text-xs"
            />
            <Button variant="outline" size="md" icon={FiRefreshCw} onClick={() => fetchReport(reportType)} loading={loading}>
              Reload
            </Button>
          </div>
        </div>
      </Card>

      {/* Generated Report Data Table */}
      <Card title={`Report Output: ${reportType.toUpperCase()}`} subtitle={`${reportData.length} records generated`}>
        <Table columns={columns} data={reportData} loading={loading} />
      </Card>
    </div>
  );
};

export default Reports;
