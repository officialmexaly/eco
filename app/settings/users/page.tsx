"use client"

import { Users, Plus, ChevronRight, UserCheck, Shield, Mail } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleUsers = [
  {
    id: '1',
    name: 'Raquel Murillo',
    email: 'raquel@toner.com',
    role: 'Admin',
    lastLogin: '2024-01-25',
    status: 'active'
  },
  {
    id: '2',
    name: 'John Smith',
    email: 'john@toner.com',
    role: 'Manager',
    lastLogin: '2024-01-24',
    status: 'active'
  },
  {
    id: '3',
    name: 'Sarah Johnson',
    email: 'sarah@toner.com',
    role: 'User',
    lastLogin: '2024-01-20',
    status: 'inactive'
  }
];

const statusConfig = {
  active: { label: 'Active', color: 'bg-green-50 text-green-700' },
  inactive: { label: 'Inactive', color: 'bg-gray-50 text-gray-700' },
  suspended: { label: 'Suspended', color: 'bg-red-50 text-red-700' }
};

export default function UserManagementPage() {
  const metrics = [
    { label: 'Total Users', value: '24', icon: Users },
    { label: 'Active Users', value: '18', icon: UserCheck },
    { label: 'Admins', value: '3', icon: Shield },
    { label: 'Pending Invites', value: '2', icon: Mail }
  ];

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'lastLogin', label: 'Last Login' },
    {
      key: 'status',
      label: 'Status',
      format: (val: string) => <StatusBadge status={val} config={statusConfig} />
    }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Settings</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">User Management</span>
      </div>

      <PageHeader
        title="User Management"
        description="Manage users, roles, and permissions"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            Invite User
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleUsers}
        columns={columns}
        searchPlaceholder="Search users..."
      />
    </div>
  );
}
