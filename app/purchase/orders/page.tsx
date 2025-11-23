"use client"

import { Package, Plus, ChevronRight, Clock, CheckCircle2, AlertCircle, DollarSign } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const samplePurchaseOrders = [
  {
    id: '1',
    orderNumber: 'PO-2024-001',
    date: '2024-01-20',
    supplierName: 'ABC Suppliers Ltd',
    expectedDate: '2024-02-10',
    total: 8500,
    status: 'confirmed'
  },
  {
    id: '2',
    orderNumber: 'PO-2024-002',
    date: '2024-01-22',
    supplierName: 'XYZ Trading Co',
    expectedDate: '2024-02-15',
    total: 6200,
    status: 'pending'
  },
  {
    id: '3',
    orderNumber: 'PO-2024-003',
    date: '2024-01-25',
    supplierName: 'Global Wholesalers',
    expectedDate: '2024-02-20',
    total: 12000,
    status: 'received'
  }
];

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-yellow-50 text-yellow-700' },
  confirmed: { label: 'Confirmed', color: 'bg-blue-50 text-blue-700' },
  received: { label: 'Received', color: 'bg-green-50 text-green-700' },
  cancelled: { label: 'Cancelled', color: 'bg-red-50 text-red-700' }
};

export default function PurchaseOrdersPage() {
  const metrics = [
    { label: 'Total Orders', value: '64', icon: Package },
    { label: 'Pending', value: '18', icon: Clock },
    { label: 'Confirmed', value: '32', icon: CheckCircle2 },
    { label: 'Total Value', value: '$89,450', icon: DollarSign }
  ];

  const columns = [
    { key: 'orderNumber', label: 'PO Number' },
    { key: 'supplierName', label: 'Supplier' },
    { key: 'date', label: 'Order Date' },
    { key: 'expectedDate', label: 'Expected Date' },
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
        <span className="text-gray-900 font-medium">Purchase Orders</span>
      </div>

      <PageHeader
        title="Purchase Orders"
        description="Manage and track purchase orders from suppliers"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Order
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={samplePurchaseOrders}
        columns={columns}
        searchPlaceholder="Search purchase orders..."
      />
    </div>
  );
}
