"use client"

import { Package, Plus, ChevronRight, Boxes, TrendingUp, MapPin } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleWarehouses = [
  {
    id: '1',
    name: 'Main Warehouse',
    location: 'New York, NY',
    manager: 'John Smith',
    capacity: 10000,
    currentStock: 7500,
    status: 'active'
  },
  {
    id: '2',
    name: 'Secondary Warehouse',
    location: 'Los Angeles, CA',
    manager: 'Sarah Johnson',
    capacity: 8000,
    currentStock: 5200,
    status: 'active'
  },
  {
    id: '3',
    name: 'Distribution Center',
    location: 'Chicago, IL',
    manager: 'Mike Davis',
    capacity: 5000,
    currentStock: 3100,
    status: 'active'
  }
];

const statusConfig = {
  active: { label: 'Active', color: 'bg-green-50 text-green-700' },
  inactive: { label: 'Inactive', color: 'bg-gray-50 text-gray-700' },
  maintenance: { label: 'Maintenance', color: 'bg-yellow-50 text-yellow-700' }
};

export default function WarehousesPage() {
  const metrics = [
    { label: 'Total Warehouses', value: '12', icon: Package },
    { label: 'Total Capacity', value: '125,000', icon: Boxes },
    { label: 'Current Stock', value: '89,450', icon: TrendingUp },
    { label: 'Locations', value: '8', icon: MapPin }
  ];

  const columns = [
    { key: 'name', label: 'Warehouse Name' },
    { key: 'location', label: 'Location' },
    { key: 'manager', label: 'Manager' },
    { key: 'capacity', label: 'Capacity', format: (val: number) => val.toLocaleString() },
    { key: 'currentStock', label: 'Current Stock', format: (val: number) => val.toLocaleString() },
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
        <span className="text-gray-900 font-medium">Warehouses</span>
      </div>

      <PageHeader
        title="Warehouses"
        description="Manage warehouse locations and capacity"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Warehouse
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleWarehouses}
        columns={columns}
        searchPlaceholder="Search warehouses..."
      />
    </div>
  );
}
