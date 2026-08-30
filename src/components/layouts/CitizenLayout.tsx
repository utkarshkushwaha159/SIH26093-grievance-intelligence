'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { NAV_CITIZEN } from '@/lib/constants';
import { Home, MessageSquarePlus, FileText, HelpCircle, User, Menu, X } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Home: <Home className="w-5 h-5" />,
  MessageSquarePlus: <MessageSquarePlus className="w-5 h-5" />,
  FileText: <FileText className="w-5 h-5" />,
  HelpCircle: <HelpCircle className="w-5 h-5" />,
};

export default function CitizenLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-surface-primary">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-surface-white/95 backdrop-blur-sm border-b border-border-light">
        <div className="container-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full border-2 border-white" />
              </div>
              <span className="text-sm font-semibold text-text-primary hidden sm:block">
                NHAA <span className="text-text-tertiary font-normal">Grievance Intelligence</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Citizen navigation">
              {NAV_CITIZEN.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/citizen' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-text-secondary hover:bg-surface-secondary hover:text-text-primary',
                    )}
                  >
                    {iconMap[item.icon]}
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Profile & Mobile Toggle */}
            <div className="flex items-center gap-2">
              <Link
                href="/citizen/profile"
                className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 hover:bg-brand-200 transition-colors"
              >
                <User className="w-4 h-4" />
              </Link>
              <button
                className="md:hidden p-2 text-text-secondary hover:text-text-primary"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border-light bg-surface-white animate-fade-in">
            <nav className="px-4 py-3 space-y-1">
              {NAV_CITIZEN.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/citizen' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-text-secondary hover:bg-surface-secondary',
                    )}
                  >
                    {iconMap[item.icon]}
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-white border-t border-border-light" aria-label="Mobile navigation">
        <div className="flex items-center justify-around py-2">
          {NAV_CITIZEN.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/citizen' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-3 py-1.5 text-xs font-medium transition-colors',
                  isActive ? 'text-brand-600' : 'text-text-tertiary',
                )}
              >
                {iconMap[item.icon]}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
