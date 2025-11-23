"use client"

import { Truck, Plus, ChevronRight, Package, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleDeliveries = [
  {
    id: '1',
    deliveryNumber: 'DEL-2024-001',
    date: '2024-01-20',
    customerName: 'Acme Corporation',
    destination: 'New York, NY',
    items: 25,
    status: 'delivered'
  },
  {
    id: '2',
    deliveryNumber: 'DEL-2024-002',
    date: '2024-01-22',
    customerName: 'Tech Solutions Inc',
    destination: 'San Francisco, CA',
    items: 15,
    status: 'in-transit'
  },
  {
    id: '3',
    deliveryNumber: 'DEL-2024-003',
    date: '2024-01-25',
    customerName: 'Global Industries',
    destination: 'Chicago, IL',
    items: 30,
    status: 'pending'
  }
];

const statusConfig = {
  delivered: { label: 'Delivered', color: 'bg-green-50 text-green-700' },
  'in-transit': { label: 'In Transit', color: 'bg-blue-50 text-blue-700' },
  pending: { label: 'Pending', color: 'bg-yellow-50 text-yellow-700' },
  cancelled: { label: 'Cancelled', color: 'bg-red-50 text-red-700' }
};

export default function DeliveriesPage() {
  const metrics = [
    { label: 'Total Deliveries', value: '156', icon: Truck },
    { label: 'Delivered', value: '120', icon: CheckCircle2 },
    { label: 'In Transit', value: '28', icon: Package },
    { label: 'Pending', value: '8', icon: Clock }
  ];

  const columns = [
    { key: 'deliveryNumber', label: 'Delivery #' },
    { key: 'customerName', label: 'Customer' },
    { key: 'destination', label: 'Destination' },
    { key: 'date', label: 'Date' },
    { key: 'items', label: 'Items' },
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
        <span className="text-gray-900 font-medium">Deliveries</span>
      </div>

      <PageHeader
        title="Deliveries"
        description="Track and manage product deliveries"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Delivery
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleDeliveries}
        columns={columns}
        searchPlaceholder="Search deliveries..."
      />
    </div>
  );
}
