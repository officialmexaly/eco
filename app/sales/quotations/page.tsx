"use client"

import { FileText, Plus, Search, Download, ChevronRight, Clock, CheckCircle2, XCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleQuotations = [
  {
    id: '1',
    quotationNumber: 'QT-2024-001',
    date: '2024-01-20',
    customerName: 'Acme Corporation',
    validUntil: '2024-02-20',
    total: 5500,
    status: 'pending'
  },
  {
    id: '2',
    quotationNumber: 'QT-2024-002',
    date: '2024-01-22',
    customerName: 'Tech Solutions Inc',
    validUntil: '2024-02-22',
    total: 3850,
    status: 'approved'
  },
  {
    id: '3',
    quotationNumber: 'QT-2024-003',
    date: '2024-01-25',
    customerName: 'Global Industries',
    validUntil: '2024-02-25',
    total: 4125,
    status: 'rejected'
  }
];

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-yellow-50 text-yellow-700' },
  approved: { label: 'Approved', color: 'bg-green-50 text-green-700' },
  rejected: { label: 'Rejected', color: 'bg-red-50 text-red-700' },
  expired: { label: 'Expired', color: 'bg-gray-50 text-gray-700' }
};

export default function QuotationsPage() {
  const metrics = [
    { label: 'Total Quotations', value: '48', icon: FileText },
    { label: 'Pending', value: '15', icon: Clock },
    { label: 'Approved', value: '25', icon: CheckCircle2 },
    { label: 'Rejected', value: '8', icon: XCircle }
  ];

  const columns = [
    { key: 'quotationNumber', label: 'Quotation #' },
    { key: 'customerName', label: 'Customer' },
    { key: 'date', label: 'Date' },
    { key: 'validUntil', label: 'Valid Until' },
    { key: 'total', label: 'Total', format: (val: number) => `$${val.toLocaleString()}` },
    {
      key: 'status',
      label: 'Status',
      format: (val: string) => <StatusBadge status={val} config={statusConfig} />
    }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Sales</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Quotations</span>
      </div>

      <PageHeader
        title="Quotations"
        description="Manage and track sales quotations"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Quotation
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleQuotations}
        columns={columns}
        searchPlaceholder="Search quotations..."
      />
    </div>
  );
}
