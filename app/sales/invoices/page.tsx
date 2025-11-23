"use client"

import { Receipt, Plus, ChevronRight, DollarSign, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleInvoices = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    date: '2024-01-20',
    customerName: 'Acme Corporation',
    dueDate: '2024-02-20',
    total: 5500,
    status: 'paid'
  },
  {
    id: '2',
    invoiceNumber: 'INV-2024-002',
    date: '2024-01-22',
    customerName: 'Tech Solutions Inc',
    dueDate: '2024-02-22',
    total: 3850,
    status: 'pending'
  },
  {
    id: '3',
    invoiceNumber: 'INV-2024-003',
    date: '2024-01-25',
    customerName: 'Global Industries',
    dueDate: '2024-01-30',
    total: 4125,
    status: 'overdue'
  }
];

const statusConfig = {
  paid: { label: 'Paid', color: 'bg-green-50 text-green-700' },
  pending: { label: 'Pending', color: 'bg-yellow-50 text-yellow-700' },
  overdue: { label: 'Overdue', color: 'bg-red-50 text-red-700' },
  cancelled: { label: 'Cancelled', color: 'bg-gray-50 text-gray-700' }
};

export default function InvoicesPage() {
  const metrics = [
    { label: 'Total Revenue', value: '$145,230', icon: DollarSign },
    { label: 'Paid Invoices', value: '32', icon: CheckCircle2 },
    { label: 'Pending', value: '12', icon: Clock },
    { label: 'Overdue', value: '4', icon: AlertCircle }
  ];

  const columns = [
    { key: 'invoiceNumber', label: 'Invoice #' },
    { key: 'customerName', label: 'Customer' },
    { key: 'date', label: 'Date' },
    { key: 'dueDate', label: 'Due Date' },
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
        <span className="text-gray-900 font-medium">Sales Invoices</span>
      </div>

      <PageHeader
        title="Sales Invoices"
        description="Manage and track sales invoices"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Invoice
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleInvoices}
        columns={columns}
        searchPlaceholder="Search invoices..."
      />
    </div>
  );
}
