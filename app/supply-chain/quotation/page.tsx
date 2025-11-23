"use client"

import React, { useState } from 'react';
import { FileText, Plus, Search, CheckCircle2, Clock, AlertCircle, XCircle, Download, Edit, MoreVertical, DollarSign, ChevronRight } from 'lucide-react';
import Layout from '@/components/Layout';
import MetricsCard from '@/components/MetricsCard';
import StatusBadge from '@/components/StatusBadge';

// Quotation specific types
interface QuotationItem {
  name: string;
  description?: string;
  quantity: number;
  unitPrice: number;
  discount?: number;
  tax?: number;
}

interface Quotation {
  id: string;
  quotationNumber: string;
  date: string;
  validUntil: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  status: 'draft' | 'sent' | 'approved' | 'rejected' | 'expired';
  items: QuotationItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  notes?: string;
  terms?: string;
}

// Sample quotations data
const sampleQuotations: Quotation[] = [
  {
    id: '1',
    quotationNumber: 'QT-2024-001',
    date: '2024-01-15',
    validUntil: '2024-02-15',
    customerName: 'Acme Corporation',
    customerEmail: 'contact@acme.com',
    customerPhone: '+1 234 567 8900',
    status: 'approved',
    items: [
      { name: 'Product A', description: 'High-quality product A', quantity: 10, unitPrice: 200, discount: 0, tax: 10 },
      { name: 'Product B', description: 'Premium product B', quantity: 15, unitPrice: 200, discount: 5, tax: 10 }
    ],
    subtotal: 5000,
    tax: 500,
    discount: 250,
    total: 5250,
    notes: 'Bulk order discount applied',
    terms: 'Payment due within 30 days'
  },
  {
    id: '2',
    quotationNumber: 'QT-2024-002',
    date: '2024-01-20',
    validUntil: '2024-02-20',
    customerName: 'Tech Solutions Inc',
    customerEmail: 'info@techsolutions.com',
    status: 'sent',
    items: [
      { name: 'Service Package A', quantity: 1, unitPrice: 3500, discount: 0, tax: 10 }
    ],
    subtotal: 3500,
    tax: 350,
    discount: 0,
    total: 3850,
    terms: 'Payment due within 30 days'
  },
  {
    id: '3',
    quotationNumber: 'QT-2024-003',
    date: '2024-01-22',
    validUntil: '2024-02-22',
    customerName: 'Global Industries',
    customerEmail: 'purchase@globalind.com',
    status: 'draft',
    items: [
      { name: 'Product C', quantity: 25, unitPrice: 150, discount: 10, tax: 10 }
    ],
    subtotal: 3750,
    tax: 375,
    discount: 375,
    total: 3750
  }
];

const statusConfig = {
  draft: { icon: AlertCircle, label: 'Draft', color: 'bg-gray-50 text-gray-700' },
  sent: { icon: Clock, label: 'Sent', color: 'bg-blue-50 text-blue-700' },
  approved: { icon: CheckCircle2, label: 'Approved', color: 'bg-green-50 text-green-700' },
  rejected: { icon: XCircle, label: 'Rejected', color: 'bg-red-50 text-red-700' },
  expired: { icon: AlertCircle, label: 'Expired', color: 'bg-orange-50 text-orange-700' }
};

