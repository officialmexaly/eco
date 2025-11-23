"use client"

import { useRouter } from 'next/navigation';
import { Home, ArrowLeft } from 'lucide-react';
import Layout from '@/components/Layout';

export default function NotFound() {
  const router = useRouter();

  return (
    <Layout>
      <div className="flex items-center justify-center min-h-[calc(100vh-120px)] bg-gray-50 p-8">
        <div className="max-w-xl w-full text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-6">
              404
            </h1>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Page Not Found
            </h2>
            <p className="text-gray-600 text-lg">
              The page you are looking for doesn't exist or has been moved.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700"
            >
              <ArrowLeft size={18} />
              Go Back
            </button>
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-500/30 font-medium"
            >
              <Home size={18} />
              Dashboard
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
