"use client"

import { Boxes, Plus, ChevronRight, Package, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleStock = [
  {
    id: '1',
    productName: 'Product A',
    sku: 'SKU-001',
    category: 'Electronics',
    quantity: 245,
    minStock: 50,
    warehouse: 'Main Warehouse',
    status: 'in-stock'
  },
  {
    id: '2',
    productName: 'Product B',
    sku: 'SKU-002',
    category: 'Hardware',
    quantity: 32,
    minStock: 50,
    warehouse: 'Main Warehouse',
    status: 'low-stock'
  },
  {
    id: '3',
    productName: 'Product C',
    sku: 'SKU-003',
    category: 'Accessories',
    quantity: 0,
    minStock: 30,
    warehouse: 'Secondary Warehouse',
    status: 'out-of-stock'
  }
];

const statusConfig = {
  'in-stock': { label: 'In Stock', color: 'bg-green-50 text-green-700' },
  'low-stock': { label: 'Low Stock', color: 'bg-yellow-50 text-yellow-700' },
  'out-of-stock': { label: 'Out of Stock', color: 'bg-red-50 text-red-700' }
};

export default function StockOverviewPage() {
  const metrics = [
    { label: 'Total Products', value: '456', icon: Package },
    { label: 'In Stock', value: '328', icon: TrendingUp },
    { label: 'Low Stock', value: '89', icon: TrendingDown },
    { label: 'Out of Stock', value: '39', icon: AlertCircle }
  ];

  const columns = [
    { key: 'productName', label: 'Product' },
    { key: 'sku', label: 'SKU' },
    { key: 'category', label: 'Category' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'minStock', label: 'Min Stock' },
    { key: 'warehouse', label: 'Warehouse' },
    {
      key: 'status',
      label: 'Status',
      format: (val: string) => <StatusBadge status={val} config={statusConfig} />
    }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Inventory</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Stock Overview</span>
      </div>

      <PageHeader
        title="Stock Overview"
        description="Monitor inventory levels across all warehouses"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            Add Stock
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleStock}
        columns={columns}
        searchPlaceholder="Search stock items..."
      />
    </div>
  );
}
