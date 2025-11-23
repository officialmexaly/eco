"use client"

import { motion } from 'framer-motion';
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Package,
  ArrowUpRight, ArrowDownRight, Eye, MoreVertical, Calendar
} from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Dashboard() {
  const stats = [
    {
      label: 'Total Revenue',
      value: '$45,231.89',
      change: '+20.1%',
      trend: 'up',
      icon: DollarSign,
      color: 'blue'
    },
    {
      label: 'Total Sales',
      value: '2,456',
      change: '+12.5%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'green'
    },
    {
      label: 'Total Customers',
      value: '1,234',
      change: '+8.2%',
      trend: 'up',
      icon: Users,
      color: 'purple'
    },
    {
      label: 'Total Products',
      value: '456',
      change: '-2.4%',
      trend: 'down',
      icon: Package,
      color: 'orange'
    }
  ];

  const recentOrders = [
    { id: 'SO-001', customer: 'Acme Corp', amount: 5500, status: 'Completed', date: '2024-01-25' },
    { id: 'SO-002', customer: 'Tech Solutions', amount: 3850, status: 'Processing', date: '2024-01-25' },
    { id: 'SO-003', customer: 'Global Industries', amount: 4125, status: 'Pending', date: '2024-01-24' },
    { id: 'SO-004', customer: 'Innovation Ltd', amount: 2890, status: 'Completed', date: '2024-01-24' },
    { id: 'SO-005', customer: 'Digital Agency', amount: 6750, status: 'Processing', date: '2024-01-23' }
  ];

  const topProducts = [
    { name: 'Product A', sales: 245, revenue: 12250, trend: 'up' },
    { name: 'Product B', sales: 189, revenue: 9450, trend: 'up' },
    { name: 'Product C', sales: 156, revenue: 7800, trend: 'down' },
    { name: 'Product D', sales: 142, revenue: 7100, trend: 'up' },
    { name: 'Product E', sales: 128, revenue: 6400, trend: 'down' }
  ];

  const statusColors = {
    Completed: 'bg-green-50 text-green-700',
    Processing: 'bg-blue-50 text-blue-700',
    Pending: 'bg-yellow-50 text-yellow-700',
    Cancelled: 'bg-red-50 text-red-700'
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your business today.</p>
      </div>

      {/* Stats Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            variants={item}
            whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`w-12 h-12 rounded-lg bg-${stat.color}-50 flex items-center justify-center`}
              >
                <stat.icon className={`text-${stat.color}-600`} size={24} />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 + 0.2 }}
                className={`flex items-center gap-1 text-sm font-semibold ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {stat.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                {stat.change}
              </motion.div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
              <motion.p
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.1 + 0.3 }}
                className="text-2xl font-bold text-gray-900"
              >
                {stat.value}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Revenue Overview</h3>
              <p className="text-sm text-gray-500">Monthly revenue trend</p>
            </div>
            <button className="px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Calendar size={16} />
              Last 6 months
            </button>
          </div>
          <div className="h-80 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg">
            <div className="text-center">
              <TrendingUp className="mx-auto text-gray-400 mb-2" size={48} />
              <p className="text-gray-500">Revenue chart placeholder</p>
              <p className="text-sm text-gray-400 mt-1">Chart will be rendered here</p>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Top Products</h3>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-500">{product.sales} sales</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">${product.revenue.toLocaleString()}</p>
                  <div className={`text-xs flex items-center gap-1 ${
                    product.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {product.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders & Sales by Category */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
              <p className="text-sm text-gray-500">Latest customer orders</p>
            </div>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              View all
              <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentOrders.map((order, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <span className="font-medium text-gray-900">{order.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-700">{order.customer}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-600 text-sm">{order.date}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-900">${order.amount.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${
                        statusColors[order.status as keyof typeof statusColors]
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-gray-400 hover:text-gray-600">
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sales by Category */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Sales by Category</h3>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg mb-4">
            <div className="text-center">
              <Package className="mx-auto text-gray-400 mb-2" size={48} />
              <p className="text-gray-500">Pie chart placeholder</p>
              <p className="text-sm text-gray-400 mt-1">Category distribution</p>
            </div>
          </div>
          <div className="space-y-3">
            {['Electronics', 'Fashion', 'Home & Garden', 'Sports'].map((category, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full`} style={{
                    backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'][idx]
                  }} />
                  <span className="text-sm text-gray-700">{category}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{[35, 28, 22, 15][idx]}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
