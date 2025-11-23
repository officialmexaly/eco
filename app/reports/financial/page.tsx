"use client"

import { DollarSign, ChevronRight, TrendingUp, TrendingDown, PieChart, BarChart } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import MetricsCard from '@/components/MetricsCard';

export default function FinancialReportsPage() {
  const metrics = [
    { label: 'Total Revenue', value: '$234,560', icon: DollarSign },
    { label: 'Net Profit', value: '$78,220', icon: TrendingUp },
    { label: 'Total Expenses', value: '$156,340', icon: TrendingDown },
    { label: 'Profit Margin', value: '33.3%', icon: PieChart }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Reports</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Financial Reports</span>
      </div>

      <PageHeader
        title="Financial Reports"
        description="Comprehensive financial performance and profitability analysis"
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <MetricsCard key={idx} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue vs Expenses</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Revenue and expense trends
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Profit Trends</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Profit over time
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cash Flow</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Cash flow analysis
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Expense Breakdown</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart placeholder - Expense categories
          </div>
        </div>
      </div>
    </div>
  );
}
