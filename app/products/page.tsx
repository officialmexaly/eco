"use client"

import { Package, Plus, ChevronRight, Boxes, DollarSign, Tag } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';

const sampleProducts = [
  {
    id: '1',
    name: 'Product A',
    sku: 'SKU-001',
    category: 'Electronics',
    price: 299.99,
    stock: 245,
    status: 'active'
  },
  {
    id: '2',
    name: 'Product B',
    sku: 'SKU-002',
    category: 'Hardware',
    price: 149.99,
    stock: 32,
    status: 'active'
  },
  {
    id: '3',
    name: 'Product C',
    sku: 'SKU-003',
    category: 'Accessories',
    price: 49.99,
    stock: 0,
    status: 'inactive'
  }
];

const statusConfig = {
  active: { label: 'Active', color: 'bg-green-50 text-green-700' },
  inactive: { label: 'Inactive', color: 'bg-gray-50 text-gray-700' },
  discontinued: { label: 'Discontinued', color: 'bg-red-50 text-red-700' }
};

export default function ProductsPage() {
  const metrics = [
    { label: 'Total Products', value: '456', icon: Package },
    { label: 'Categories', value: '24', icon: Tag },
    { label: 'In Stock', value: '389', icon: Boxes },
    { label: 'Avg Price', value: '$89.99', icon: DollarSign }
  ];

  const columns = [
    { key: 'name', label: 'Product Name' },
    { key: 'sku', label: 'SKU' },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price', format: (val: number) => `$${val.toFixed(2)}` },
    { key: 'stock', label: 'Stock' },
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
        <span className="text-gray-900 font-medium">All Products</span>
      </div>

      <PageHeader
        title="All Products"
        description="Manage your product catalog"
        action={
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            <Plus size={16} className="inline mr-2" />
            New Product
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <DataTable
        data={sampleProducts}
        columns={columns}
        searchPlaceholder="Search products..."
      />
    </div>
  );
}
