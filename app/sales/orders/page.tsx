"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Package, FileText, Receipt, Boxes, Truck, DollarSign, Plus, Search, Filter, ChevronDown, CheckCircle2, Clock, AlertCircle, XCircle, Download, Eye, Edit, MoreVertical, Calendar, Menu, Bell, Sun, Grid3x3, Users, ChevronRight, ArrowRight } from 'lucide-react';

// Sales Order Types
interface SalesOrderItem {
  name: string;
  description?: string;
  quantity: number;
  unitPrice: number;
  tax?: number;
}

interface SalesOrder {
  id: string;
  orderNumber: string;
  date: string;
  customerName: string;
  customerEmail?: string;
  status: 'draft' | 'pending' | 'confirmed' | 'processing' | 'completed' | 'cancelled';
  items: SalesOrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  deliveryDate: string;
  notes?: string;
}

// Sample data
const sampleOrders: SalesOrder[] = [
  {
    id: '1',
    orderNumber: 'SO-2024-001',
    date: '2024-01-20',
    customerName: 'Acme Corporation',
    customerEmail: 'contact@acme.com',
    status: 'confirmed',
    items: [
      { name: 'Product A', quantity: 10, unitPrice: 200, tax: 10 },
      { name: 'Product B', quantity: 15, unitPrice: 200, tax: 10 }
    ],
    subtotal: 5000,
    tax: 500,
    total: 5500,
    deliveryDate: '2024-02-01',
    notes: 'Rush order'
  },
  {
    id: '2',
    orderNumber: 'SO-2024-002',
    date: '2024-01-22',
    customerName: 'Tech Solutions Inc',
    status: 'processing',
    items: [{ name: 'Service Package', quantity: 1, unitPrice: 3500 }],
    subtotal: 3500,
    tax: 350,
    total: 3850,
    deliveryDate: '2024-02-05'
  },
  {
    id: '3',
    orderNumber: 'SO-2024-003',
    date: '2024-01-25',
    customerName: 'Global Industries',
    status: 'pending',
    items: [{ name: 'Product C', quantity: 25, unitPrice: 150 }],
    subtotal: 3750,
    tax: 375,
    total: 4125,
    deliveryDate: '2024-02-10'
  }
];

const statusConfig = {
  draft: { label: 'Draft', color: 'bg-gray-50 text-gray-700' },
  pending: { label: 'Pending', color: 'bg-yellow-50 text-yellow-700' },
  confirmed: { label: 'Confirmed', color: 'bg-blue-50 text-blue-700' },
  processing: { label: 'Processing', color: 'bg-purple-50 text-purple-700' },
  completed: { label: 'Completed', color: 'bg-green-50 text-green-700' },
  cancelled: { label: 'Cancelled', color: 'bg-red-50 text-red-700' }
};

