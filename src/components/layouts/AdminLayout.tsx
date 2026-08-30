'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { NAV_ADMIN } from '@/lib/constants';
import {
  LayoutDashboard, FolderOpen, TrendingUp, Map, BarChart3, Shield,
  LogOut, Bell, User,
} from 'lucide-react';

const iconMap: Record<string, React.ReactElement> = {
  LayoutDashboard: <LayoutDashboard className="w-5 h-5" />,
  FolderOpen: <FolderOpen className="w-5 h-5" />,
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  Map: <Map className="w-5 h-5" />,
  BarChart3: <BarChart3 className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-surface-primary flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col sticky top-0 h-screen w-60 bg-surface-white border-r border-border-light">
        <div className="flex items-center gap-2.5 px-4 h-16 border-b border-border-light">
          <div className="w-8 h-8 rounded-lg bg-brand-700 flex items-center justify-center flex-shrink-0">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-text-primary block">NHAA Admin</span>
            <span className="text-xs text-text-tertiary">System Intelligence</span>
          </div>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-1" aria-label="Admin navigation">
          {NAV_ADMIN.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-text-secondary hover:bg-surface-secondary hover:text-text-primary',
                )}
              >
                {iconMap[item.icon]}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-3 border-t border-border-light">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-brand-700 flex items-center justify-center text-white flex-shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">Admin User</p>
              <p className="text-xs text-text-tertiary truncate">System Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-40 bg-surface-white/95 backdrop-blur-sm border-b border-border-light">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <div className="lg:hidden flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-700 flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-semibold">Admin Portal</span>
            </div>
            <div className="hidden lg:block" />
            <div className="flex items-center gap-3">
              <button className="relative p-2 text-text-secondary hover:text-text-primary rounded-lg hover:bg-surface-secondary transition-colors">
                <Bell className="w-5 h-5" />
              </button>
              <Link href="/" className="p-2 text-text-tertiary hover:text-text-secondary rounded-lg hover:bg-surface-secondary transition-colors" title="Sign out">
                <LogOut className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-white border-t border-border-light" aria-label="Mobile admin navigation">
        <div className="flex items-center justify-around py-2">
          {NAV_ADMIN.slice(0, 5).map((item) => {
            const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-2 py-1.5 text-xs font-medium transition-colors',
                  isActive ? 'text-brand-600' : 'text-text-tertiary',
                )}
              >
                {iconMap[item.icon]}
                <span className="truncate max-w-[56px]">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
