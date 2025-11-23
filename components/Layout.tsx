"use client"

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, Package, Boxes, Grid3x3, Users, ChevronDown,
  FileText, Receipt, Truck, DollarSign, Filter, Calendar,
  Search, Bell, Settings as SettingsIcon, LogOut, User, Menu, X,
  BarChart3, ArrowRight, Home, AlertCircle
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const menuItems = [
    {
      icon: Home,
      label: 'Dashboard',
      path: '/',
    },
    {
      icon: ShoppingCart,
      label: 'Sales',
      path: '/sales',
      submenu: [
        { icon: FileText, label: 'Quotations', path: '/sales/quotations' },
        { icon: Receipt, label: 'Sales Invoices', path: '/sales/invoices' },
        { icon: ShoppingCart, label: 'Sales Orders', path: '/sales/orders' },
        { icon: Truck, label: 'Deliveries', path: '/sales/deliveries' },
        { icon: Users, label: 'Customers', path: '/sales/customers' },
      ],
    },
    {
      icon: Package,
      label: 'Purchase',
      path: '/purchase',
      submenu: [
        { icon: Package, label: 'Purchase Orders', path: '/purchase/orders' },
        { icon: Receipt, label: 'Purchase Invoices', path: '/purchase/invoices' },
        { icon: Users, label: 'Suppliers', path: '/purchase/suppliers' },
      ],
    },
    {
      icon: Boxes,
      label: 'Inventory',
      path: '/inventory',
      submenu: [
        { icon: Boxes, label: 'Stock Overview', path: '/inventory/stock' },
        { icon: ArrowRight, label: 'Stock Movements', path: '/inventory/movements' },
        { icon: Package, label: 'Warehouses', path: '/inventory/warehouses' },
        { icon: AlertCircle, label: 'Low Stock Alerts', path: '/inventory/alerts' },
      ],
    },
    {
      icon: Package,
      label: 'Products',
      path: '/products',
      submenu: [
        { icon: Package, label: 'All Products', path: '/products' },
        { icon: Grid3x3, label: 'Categories', path: '/products/categories' },
        { icon: Filter, label: 'Attributes', path: '/products/attributes' },
        { icon: FileText, label: 'Price Lists', path: '/products/prices' },
      ],
    },
    {
      icon: DollarSign,
      label: 'Accounting',
      path: '/accounting',
      submenu: [
        { icon: DollarSign, label: 'Payments', path: '/accounting/payments' },
        { icon: FileText, label: 'Expenses', path: '/accounting/expenses' },
        { icon: Calendar, label: 'Tax Reports', path: '/accounting/tax' },
      ],
    },
    {
      icon: BarChart3,
      label: 'Reports',
      path: '/reports',
      submenu: [
        { icon: ShoppingCart, label: 'Sales Analytics', path: '/reports/sales' },
        { icon: Package, label: 'Purchase Reports', path: '/reports/purchase' },
        { icon: Boxes, label: 'Inventory Reports', path: '/reports/inventory' },
        { icon: DollarSign, label: 'Financial Reports', path: '/reports/financial' },
      ],
    },
    {
      icon: SettingsIcon,
      label: 'Settings',
      path: '/settings',
      submenu: [
        { icon: SettingsIcon, label: 'General Settings', path: '/settings/general' },
        { icon: Users, label: 'User Management', path: '/settings/users' },
        { icon: Package, label: 'System Config', path: '/settings/system' },
      ],
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: sidebarOpen ? 280 : 80,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="bg-white border-r border-gray-200 flex flex-col shadow-sm relative z-20"
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
          <motion.div
            className="flex items-center gap-3"
            animate={{ opacity: sidebarOpen ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            {sidebarOpen && (
              <span className="font-bold text-lg text-gray-900">TONER</span>
            )}
          </motion.div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <div className="space-y-1">
            {menuItems.map((item) => (
              <MenuItem
                key={item.path}
                item={item}
                pathname={pathname}
                sidebarOpen={sidebarOpen}
                router={router}
              />
            ))}
          </div>
        </nav>

        {/* Collapse Button */}
        <div className="p-3 border-t border-gray-200">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            {sidebarOpen && <span className="text-sm font-medium">Collapse</span>}
          </motion.button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm relative z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search anything..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </motion.button>

            {/* User Menu */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <img
                  src="https://i.pravatar.cc/150?img=5"
                  alt="User"
                  className="w-8 h-8 rounded-full ring-2 ring-blue-500"
                />
                <div className="text-left hidden md:block">
                  <p className="text-sm font-semibold text-gray-900">Raquel Murillo</p>
                  <p className="text-xs text-gray-500">Founder</p>
                </div>
                <ChevronDown size={16} className="text-gray-400" />
              </motion.button>

              {/* User Dropdown */}
              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                  >
                    <a
                      href="#"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <User size={16} />
                      Profile
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <SettingsIcon size={16} />
                      Settings
                    </a>
                    <hr className="my-2 border-gray-200" />
                    <a
                      href="#"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut size={16} />
                      Logout
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

function MenuItem({ item, pathname, sidebarOpen, router }: any) {
  const [expanded, setExpanded] = useState(pathname?.startsWith(item.path) && item.path !== '/');
  const isActive = item.submenu
    ? pathname?.startsWith(item.path) && item.path !== '/'
    : pathname === item.path;

  const handleClick = () => {
    if (item.submenu) {
      setExpanded(!expanded);
    } else {
      router.push(item.path);
    }
  };

  return (
    <div>
      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={handleClick}
        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg mb-0.5 transition-all ${
          isActive
            ? 'bg-blue-50 text-blue-600 font-medium'
            : 'text-gray-700 hover:bg-gray-50'
        }`}
      >
        <div className="flex items-center gap-3">
          <item.icon size={20} />
          {sidebarOpen && <span className="text-sm">{item.label}</span>}
        </div>
        {sidebarOpen && item.submenu && (
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown size={16} />
          </motion.div>
        )}
      </motion.button>

      {/* Submenu */}
      <AnimatePresence>
        {item.submenu && expanded && sidebarOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="ml-3 mt-1 space-y-0.5 overflow-hidden border-l-2 border-gray-100 pl-3"
          >
            {item.submenu.map((subItem: any) => (
              <motion.button
                key={subItem.path}
                whileHover={{ x: 2 }}
                onClick={() => router.push(subItem.path)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                  pathname === subItem.path
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <subItem.icon size={16} />
                <span>{subItem.label}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
