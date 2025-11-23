"use client"

import { Receipt, Plus, ChevronRight, DollarSign, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const samplePurchaseInvoices = [
  {
    id: '1',
    invoiceNumber: 'PI-2024-001',
    date: '2024-01-20',
    supplierName: 'ABC Suppliers Ltd',
    dueDate: '2024-02-20',
    total: 8500,
    status: 'paid'
  },
  {
    id: '2',
    invoiceNumber: 'PI-2024-002',
    date: '2024-01-22',
    supplierName: 'XYZ Trading Co',
    dueDate: '2024-02-22',
    total: 6200,
    status: 'pending'
  },
  {
    id: '3',
    invoiceNumber: 'PI-2024-003',
    date: '2024-01-25',
    supplierName: 'Global Wholesalers',
    dueDate: '2024-01-30',
    total: 12000,
    status: 'overdue'
  }
];

const statusConfig = {
  paid: { label: 'Paid', color: 'bg-green-50 text-green-700' },
  pending: { label: 'Pending', color: 'bg-yellow-50 text-yellow-700' },
  overdue: { label: 'Overdue', color: 'bg-red-50 text-red-700' },
  cancelled: { label: 'Cancelled', color: 'bg-gray-50 text-gray-700' }
};

export default function PurchaseInvoicesPage() {
  const metrics = [
    { label: 'Total Expenses', value: '$68,420', icon: DollarSign },
    { label: 'Paid', value: '28', icon: CheckCircle2 },
    { label: 'Pending', value: '9', icon: Clock },
    { label: 'Overdue', value: '3', icon: AlertCircle }
  ];

  const columns = [
    { key: 'invoiceNumber', label: 'Invoice #' },
    { key: 'supplierName', label: 'Supplier' },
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
        <span>Purchase</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Purchase Invoices</span>
      </div>

      <PageHeader
        title="Purchase Invoices"
        description="Manage and track supplier invoices"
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
        data={samplePurchaseInvoices}
        columns={columns}
        searchPlaceholder="Search invoices..."
      />
    </div>
  );
}
