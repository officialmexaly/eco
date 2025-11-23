"use client"

import { motion } from 'framer-motion';

interface StatusConfig {
  [key: string]: {
    label: string;
    color: string;
  };
}

interface StatusBadgeProps {
  status: string;
  config?: StatusConfig;
  size?: 'sm' | 'md' | 'lg';
}

export default function StatusBadge({ status, config, size = 'md' }: StatusBadgeProps) {
  const defaultConfig: StatusConfig = {
    draft: { label: 'Draft', color: 'bg-gray-50 text-gray-700' },
    pending: { label: 'Pending', color: 'bg-yellow-50 text-yellow-700' },
    approved: { label: 'Approved', color: 'bg-green-50 text-green-700' },
    rejected: { label: 'Rejected', color: 'bg-red-50 text-red-700' },
    active: { label: 'Active', color: 'bg-green-50 text-green-700' },
    inactive: { label: 'Inactive', color: 'bg-gray-50 text-gray-700' },
    completed: { label: 'Completed', color: 'bg-blue-50 text-blue-700' },
    cancelled: { label: 'Cancelled', color: 'bg-red-50 text-red-700' },
    paid: { label: 'Paid', color: 'bg-green-50 text-green-700' },
    unpaid: { label: 'Unpaid', color: 'bg-orange-50 text-orange-700' },
    overdue: { label: 'Overdue', color: 'bg-red-50 text-red-700' },
    confirmed: { label: 'Confirmed', color: 'bg-blue-50 text-blue-700' },
    processing: { label: 'Processing', color: 'bg-purple-50 text-purple-700' },
    delivered: { label: 'Delivered', color: 'bg-green-50 text-green-700' },
    'in-transit': { label: 'In Transit', color: 'bg-blue-50 text-blue-700' },
    'low-stock': { label: 'Low Stock', color: 'bg-yellow-50 text-yellow-700' },
    'out-of-stock': { label: 'Out of Stock', color: 'bg-red-50 text-red-700' },
    'in-stock': { label: 'In Stock', color: 'bg-green-50 text-green-700' },
    critical: { label: 'Critical', color: 'bg-red-50 text-red-700' },
    high: { label: 'High', color: 'bg-orange-50 text-orange-700' },
    medium: { label: 'Medium', color: 'bg-yellow-50 text-yellow-700' },
    low: { label: 'Low', color: 'bg-blue-50 text-blue-700' },
    suspended: { label: 'Suspended', color: 'bg-red-50 text-red-700' },
    maintenance: { label: 'Maintenance', color: 'bg-yellow-50 text-yellow-700' },
    expired: { label: 'Expired', color: 'bg-gray-50 text-gray-700' },
    refunded: { label: 'Refunded', color: 'bg-gray-50 text-gray-700' },
    failed: { label: 'Failed', color: 'bg-red-50 text-red-700' },
    discontinued: { label: 'Discontinued', color: 'bg-red-50 text-red-700' },
    received: { label: 'Received', color: 'bg-green-50 text-green-700' }
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5'
  };

  const statusConfig = config || defaultConfig;
  const statusInfo = statusConfig[status];

  if (!statusInfo) {
    return (
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className={`inline-flex items-center font-medium rounded-full bg-gray-50 text-gray-700 ${sizeClasses[size]}`}
      >
        {status}
      </motion.span>
    );
  }

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      whileHover={{ scale: 1.05 }}
      className={`inline-flex items-center font-medium rounded-full ${statusInfo.color} ${sizeClasses[size]} transition-all`}
    >
      {statusInfo.label}
    </motion.span>
  );
}
