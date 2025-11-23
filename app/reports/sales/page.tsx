"use client"

import { ShoppingCart, ChevronRight, DollarSign, TrendingUp, Users, Package } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';

export default function SalesAnalyticsPage() {
  const metrics = [
    { label: 'Total Sales', value: '$234,560', icon: DollarSign },
    { label: 'Growth', value: '+18.5%', icon: TrendingUp },
    { label: 'Orders', value: '1,234', icon: ShoppingCart },
    { label: 'Customers', value: '248', icon: Users }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Reports</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Sales Analytics</span>
      </div>

      <PageHeader
        title="Sales Analytics"
        description="Comprehensive sales performance reports and insights"
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales by Period</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Sales trend over time
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Products</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Best selling products
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales by Category</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Category breakdown
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Insights</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Customer analytics
          </div>
        </div>
      </div>
    </div>
  );
}
