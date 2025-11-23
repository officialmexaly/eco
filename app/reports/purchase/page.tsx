"use client"

import { Package, ChevronRight, DollarSign, TrendingDown, Users, ShoppingCart } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';

export default function PurchaseReportsPage() {
  const metrics = [
    { label: 'Total Purchases', value: '$156,340', icon: DollarSign },
    { label: 'Cost Reduction', value: '-8.2%', icon: TrendingDown },
    { label: 'Purchase Orders', value: '456', icon: ShoppingCart },
    { label: 'Suppliers', value: '86', icon: Users }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Reports</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Purchase Reports</span>
      </div>

      <PageHeader
        title="Purchase Reports"
        description="Analyze purchasing patterns and supplier performance"
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Purchase Trends</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Purchase trends over time
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Suppliers</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Supplier performance
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending by Category</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Category spending
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost Analysis</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Cost breakdown
          </div>
        </div>
      </div>
    </div>
  );
}
