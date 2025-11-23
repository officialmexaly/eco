"use client"

import { Boxes, ChevronRight, Package, TrendingUp, AlertCircle, DollarSign } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';

export default function InventoryReportsPage() {
  const metrics = [
    { label: 'Total Stock Value', value: '$345,670', icon: DollarSign },
    { label: 'Stock Items', value: '456', icon: Package },
    { label: 'Stock Turnover', value: '3.2x', icon: TrendingUp },
    { label: 'Low Stock Alerts', value: '89', icon: AlertCircle }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Reports</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Inventory Reports</span>
      </div>

      <PageHeader
        title="Inventory Reports"
        description="Monitor stock levels, movements, and optimization opportunities"
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Levels Over Time</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Stock level trends
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Warehouse Distribution</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Stock by warehouse
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Movement Analysis</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Movement patterns
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">ABC Analysis</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Product classification
          </div>
        </div>
      </div>
    </div>
  );
}
