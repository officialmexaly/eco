"use client"

import { Calendar, Plus, ChevronRight, DollarSign, FileText, TrendingUp, CheckCircle2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleTaxReports = [
  {
    id: '1',
    reportNumber: 'TAX-2024-Q1',
    period: 'Q1 2024',
    startDate: '2024-01-01',
    endDate: '2024-03-31',
    totalSales: 145000,
    taxCollected: 14500,
    status: 'filed'
  },
  {
    id: '2',
    reportNumber: 'TAX-2023-Q4',
    period: 'Q4 2023',
    startDate: '2023-10-01',
    endDate: '2023-12-31',
    totalSales: 132000,
    taxCollected: 13200,
    status: 'filed'
  },
  {
    id: '3',
    reportNumber: 'TAX-2023-Q3',
    period: 'Q3 2023',
    startDate: '2023-07-01',
    endDate: '2023-09-30',
    totalSales: 128000,
    taxCollected: 12800,
    status: 'filed'
  }
];

const statusConfig = {
  filed: { label: 'Filed', color: 'bg-green-50 text-green-700' },
  pending: { label: 'Pending', color: 'bg-yellow-50 text-yellow-700' },
  draft: { label: 'Draft', color: 'bg-gray-50 text-gray-700' }
};

export default function TaxReportsPage() {
  const metrics = [
    { label: 'Total Tax Collected', value: '$56,780', icon: DollarSign },
    { label: 'This Quarter', value: '$14,500', icon: Calendar },
    { label: 'Reports Filed', value: '12', icon: FileText },
    { label: 'Avg per Quarter', value: '$14,195', icon: TrendingUp }
  ];

  const columns = [
    { key: 'reportNumber', label: 'Report #' },
    { key: 'period', label: 'Period' },
    { key: 'startDate', label: 'Start Date' },
    { key: 'endDate', label: 'End Date' },
    { key: 'totalSales', label: 'Total Sales', format: (val: number) => `$${val.toLocaleString()}` },
    { key: 'taxCollected', label: 'Tax Collected', format: (val: number) => `$${val.toLocaleString()}` },
    {
      key: 'status',
      label: 'Status',
      format: (val: string) => <StatusBadge status={val} config={statusConfig} />
    }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Accounting</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Tax Reports</span>
      </div>

      <PageHeader
        title="Tax Reports"
        description="View and manage tax reports"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            Generate Report
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleTaxReports}
        columns={columns}
        searchPlaceholder="Search tax reports..."
      />
    </div>
  );
}
