"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Package, FileText, ShoppingCart, Receipt, Boxes, Truck, DollarSign, CheckCircle2, ChevronRight, Filter, Clock, AlertCircle, XCircle } from 'lucide-react';
import Layout from '@/components/Layout';

// Document Types
type DocumentStatus = 'draft' | 'pending' | 'approved' | 'completed' | 'cancelled';

interface BaseDocument {
  id: string;
  documentNumber: string;
  date: string;
  status: DocumentStatus;
  amount?: number;
  customerName?: string;
  supplierName?: string;
  notes?: string;
}

interface Quotation extends BaseDocument {
  type: 'quotation';
  items: Array<{ name: string; quantity: number; unitPrice: number }>;
  validUntil: string;
}

interface SalesOrder extends BaseDocument {
  type: 'salesOrder';
  quotationId?: string;
  items: Array<{ name: string; quantity: number; unitPrice: number }>;
  deliveryDate: string;
}

interface PurchaseOrder extends BaseDocument {
  type: 'purchaseOrder';
  salesOrderId: string;
  items: Array<{ name: string; quantity: number; unitPrice: number }>;
  expectedDelivery: string;
}

interface PurchaseInvoice extends BaseDocument {
  type: 'purchaseInvoice';
  purchaseOrderId: string;
  dueDate: string;
  paid: boolean;
}

interface InventoryUpdate extends BaseDocument {
  type: 'inventory';
  purchaseInvoiceId: string;
  items: Array<{ name: string; quantity: number; location: string }>;
}

interface SalesDelivery extends BaseDocument {
  type: 'salesDelivery';
  salesOrderId: string;
  deliveryAddress: string;
  trackingNumber?: string;
}

interface SalesInvoice extends BaseDocument {
  type: 'salesInvoice';
  salesDeliveryId: string;
  dueDate: string;
  paid: boolean;
}

type Document = Quotation | SalesOrder | PurchaseOrder | PurchaseInvoice | InventoryUpdate | SalesDelivery | SalesInvoice;

// Sample Data
const sampleDocuments: Document[] = [
  {
    id: '1',
    type: 'quotation',
    documentNumber: 'QT-2024-001',
    date: '2024-01-15',
    status: 'approved',
    customerName: 'Acme Corporation',
    amount: 5000,
    items: [
      { name: 'Product A', quantity: 10, unitPrice: 200 },
      { name: 'Product B', quantity: 15, unitPrice: 200 }
    ],
    validUntil: '2024-02-15',
    notes: 'Bulk order discount applied'
  },
  {
    id: '2',
    type: 'salesOrder',
    documentNumber: 'SO-2024-001',
    date: '2024-01-20',
    status: 'approved',
    customerName: 'Acme Corporation',
    quotationId: '1',
    amount: 5000,
    items: [
      { name: 'Product A', quantity: 10, unitPrice: 200 },
      { name: 'Product B', quantity: 15, unitPrice: 200 }
    ],
    deliveryDate: '2024-02-01'
  },
  {
    id: '3',
    type: 'purchaseOrder',
    documentNumber: 'PO-2024-001',
    date: '2024-01-21',
    status: 'pending',
    supplierName: 'Global Supplies Inc.',
    salesOrderId: '2',
    amount: 3000,
    items: [
      { name: 'Raw Material A', quantity: 50, unitPrice: 60 }
    ],
    expectedDelivery: '2024-01-28'
  },
  {
    id: '4',
    type: 'purchaseInvoice',
    documentNumber: 'PI-2024-001',
    date: '2024-01-28',
    status: 'approved',
    supplierName: 'Global Supplies Inc.',
    purchaseOrderId: '3',
    amount: 3000,
    dueDate: '2024-02-28',
    paid: false
  },
  {
    id: '5',
    type: 'inventory',
    documentNumber: 'INV-2024-001',
    date: '2024-01-28',
    status: 'completed',
    purchaseInvoiceId: '4',
    items: [
      { name: 'Raw Material A', quantity: 50, location: 'Warehouse A-12' }
    ]
  },
  {
    id: '6',
    type: 'salesDelivery',
    documentNumber: 'SD-2024-001',
    date: '2024-02-01',
    status: 'completed',
    customerName: 'Acme Corporation',
    salesOrderId: '2',
    deliveryAddress: '123 Business Ave, City, State',
    trackingNumber: 'TRK-98765432'
  },
  {
    id: '7',
    type: 'salesInvoice',
    documentNumber: 'SI-2024-001',
    date: '2024-02-01',
    status: 'approved',
    customerName: 'Acme Corporation',
    salesDeliveryId: '6',
    amount: 5000,
    dueDate: '2024-03-01',
    paid: false
  }
];

