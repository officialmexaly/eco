"use client"

import { Filter, Plus, ChevronRight, Tag, Package } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleAttributes = [
  {
    id: '1',
    name: 'Color',
    type: 'dropdown',
    values: 'Red, Blue, Green, Black, White',
    productCount: 245,
    status: 'active'
  },
  {
    id: '2',
    name: 'Size',
    type: 'dropdown',
    values: 'S, M, L, XL, XXL',
    productCount: 189,
    status: 'active'
  },
  {
    id: '3',
    name: 'Material',
    type: 'text',
    values: '-',
    productCount: 156,
    status: 'active'
  }
];

const statusConfig = {
  active: { label: 'Active', color: 'bg-green-50 text-green-700' },
  inactive: { label: 'Inactive', color: 'bg-gray-50 text-gray-700' }
};

export default function AttributesPage() {
  const metrics = [
    { label: 'Total Attributes', value: '18', icon: Filter },
    { label: 'Dropdown Types', value: '12', icon: Tag },
    { label: 'Text Types', value: '6', icon: Tag },
    { label: 'Products Using', value: '389', icon: Package }
  ];

  const columns = [
    { key: 'name', label: 'Attribute Name' },
    { key: 'type', label: 'Type' },
    { key: 'values', label: 'Possible Values' },
    { key: 'productCount', label: 'Products' },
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
        <span className="text-gray-900 font-medium">Attributes</span>
      </div>

      <PageHeader
        title="Product Attributes"
        description="Define product characteristics and variations"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Attribute
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleAttributes}
        columns={columns}
        searchPlaceholder="Search attributes..."
      />
    </div>
  );
}
