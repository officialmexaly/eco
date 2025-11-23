"use client"

import { AlertCircle, Plus, ChevronRight, TrendingDown, XCircle, Clock } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleAlerts = [
  {
    id: '1',
    date: '2024-01-20',
    productName: 'Product A',
    sku: 'SKU-001',
    currentStock: 15,
    minStock: 50,
    warehouse: 'Main Warehouse',
    priority: 'high'
  },
  {
    id: '2',
    date: '2024-01-22',
    productName: 'Product B',
    sku: 'SKU-002',
    currentStock: 0,
    minStock: 30,
    warehouse: 'Secondary Warehouse',
    priority: 'critical'
  },
  {
    id: '3',
    date: '2024-01-25',
    productName: 'Product C',
    sku: 'SKU-003',
    currentStock: 42,
    minStock: 50,
    warehouse: 'Main Warehouse',
    priority: 'medium'
  }
];

const priorityConfig = {
  critical: { label: 'Critical', color: 'bg-red-50 text-red-700' },
  high: { label: 'High', color: 'bg-orange-50 text-orange-700' },
  medium: { label: 'Medium', color: 'bg-yellow-50 text-yellow-700' },
  low: { label: 'Low', color: 'bg-blue-50 text-blue-700' }
};

export default function LowStockAlertsPage() {
  const metrics = [
    { label: 'Total Alerts', value: '89', icon: AlertCircle },
    { label: 'Critical', value: '12', icon: XCircle },
    { label: 'High Priority', value: '28', icon: TrendingDown },
    { label: 'Medium Priority', value: '49', icon: Clock }
  ];

  const columns = [
    { key: 'date', label: 'Date' },
    { key: 'productName', label: 'Product' },
    { key: 'sku', label: 'SKU' },
    { key: 'currentStock', label: 'Current Stock' },
    { key: 'minStock', label: 'Min Stock' },
    { key: 'warehouse', label: 'Warehouse' },
    {
      key: 'priority',
      label: 'Priority',
      format: (val: string) => <StatusBadge status={val} config={priorityConfig} />
    }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Inventory</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Low Stock Alerts</span>
      </div>

      <PageHeader
        title="Low Stock Alerts"
        description="Monitor and manage low stock notifications"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            Create Order
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleAlerts}
        columns={columns}
        searchPlaceholder="Search alerts..."
      />
    </div>
  );
}
