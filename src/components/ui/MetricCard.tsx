'use client';

import React from 'react';
import { cn } from '@/lib/utils';

/* ============================================
   MetricCard — Top-level KPI display
   ============================================ */

interface MetricCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon?: React.ReactNode;
  trend?: { value: string; direction: 'up' | 'down' | 'neutral' };
  accentColor?: string;
  className?: string;
}

export function MetricCard({ label, value, sublabel, icon, trend, accentColor, className }: MetricCardProps) {
  return (
    <div className={cn(
      'bg-surface-white rounded-xl border border-border-light p-5 transition-shadow hover:shadow-md',
      className,
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-caption text-text-tertiary mb-1">{label}</p>
          <p className={cn('text-heading-2', accentColor || 'text-text-primary')}>{value}</p>
          {sublabel && <p className="text-body-sm text-text-secondary mt-1">{sublabel}</p>}
          {trend && (
            <div className={cn(
              'flex items-center gap-1 mt-2 text-xs font-medium',
              trend.direction === 'up' ? 'text-coral-500' : trend.direction === 'down' ? 'text-sage-500' : 'text-text-tertiary',
            )}>
              <span>{trend.direction === 'up' ? '↑' : trend.direction === 'down' ? '↓' : '→'}</span>
              <span>{trend.value}</span>
            </div>
          )}
        </div>
        {icon && (
          <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================
   LoadingState — Skeleton + AI Processing
   ============================================ */

interface LoadingStateProps {
  message?: string;
  type?: 'skeleton' | 'ai-processing' | 'spinner';
  lines?: number;
  className?: string;
}

export function LoadingState({ message, type = 'skeleton', lines = 3, className }: LoadingStateProps) {
  if (type === 'ai-processing') {
    return (
      <div className={cn('flex flex-col items-center justify-center py-12 gap-4', className)}>
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-2 border-brand-200" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-500 animate-spin" />
        </div>
        {message && <p className="text-body text-text-secondary animate-pulse">{message}</p>}
      </div>
    );
  }

  if (type === 'spinner') {
    return (
      <div className={cn('flex items-center justify-center py-8', className)}>
        <div className="w-8 h-8 rounded-full border-2 border-brand-200 border-t-brand-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className={cn('space-y-3', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 rounded animate-shimmer"
          style={{ width: `${85 - i * 15}%` }}
        />
      ))}
    </div>
  );
}

/* ============================================
   EmptyState — Polished zero states
   ============================================ */

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 px-4 text-center', className)}>
      {icon && (
        <div className="w-16 h-16 rounded-2xl bg-surface-secondary flex items-center justify-center text-text-tertiary mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-heading-3 text-text-primary mb-2">{title}</h3>
      {description && <p className="text-body text-text-secondary max-w-sm">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/* ============================================
   Toast — Notification system
   ============================================ */

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  isVisible: boolean;
  onClose: () => void;
}

const toastStyles = {
  success: 'bg-sage-50 border-sage-200 text-sage-600',
  error: 'bg-coral-50 border-coral-200 text-coral-600',
  info: 'bg-sky-50 border-sky-200 text-sky-500',
  warning: 'bg-amber-50 border-amber-200 text-amber-600',
};

export function Toast({ message, type = 'info', isVisible, onClose }: ToastProps) {
  if (!isVisible) return null;

  return (
    <div className={cn(
      'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-lg border shadow-lg',
      'animate-slide-in-up',
      toastStyles[type],
    )}>
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="text-current opacity-60 hover:opacity-100 transition-opacity">
        ✕
      </button>
    </div>
  );
}

/* ============================================
   QuickExitButton — Silent Distress Mode
   ============================================ */

interface QuickExitButtonProps {
  className?: string;
}

export function QuickExitButton({ className }: QuickExitButtonProps) {
  const handleExit = () => {
    // Navigate to a neutral page immediately
    window.location.href = 'https://www.google.com';
  };

  return (
    <button
      onClick={handleExit}
      className={cn(
        'fixed top-4 right-4 z-[100] px-4 py-2 bg-surface-white border border-border-medium rounded-lg',
        'text-sm font-medium text-text-secondary hover:bg-surface-secondary',
        'shadow-md transition-all hover:shadow-lg',
        className,
      )}
      aria-label="Quick exit — leave this page immediately"
    >
      ✕ Exit
    </button>
  );
}