export default function QuotationPage() {
  const [quotations, setQuotations] = useState<Quotation[]>(sampleQuotations);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedQuotation, setSelectedQuotation] = useState<Quotation | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredQuotations = quotations.filter(quote => {
    const matchesSearch =
      quote.quotationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quote.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || quote.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate metrics
  const metrics = {
    total: quotations.length,
    draft: quotations.filter(q => q.status === 'draft').length,
    sent: quotations.filter(q => q.status === 'sent').length,
    approved: quotations.filter(q => q.status === 'approved').length,
    totalValue: quotations.reduce((sum, q) => sum + q.total, 0)
  };

  return (
    <Layout>
      <div className="bg-gray-50 p-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span className="hover:text-gray-700 cursor-pointer transition">Supply Chain</span>
          <ChevronRight size={16} />
          <span className="text-gray-900 font-medium">Quotation</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Quotations</h1>
          <p className="text-sm text-gray-600">Create and manage customer quotations</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <MetricsCard
            title="Total"
            value={metrics.total}
            subtitle="All quotations"
            icon={FileText}
          />
          <MetricsCard
            title="Draft"
            value={metrics.draft}
            subtitle="In progress"
            icon={AlertCircle}
          />
          <MetricsCard
            title="Sent"
            value={metrics.sent}
            subtitle="Awaiting response"
            icon={Clock}
            color="blue"
          />
          <MetricsCard
            title="Approved"
            value={metrics.approved}
            subtitle="Accepted"
            icon={CheckCircle2}
            color="green"
          />
          <MetricsCard
            title="Total Value"
            value={`$${metrics.totalValue.toLocaleString()}`}
            subtitle="Combined value"
            icon={DollarSign}
            color="green"
          />
        </div>

          {/* Quotations Table */}
          <div className="bg-white border border-gray-200 rounded-lg mb-6">
            {/* Controls */}
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search quotations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80 text-sm"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="draft">Draft</option>
                  <option value="sent">Sent</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  <option value="expired">Expired</option>
                </select>
              </div>

              <div className="flex items-center gap-3">
                <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 flex items-center gap-2">
                  <Download size={16} />
                  Export
                </button>
                <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 flex items-center gap-2">
                  <Plus size={16} />
                  New Quotation
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Quotation #
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Valid Until
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredQuotations.map((quote) => {
                    const statusInfo = statusConfig[quote.status];
                    const StatusIcon = statusInfo.icon;

                    return (
                      <tr key={quote.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedQuotation(quote)}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                              <FileText size={16} className="text-purple-600" />
                            </div>
                            <span className="text-sm font-medium text-gray-900">{quote.quotationNumber}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <p className="text-sm font-medium text-gray-900">{quote.customerName}</p>
                            {quote.customerEmail && (
                              <p className="text-xs text-gray-500">{quote.customerEmail}</p>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-gray-600">{quote.date}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-gray-600">{quote.validUntil}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-medium text-gray-900">${quote.total.toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium ${statusInfo.color}`}>
                            <StatusIcon size={12} />
                            {statusInfo.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <button className="text-gray-400 hover:text-gray-600 p-1" onClick={(e) => { e.stopPropagation(); }}>
                            <MoreVertical size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {filteredQuotations.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="mx-auto text-gray-300 mb-3" size={48} />
                  <h3 className="text-sm font-medium text-gray-900 mb-1">No quotations found</h3>
                  <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </div>

          {/* Detail Modal */}
          {selectedQuotation && (
            <div
              className="fixed inset-0 bg-black/50 flex items-center justify-center p-8 z-50"
              onClick={() => setSelectedQuotation(null)}
            >
              <div
                className="bg-white rounded-lg max-w-4xl w-full max-h-[85vh] overflow-hidden shadow-xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="border-b border-gray-200 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">{selectedQuotation.quotationNumber}</h2>
                      <p className="text-sm text-gray-600 mt-0.5">{selectedQuotation.customerName}</p>
                    </div>
                    <button
                      onClick={() => setSelectedQuotation(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <XCircle size={24} />
                    </button>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-6 overflow-y-auto max-h-[calc(85vh-140px)]">
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase">Date</label>
                      <p className="text-sm text-gray-900 mt-1">{selectedQuotation.date}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase">Valid Until</label>
                      <p className="text-sm text-gray-900 mt-1">{selectedQuotation.validUntil}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase">Customer Email</label>
                      <p className="text-sm text-gray-900 mt-1">{selectedQuotation.customerEmail || '-'}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase">Customer Phone</label>
                      <p className="text-sm text-gray-900 mt-1">{selectedQuotation.customerPhone || '-'}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase">Status</label>
                      <p className="text-sm text-gray-900 mt-1">{statusConfig[selectedQuotation.status].label}</p>
                    </div>
                  </div>

                  {/* Items Table */}
                  <div className="mt-6">
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Line Items</h3>
                    <table className="w-full border border-gray-200 rounded-lg">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Item</th>
                          <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Quantity</th>
                          <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Unit Price</th>
                          <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Discount</th>
                          <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Tax</th>
                          <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {selectedQuotation.items.map((item, index) => {
                          const itemTotal = (item.quantity * item.unitPrice) - (item.discount || 0) + (item.tax || 0);
                          return (
                            <tr key={index}>
                              <td className="px-4 py-2 text-sm text-gray-900">
                                <p className="font-medium">{item.name}</p>
                                {item.description && <p className="text-xs text-gray-500">{item.description}</p>}
                              </td>
                              <td className="px-4 py-2 text-sm text-gray-600 text-right">{item.quantity}</td>
                              <td className="px-4 py-2 text-sm text-gray-600 text-right">${item.unitPrice}</td>
                              <td className="px-4 py-2 text-sm text-gray-600 text-right">${item.discount || 0}</td>
                              <td className="px-4 py-2 text-sm text-gray-600 text-right">${item.tax || 0}</td>
                              <td className="px-4 py-2 text-sm font-medium text-gray-900 text-right">
                                ${itemTotal.toFixed(2)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot className="bg-gray-50 border-t-2 border-gray-200">
                        <tr>
                          <td colSpan={5} className="px-4 py-2 text-sm font-medium text-gray-900 text-right">Subtotal:</td>
                          <td className="px-4 py-2 text-sm font-medium text-gray-900 text-right">${selectedQuotation.subtotal.toFixed(2)}</td>
                        </tr>
                        <tr>
                          <td colSpan={5} className="px-4 py-2 text-sm text-gray-600 text-right">Tax:</td>
                          <td className="px-4 py-2 text-sm text-gray-600 text-right">${selectedQuotation.tax.toFixed(2)}</td>
                        </tr>
                        <tr>
                          <td colSpan={5} className="px-4 py-2 text-sm text-gray-600 text-right">Discount:</td>
                          <td className="px-4 py-2 text-sm text-gray-600 text-right">-${selectedQuotation.discount.toFixed(2)}</td>
                        </tr>
                        <tr>
                          <td colSpan={5} className="px-4 py-2 text-sm font-semibold text-gray-900 text-right">Total:</td>
                          <td className="px-4 py-2 text-sm font-semibold text-gray-900 text-right">${selectedQuotation.total.toFixed(2)}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  {selectedQuotation.notes && (
                    <div className="mt-6">
                      <label className="text-xs font-medium text-gray-500 uppercase">Notes</label>
                      <p className="text-sm text-gray-900 mt-1">{selectedQuotation.notes}</p>
                    </div>
                  )}

                  {selectedQuotation.terms && (
                    <div className="mt-6">
                      <label className="text-xs font-medium text-gray-500 uppercase">Terms & Conditions</label>
                      <p className="text-sm text-gray-900 mt-1">{selectedQuotation.terms}</p>
                    </div>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                      Download PDF
                    </button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                      Send Email
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedQuotation(null)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Close
                    </button>
                    <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 flex items-center gap-2">
                      <Edit size={16} />
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
      </div>
    </Layout>
  );
}
