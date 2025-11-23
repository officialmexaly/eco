"use client"

import { Users, Plus, ChevronRight, UserCheck, DollarSign, ShoppingCart } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleCustomers = [
  {
    id: '1',
    name: 'Acme Corporation',
    email: 'contact@acme.com',
    phone: '+1 (555) 123-4567',
    totalOrders: 45,
    totalSpent: 125000,
    status: 'active'
  },
  {
    id: '2',
    name: 'Tech Solutions Inc',
    email: 'info@techsolutions.com',
    phone: '+1 (555) 234-5678',
    totalOrders: 32,
    totalSpent: 89000,
    status: 'active'
  },
  {
    id: '3',
    name: 'Global Industries',
    email: 'hello@globalind.com',
    phone: '+1 (555) 345-6789',
    totalOrders: 18,
    totalSpent: 56000,
    status: 'inactive'
  }
];

const statusConfig = {
  active: { label: 'Active', color: 'bg-green-50 text-green-700' },
  inactive: { label: 'Inactive', color: 'bg-gray-50 text-gray-700' }
};

export default function CustomersPage() {
  const metrics = [
    { label: 'Total Customers', value: '248', icon: Users },
    { label: 'Active Customers', value: '186', icon: UserCheck },
    { label: 'Total Orders', value: '1,234', icon: ShoppingCart },
    { label: 'Total Revenue', value: '$456,789', icon: DollarSign }
  ];

  const columns = [
    { key: 'name', label: 'Customer Name' },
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
        <span>Sales</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Customers</span>
      </div>

      <PageHeader
        title="Customers"
        description="Manage customer information and relationships"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Customer
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleCustomers}
        columns={columns}
        searchPlaceholder="Search customers..."
      />
    </div>
  );
}
