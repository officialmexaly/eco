"use client"

import { FileText, Plus, ChevronRight, DollarSign, Tag, Package } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const samplePriceLists = [
  {
    id: '1',
    name: 'Retail Price List',
    description: 'Standard retail pricing',
    productCount: 456,
    currency: 'USD',
    discount: '0%',
    status: 'active'
  },
  {
    id: '2',
    name: 'Wholesale Price List',
    description: 'Pricing for wholesale customers',
    productCount: 456,
    currency: 'USD',
    discount: '15%',
    status: 'active'
  },
  {
    id: '3',
    name: 'VIP Customer Price List',
    description: 'Special pricing for VIP customers',
    productCount: 328,
    currency: 'USD',
    discount: '25%',
    status: 'active'
  }
];

const statusConfig = {
  active: { label: 'Active', color: 'bg-green-50 text-green-700' },
  inactive: { label: 'Inactive', color: 'bg-gray-50 text-gray-700' }
};

export default function PriceListsPage() {
  const metrics = [
    { label: 'Price Lists', value: '8', icon: FileText },
    { label: 'Total Products', value: '456', icon: Package },
    { label: 'Avg Discount', value: '12%', icon: Tag },
    { label: 'Currencies', value: '3', icon: DollarSign }
  ];

  const columns = [
    { key: 'name', label: 'Price List Name' },
    { key: 'description', label: 'Description' },
    { key: 'productCount', label: 'Products' },
    { key: 'currency', label: 'Currency' },
    { key: 'discount', label: 'Discount' },
    {
      key: 'status',
      label: 'Status',
      format: (val: string) => <StatusBadge status={val} config={statusConfig} />
    }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Products</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Price Lists</span>
      </div>

      <PageHeader
        title="Price Lists"
        description="Manage pricing strategies for different customer segments"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Price List
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={samplePriceLists}
        columns={columns}
        searchPlaceholder="Search price lists..."
      />
    </div>
  );
}
