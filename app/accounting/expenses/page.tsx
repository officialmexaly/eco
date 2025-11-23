"use client"

import { FileText, Plus, ChevronRight, DollarSign, Tag, Calendar, TrendingUp } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleExpenses = [
  {
    id: '1',
    expenseNumber: 'EXP-2024-001',
    date: '2024-01-20',
    category: 'Office Supplies',
    description: 'Printer paper and ink cartridges',
    amount: 250,
    status: 'approved'
  },
  {
    id: '2',
    expenseNumber: 'EXP-2024-002',
    date: '2024-01-22',
    category: 'Utilities',
    description: 'Electricity bill - January',
    amount: 1200,
    status: 'approved'
  },
  {
    id: '3',
    expenseNumber: 'EXP-2024-003',
    date: '2024-01-25',
    category: 'Marketing',
    description: 'Social media advertising',
    amount: 3500,
    status: 'pending'
  }
];

const statusConfig = {
  approved: { label: 'Approved', color: 'bg-green-50 text-green-700' },
  pending: { label: 'Pending', color: 'bg-yellow-50 text-yellow-700' },
  rejected: { label: 'Rejected', color: 'bg-red-50 text-red-700' }
};

export default function ExpensesPage() {
  const metrics = [
    { label: 'Total Expenses', value: '$45,670', icon: DollarSign },
    { label: 'This Month', value: '$12,340', icon: Calendar },
    { label: 'Categories', value: '12', icon: Tag },
    { label: 'Avg per Month', value: '$15,223', icon: TrendingUp }
  ];

  const columns = [
    { key: 'expenseNumber', label: 'Expense #' },
    { key: 'date', label: 'Date' },
    { key: 'category', label: 'Category' },
    { key: 'description', label: 'Description' },
    { key: 'amount', label: 'Amount', format: (val: number) => `$${val.toLocaleString()}` },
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
        <span className="text-gray-900 font-medium">Expenses</span>
      </div>

      <PageHeader
        title="Expenses"
        description="Track and manage business expenses"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Expense
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleExpenses}
        columns={columns}
        searchPlaceholder="Search expenses..."
      />
    </div>
  );
}
