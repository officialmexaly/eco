"use client"

import { Grid3x3, Plus, ChevronRight, Tag, Package } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleCategories = [
  {
    id: '1',
    name: 'Electronics',
    description: 'Electronic devices and components',
    productCount: 125,
    parent: '-',
    status: 'active'
  },
  {
    id: '2',
    name: 'Hardware',
    description: 'Hardware tools and equipment',
    productCount: 89,
    parent: '-',
    status: 'active'
  },
  {
    id: '3',
    name: 'Accessories',
    description: 'Product accessories and add-ons',
    productCount: 156,
    parent: 'Electronics',
    status: 'active'
  }
];

const statusConfig = {
  active: { label: 'Active', color: 'bg-green-50 text-green-700' },
  inactive: { label: 'Inactive', color: 'bg-gray-50 text-gray-700' }
};

export default function CategoriesPage() {
  const metrics = [
    { label: 'Total Categories', value: '24', icon: Grid3x3 },
    { label: 'Parent Categories', value: '8', icon: Tag },
    { label: 'Total Products', value: '456', icon: Package },
    { label: 'Active Categories', value: '22', icon: Grid3x3 }
  ];

  const columns = [
    { key: 'name', label: 'Category Name' },
    { key: 'description', label: 'Description' },
    { key: 'parent', label: 'Parent Category' },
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
        <span className="text-gray-900 font-medium">Categories</span>
      </div>

      <PageHeader
        title="Product Categories"
        description="Organize products into categories"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Category
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleCategories}
        columns={columns}
        searchPlaceholder="Search categories..."
      />
    </div>
  );
}
