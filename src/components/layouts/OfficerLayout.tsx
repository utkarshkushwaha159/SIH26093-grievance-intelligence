'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { NAV_OFFICER } from '@/lib/constants';
import { currentOfficer } from '@/data/officers';
import {
  LayoutDashboard, ListOrdered, FolderOpen, Network, BarChart3,
  LogOut, Bell, ChevronLeft, ChevronRight, User,
} from 'lucide-react';

const iconMap: Record<string, React.ReactElement> = {
  LayoutDashboard: <LayoutDashboard className="w-5 h-5" />,
  ListOrdered: <ListOrdered className="w-5 h-5" />,
  FolderOpen: <FolderOpen className="w-5 h-5" />,
  Network: <Network className="w-5 h-5" />,
  BarChart3: <BarChart3 className="w-5 h-5" />,
};

export default function OfficerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

  return (
    <div className="min-h-screen bg-surface-primary flex">
      {/* Sidebar */}
      <aside className={cn(
        'hidden lg:flex flex-col sticky top-0 h-screen bg-surface-white border-r border-border-light transition-all duration-200',
        sidebarCollapsed ? 'w-16' : 'w-60',
      )}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 h-16 border-b border-border-light">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center flex-shrink-0">
            <div className="w-3 h-3 rounded-full border-2 border-white" />
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <span className="text-sm font-semibold text-text-primary block truncate">NHAA</span>
              <span className="text-xs text-text-tertiary">Officer Portal</span>
            </div>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-2 py-4 space-y-1" aria-label="Officer navigation">
          {NAV_OFFICER.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/officer' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-text-secondary hover:bg-surface-secondary hover:text-text-primary',
                  sidebarCollapsed && 'justify-center px-2',
                )}
                title={sidebarCollapsed ? item.label : undefined}
              >
                {iconMap[item.icon]}
                {!sidebarCollapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <div className="px-2 py-2 border-t border-border-light">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-full flex items-center justify-center p-2 text-text-tertiary hover:text-text-secondary rounded-lg hover:bg-surface-secondary transition-colors"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* User */}
        {!sidebarCollapsed && (
          <div className="px-3 py-3 border-t border-border-light">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 flex-shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">{currentOfficer.name}</p>
                <p className="text-xs text-text-tertiary truncate">{currentOfficer.designation}</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 bg-surface-white/95 backdrop-blur-sm border-b border-border-light">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center gap-2">
              <Link href="/officer" className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full border-2 border-white" />
              </Link>
              <span className="text-sm font-semibold">Officer Portal</span>
            </div>

            <div className="hidden lg:block" />

            <div className="flex items-center gap-3">
              <button className="relative p-2 text-text-secondary hover:text-text-primary rounded-lg hover:bg-surface-secondary transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-coral-500 rounded-full" />
              </button>
              <Link
                href="/"
                className="p-2 text-text-tertiary hover:text-text-secondary rounded-lg hover:bg-surface-secondary transition-colors"
                title="Sign out"
              >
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
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-white border-t border-border-light" aria-label="Mobile officer navigation">
        <div className="flex items-center justify-around py-2">
          {NAV_OFFICER.slice(0, 5).map((item) => {
            const isActive = pathname === item.href || (item.href !== '/officer' && pathname.startsWith(item.href));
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
                <span className="truncate max-w-[60px]">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
