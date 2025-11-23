"use client"

import { DollarSign, Plus, ChevronRight, CreditCard, CheckCircle2, Clock, XCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const samplePayments = [
  {
    id: '1',
    paymentNumber: 'PAY-2024-001',
    date: '2024-01-20',
    customer: 'Acme Corporation',
    invoiceNumber: 'INV-2024-001',
    amount: 5500,
    method: 'Bank Transfer',
    status: 'completed'
  },
  {
    id: '2',
    paymentNumber: 'PAY-2024-002',
    date: '2024-01-22',
    customer: 'Tech Solutions Inc',
    invoiceNumber: 'INV-2024-002',
    amount: 3850,
    method: 'Credit Card',
    status: 'pending'
  },
  {
    id: '3',
    paymentNumber: 'PAY-2024-003',
    date: '2024-01-25',
    customer: 'Global Industries',
    invoiceNumber: 'INV-2024-003',
    amount: 4125,
    method: 'Check',
    status: 'failed'
  }
];

const statusConfig = {
  completed: { label: 'Completed', color: 'bg-green-50 text-green-700' },
  pending: { label: 'Pending', color: 'bg-yellow-50 text-yellow-700' },
  failed: { label: 'Failed', color: 'bg-red-50 text-red-700' },
  refunded: { label: 'Refunded', color: 'bg-gray-50 text-gray-700' }
};

export default function PaymentsPage() {
  const metrics = [
    { label: 'Total Received', value: '$234,560', icon: DollarSign },
    { label: 'Completed', value: '156', icon: CheckCircle2 },
    { label: 'Pending', value: '23', icon: Clock },
    { label: 'Failed', value: '5', icon: XCircle }
  ];

  const columns = [
    { key: 'paymentNumber', label: 'Payment #' },
    { key: 'date', label: 'Date' },
    { key: 'customer', label: 'Customer' },
    { key: 'invoiceNumber', label: 'Invoice #' },
    { key: 'amount', label: 'Amount', format: (val: number) => `$${val.toLocaleString()}` },
    { key: 'method', label: 'Payment Method' },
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
        <span className="text-gray-900 font-medium">Payments</span>
      </div>

      <PageHeader
        title="Payments"
        description="Track and manage customer payments"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            Record Payment
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={samplePayments}
        columns={columns}
        searchPlaceholder="Search payments..."
      />
    </div>
  );
}