export default function SalesOrdersPage() {
  const router = useRouter();
  const [orders] = useState<SalesOrder[]>(sampleOrders);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<SalesOrder | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredOrders = orders.filter(order => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const metrics = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    processing: orders.filter(o => o.status === 'processing').length,
    totalValue: orders.reduce((sum, o) => sum + o.total, 0)
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar - same as other pages */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white transition-all duration-300 flex flex-col shadow-2xl`}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-700/50">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">T</span>
          </div>
          {sidebarOpen && <span className="font-bold text-xl tracking-tight">TONER</span>}
        </div>

        <nav className="flex-1 px-3 py-6 overflow-y-auto">
          <p className="text-xs text-slate-500 mb-3 px-3 font-semibold tracking-wider">{sidebarOpen ? 'MENU' : ''}</p>

          <MenuItem icon={<Grid3x3 size={20} />} label="Dashboard" sidebarOpen={sidebarOpen} onClick={() => router.push('/')} />

          <MenuItem icon={<ShoppingCart size={20} />} label="Sales" active sidebarOpen={sidebarOpen} expandable>
            {sidebarOpen && (
              <div className="ml-8 mt-2 space-y-1">
                <SubMenuItem
                  icon={<FileText size={16} />}
                  label="Quotations"
                  onClick={() => router.push('/supply-chain/quotation')}
                />
                <SubMenuItem
                  icon={<ShoppingCart size={16} />}
                  label="Sales Orders"
                  active={true}
                  count={orders.length}
                />
                <SubMenuItem icon={<Receipt size={16} />} label="Sales Invoices" />
                <SubMenuItem icon={<Truck size={16} />} label="Deliveries" />
                <SubMenuItem icon={<Users size={16} />} label="Customers" />
              </div>
            )}
          </MenuItem>

          <MenuItem icon={<Package size={20} />} label="Purchase" sidebarOpen={sidebarOpen} expandable />
          <MenuItem icon={<Boxes size={20} />} label="Inventory" sidebarOpen={sidebarOpen} expandable />
          <MenuItem icon={<Package size={20} />} label="Products" sidebarOpen={sidebarOpen} expandable />
          <MenuItem icon={<DollarSign size={20} />} label="Accounting" sidebarOpen={sidebarOpen} expandable />
          <MenuItem icon={<FileText size={20} />} label="Reports" sidebarOpen={sidebarOpen} expandable />

          <div className="my-4 border-t border-slate-700/50" />

          <MenuItem icon={<Filter size={20} />} label="Settings" sidebarOpen={sidebarOpen} expandable />
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-6 flex-1">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-600 hover:text-gray-900 transition">
              <Menu size={24} />
            </button>
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search for products, orders, or anything..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
              <span className="text-sm text-gray-600">Balance:</span>
              <strong className="text-green-600 text-lg">$8,451.36</strong>
            </div>
            <button className="text-gray-500 hover:text-gray-700 transition p-2 hover:bg-gray-100 rounded-lg">
              <Sun size={22} />
            </button>
            <button className="relative text-gray-500 hover:text-gray-700 transition p-2 hover:bg-gray-100 rounded-lg">
              <Bell size={22} />
              <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-lg">2</span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
              <img src="https://i.pravatar.cc/150?img=5" alt="User" className="w-10 h-10 rounded-full ring-2 ring-blue-500 ring-offset-2" />
              <div className="text-sm">
                <p className="font-semibold text-gray-900">Raquel Murillo</p>
                <p className="text-xs text-gray-500">Founder</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto bg-gray-50 p-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <span className="hover:text-gray-700 cursor-pointer transition">Sales</span>
            <ChevronRight size={16} />
            <span className="text-gray-900 font-medium">Sales Orders</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">Sales Orders</h1>
            <p className="text-sm text-gray-600">Manage and track customer orders</p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Orders</span>
                <ShoppingCart className="text-gray-400" size={20} />
              </div>
              <p className="text-2xl font-semibold text-gray-900">{metrics.total}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Pending</span>
                <Clock className="text-gray-400" size={20} />
              </div>
              <p className="text-2xl font-semibold text-gray-900">{metrics.pending}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Confirmed</span>
                <CheckCircle2 className="text-gray-400" size={20} />
              </div>
              <p className="text-2xl font-semibold text-gray-900">{metrics.confirmed}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Processing</span>
                <Package className="text-gray-400" size={20} />
              </div>
              <p className="text-2xl font-semibold text-gray-900">{metrics.processing}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Value</span>
                <DollarSign className="text-gray-400" size={20} />
              </div>
              <p className="text-2xl font-semibold text-gray-900">${metrics.totalValue.toLocaleString()}</p>
            </div>
          </div>

          {/* Orders Table */}
          <div className="bg-white border border-gray-200 rounded-lg mb-6">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search orders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-80 text-sm"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="processing">Processing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="flex items-center gap-3">
                <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                  <Download size={16} className="inline mr-2" />
                  Export
                </button>
                <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                  <Plus size={16} className="inline mr-2" />
                  New Order
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order #</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Delivery Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedOrder(order)}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                            <ShoppingCart size={16} className="text-blue-600" />
                          </div>
                          <span className="text-sm font-medium text-gray-900">{order.orderNumber}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-gray-900">{order.customerName}</p>
                        {order.customerEmail && <p className="text-xs text-gray-500">{order.customerEmail}</p>}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.deliveryDate}</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">${order.total.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${statusConfig[order.status].color}`}>
                          {statusConfig[order.status].label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-gray-400 hover:text-gray-600" onClick={(e) => e.stopPropagation()}>
                          <MoreVertical size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuItem({ icon, label, badge, active, sidebarOpen, expandable, children, onClick }: any) {
  const [expanded, setExpanded] = useState(active);

  return (
    <div>
      <button
        onClick={() => { if (onClick) onClick(); else if (expandable) setExpanded(!expanded); }}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl mb-1 transition-all ${
          active ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
        }`}
      >
        <div className="flex items-center gap-3">
          {icon}
          {sidebarOpen && <span className="text-sm font-medium">{label}</span>}
        </div>
        {sidebarOpen && expandable && <ChevronDown size={16} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />}
      </button>
      {expanded && children}
    </div>
  );
}

function SubMenuItem({ icon, label, count, active, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-4 py-2 rounded-lg text-sm transition ${
        active ? 'text-white bg-slate-800 font-medium' : 'text-slate-400 hover:text-white hover:bg-slate-800'
      }`}
    >
      <div className="flex items-center gap-2">
        {icon}
        <span>{label}</span>
      </div>
      {count !== undefined && (
        <span className={`text-xs px-2 py-0.5 rounded ${active ? 'bg-slate-700' : 'bg-slate-700/50'}`}>{count}</span>
      )}
    </button>
  );
}