const documentTypeConfig = {
  quotation: { icon: FileText, label: 'Quotation', color: 'purple' },
  salesOrder: { icon: ShoppingCart, label: 'Sales Order', color: 'blue' },
  purchaseOrder: { icon: Package, label: 'Purchase Order', color: 'orange' },
  purchaseInvoice: { icon: Receipt, label: 'Purchase Invoice', color: 'red' },
  inventory: { icon: Boxes, label: 'Inventory Update', color: 'green' },
  salesDelivery: { icon: Truck, label: 'Sales Delivery', color: 'indigo' },
  salesInvoice: { icon: DollarSign, label: 'Sales Invoice', color: 'emerald' }
};

const statusConfig = {
  draft: { icon: AlertCircle, label: 'Draft', color: 'gray' },
  pending: { icon: Clock, label: 'Pending', color: 'yellow' },
  approved: { icon: CheckCircle2, label: 'Approved', color: 'blue' },
  completed: { icon: CheckCircle2, label: 'Completed', color: 'green' },
  cancelled: { icon: XCircle, label: 'Cancelled', color: 'red' }
};

export default function SupplyChainPage() {
  const router = useRouter();
  const [documents] = useState<Document[]>(sampleDocuments);

  // Calculate metrics
  const metrics = {
    totalQuotations: documents.filter(d => d.type === 'quotation').length,
    totalOrders: documents.filter(d => d.type === 'salesOrder').length,
    pendingApproval: documents.filter(d => d.status === 'pending').length,
    totalRevenue: documents.filter(d => d.type === 'salesInvoice').reduce((sum, d) => sum + (d.amount || 0), 0)
  };

  return (
    <Layout>
      <div className="p-8" style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Supply Chain</h1>
        <p className="text-gray-600">Manage your complete order-to-cash workflow with ease</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Setup Guide */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <CheckCircle2 className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Let's Set Up the Supply Chain Module</h2>
                <p className="text-sm text-gray-500">Complete these steps to get started</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-100 transition">
              Complete
            </button>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 shadow-sm">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                <CheckCircle2 className="text-white" size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">Review Supply Chain Settings</p>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">In SupplyChain, the Stock Transfers are configured to your business needs</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-white rounded-xl border-2 border-dashed border-gray-200 hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-all duration-200 group">
              <div className="w-8 h-8 border-2 border-gray-300 rounded-full flex items-center justify-center flex-shrink-0 group-hover:border-blue-500 transition" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-700">Create your first Quotation</p>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">Get started by creating a customer quotation</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-white rounded-xl border-2 border-dashed border-gray-200 hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-all duration-200 group">
              <div className="w-8 h-8 border-2 border-gray-300 rounded-full flex items-center justify-center flex-shrink-0 group-hover:border-blue-500 transition" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-700">Set up delivery workflow</p>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">Configure your sales delivery process</p>
              </div>
            </div>
          </div>
          <button className="mt-6 text-sm text-purple-600 hover:text-purple-700 font-semibold flex items-center gap-2 group">
            Explore all Supply Chain Settings
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
              <Package className="text-white" size={20} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Document Overview</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Quotations</span>
                <span className="text-2xl font-bold text-purple-700">{metrics.totalQuotations}</span>
              </div>
              <div className="w-full bg-purple-200 h-2 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-full" style={{ width: '60%' }} />
              </div>
            </div>
            <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Sales Orders</span>
                <span className="text-2xl font-bold text-blue-700">{metrics.totalOrders}</span>
              </div>
              <div className="w-full bg-blue-200 h-2 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full" style={{ width: '40%' }} />
              </div>
            </div>
            <div className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Pending Approval</span>
                <span className="text-2xl font-bold text-orange-700">{metrics.pendingApproval}</span>
              </div>
              <div className="w-full bg-orange-200 h-2 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-orange-500 to-orange-600 rounded-full" style={{ width: '30%' }} />
              </div>
            </div>
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-100 rounded-xl border-2 border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">Total Revenue</span>
                  <p className="text-2xl font-bold text-green-700 mt-1">${metrics.totalRevenue.toLocaleString()}</p>
                </div>
                <DollarSign className="text-green-600" size={32} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />
          <h3 className="text-xl font-bold text-gray-900">Quick Access</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <button
            onClick={() => router.push('/supply-chain/quotation')}
            className="bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 text-center group border border-gray-100 hover:border-purple-300 hover:-translate-y-1"
          >
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-purple-300 transition-all duration-300 group-hover:scale-110">
              <FileText className="text-white" size={28} />
            </div>
            <p className="text-sm font-semibold text-gray-900 group-hover:text-purple-700 transition">Quotation</p>
            <p className="text-xs text-gray-500 mt-1">{metrics.totalQuotations} docs</p>
          </button>
          <button className="bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 text-center group border border-gray-100 hover:border-blue-300 hover:-translate-y-1">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-blue-300 transition-all duration-300 group-hover:scale-110">
              <ShoppingCart className="text-white" size={28} />
            </div>
            <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 transition">Sales Order</p>
            <p className="text-xs text-gray-500 mt-1">{metrics.totalOrders} docs</p>
          </button>
          <button className="bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 text-center group border border-gray-100 hover:border-indigo-300 hover:-translate-y-1">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-indigo-300 transition-all duration-300 group-hover:scale-110">
              <Package className="text-white" size={28} />
            </div>
            <p className="text-sm font-semibold text-gray-900 group-hover:text-indigo-700 transition">Purchase Order</p>
            <p className="text-xs text-gray-500 mt-1">New</p>
          </button>
          <button className="bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 text-center group border border-gray-100 hover:border-cyan-300 hover:-translate-y-1">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-cyan-300 transition-all duration-300 group-hover:scale-110">
              <Truck className="text-white" size={28} />
            </div>
            <p className="text-sm font-semibold text-gray-900 group-hover:text-cyan-700 transition">Delivery</p>
            <p className="text-xs text-gray-500 mt-1">Track</p>
          </button>
          <button className="bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 text-center group border border-gray-100 hover:border-emerald-300 hover:-translate-y-1">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-emerald-300 transition-all duration-300 group-hover:scale-110">
              <Receipt className="text-white" size={28} />
            </div>
            <p className="text-sm font-semibold text-gray-900 group-hover:text-emerald-700 transition">Invoice</p>
            <p className="text-xs text-gray-500 mt-1">Billing</p>
          </button>
          <button className="bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 text-center group border border-gray-100 hover:border-orange-300 hover:-translate-y-1">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-orange-300 transition-all duration-300 group-hover:scale-110">
              <Boxes className="text-white" size={28} />
            </div>
            <p className="text-sm font-semibold text-gray-900 group-hover:text-orange-700 transition">Inventory</p>
            <p className="text-xs text-gray-500 mt-1">Stock</p>
          </button>
        </div>
      </div>

      {/* Masters & Reports */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
          <h3 className="text-xl font-bold text-gray-900">Masters & Reports</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Documents and Forms */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
                <FileText className="text-white" size={20} />
              </div>
              <h4 className="text-base font-bold text-gray-900">Documents</h4>
            </div>
            <div className="space-y-2">
              <button onClick={() => router.push('/supply-chain/quotation')} className="w-full text-left text-sm text-gray-700 hover:text-purple-600 hover:bg-purple-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Quotation</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-purple-600 hover:bg-purple-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Sales Order</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-purple-600 hover:bg-purple-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Purchase Order</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-purple-600 hover:bg-purple-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Purchase Invoice</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-purple-600 hover:bg-purple-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Sales Delivery</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-purple-600 hover:bg-purple-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Sales Invoice</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>

          {/* Transactions */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                <ArrowRight className="text-white" size={20} />
              </div>
              <h4 className="text-base font-bold text-gray-900">Transactions</h4>
            </div>
            <div className="space-y-2">
              <button className="w-full text-left text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Recent Orders</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Pending Approvals</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Stock Movements</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Payment Entries</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Delivery Notes</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Return Orders</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>

          {/* Reports */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                <Package className="text-white" size={20} />
              </div>
              <h4 className="text-base font-bold text-gray-900">Reports</h4>
            </div>
            <div className="space-y-2">
              <button className="w-full text-left text-sm text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Sales Analytics</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Purchase Report</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Inventory Ledger</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Order Status</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Delivery Performance</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Revenue Report</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>

          {/* Settings and Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-md">
                <Filter className="text-white" size={20} />
              </div>
              <h4 className="text-base font-bold text-gray-900">Settings</h4>
            </div>
            <div className="space-y-2">
              <button className="w-full text-left text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Supply Chain Settings</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Warehouse</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Item Master</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Customer Database</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Supplier Database</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full text-left text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-50 py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-between group">
                <span>Price Lists</span>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </Layout>
  );
}
