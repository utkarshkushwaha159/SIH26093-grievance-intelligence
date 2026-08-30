'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function AdminLoginPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-surface-primary flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-xl bg-brand-700 flex items-center justify-center mx-auto mb-4">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-heading-2 text-text-primary mb-1">Admin Portal</h1>
          <p className="text-sm text-text-secondary">System Intelligence Dashboard</p>
        </div>

        <div className="bg-surface-white rounded-xl border border-border-light p-6 mb-4">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-text-secondary mb-1 block">Admin ID</label>
              <input type="text" defaultValue="ADMIN-001" className="w-full px-4 py-2.5 bg-surface-primary border border-border-light rounded-lg text-sm focus:outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-text-secondary mb-1 block">Password</label>
              <input type="password" defaultValue="demo123" className="w-full px-4 py-2.5 bg-surface-primary border border-border-light rounded-lg text-sm focus:outline-none focus:border-brand-500" />
            </div>
            <Button fullWidth size="lg" onClick={() => router.push('/admin')}>
              Sign In
            </Button>
          </div>
        </div>

        <p className="text-xs text-text-tertiary text-center">
          Demo mode — click Sign In to access the admin dashboard.
        </p>
      </div>
    </div>
  );
}
