"use client"

import { ArrowRight, Plus, ChevronRight, TrendingUp, TrendingDown, RefreshCw, Package } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleMovements = [
  {
    id: '1',
    date: '2024-01-20',
    productName: 'Product A',
    type: 'in',
    quantity: 100,
    from: 'Supplier',
    to: 'Main Warehouse',
    reference: 'PO-2024-001'
  },
  {
    id: '2',
    date: '2024-01-22',
    productName: 'Product B',
    type: 'out',
    quantity: 50,
    from: 'Main Warehouse',
    to: 'Customer',
    reference: 'SO-2024-001'
  },
  {
    id: '3',
    date: '2024-01-25',
    productName: 'Product C',
    type: 'transfer',
    quantity: 30,
    from: 'Main Warehouse',
    to: 'Secondary Warehouse',
    reference: 'TR-2024-001'
  }
];

const typeConfig = {
  in: { label: 'Stock In', color: 'bg-green-50 text-green-700' },
  out: { label: 'Stock Out', color: 'bg-red-50 text-red-700' },
  transfer: { label: 'Transfer', color: 'bg-blue-50 text-blue-700' },
  adjustment: { label: 'Adjustment', color: 'bg-yellow-50 text-yellow-700' }
};

export default function StockMovementsPage() {
  const metrics = [
    { label: 'Total Movements', value: '1,234', icon: ArrowRight },
    { label: 'Stock In', value: '456', icon: TrendingUp },
    { label: 'Stock Out', value: '589', icon: TrendingDown },
    { label: 'Transfers', value: '189', icon: RefreshCw }
  ];

  const columns = [
    { key: 'date', label: 'Date' },
    { key: 'productName', label: 'Product' },
    {
      key: 'type',
      label: 'Type',
      format: (val: string) => <StatusBadge status={val} config={typeConfig} />
    },
    { key: 'quantity', label: 'Quantity' },
    { key: 'from', label: 'From' },
    { key: 'to', label: 'To' },
    { key: 'reference', label: 'Reference' }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Inventory</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Stock Movements</span>
      </div>

      <PageHeader
        title="Stock Movements"
        description="Track all inventory movements and transfers"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Movement
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleMovements}
        columns={columns}
        searchPlaceholder="Search movements..."
      />
    </div>
  );
}
