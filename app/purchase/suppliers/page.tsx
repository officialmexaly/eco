"use client"

import { Users, Plus, ChevronRight, UserCheck, DollarSign, Package } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleSuppliers = [
  {
    id: '1',
    name: 'ABC Suppliers Ltd',
    email: 'sales@abcsuppliers.com',
    phone: '+1 (555) 987-6543',
    totalOrders: 45,
    totalSpent: 285000,
    status: 'active'
  },
  {
    id: '2',
    name: 'XYZ Trading Co',
    email: 'info@xyztrading.com',
    phone: '+1 (555) 876-5432',
    totalOrders: 32,
    totalSpent: 198000,
    status: 'active'
  },
  {
    id: '3',
    name: 'Global Wholesalers',
    email: 'contact@globalwholesale.com',
    phone: '+1 (555) 765-4321',
    totalOrders: 18,
    totalSpent: 156000,
    status: 'inactive'
  }
];

const statusConfig = {
  active: { label: 'Active', color: 'bg-green-50 text-green-700' },
  inactive: { label: 'Inactive', color: 'bg-gray-50 text-gray-700' }
};

export default function SuppliersPage() {
  const metrics = [
    { label: 'Total Suppliers', value: '86', icon: Users },
    { label: 'Active Suppliers', value: '62', icon: UserCheck },
    { label: 'Total Orders', value: '456', icon: Package },
    { label: 'Total Spent', value: '$789,456', icon: DollarSign }
  ];

  const columns = [
    { key: 'name', label: 'Supplier Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'totalOrders', label: 'Orders' },
    { key: 'totalSpent', label: 'Total Spent', format: (val: number) => `$${val.toLocaleString()}` },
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
        <span className="text-gray-900 font-medium">Suppliers</span>
      </div>

      <PageHeader
        title="Suppliers"
        description="Manage supplier information and relationships"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Supplier
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleSuppliers}
        columns={columns}
        searchPlaceholder="Search suppliers..."
      />
    </div>
  );
}
