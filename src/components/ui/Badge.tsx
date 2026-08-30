'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import type { PriorityLevel, CaseStatus, ReportingMode } from '@/types';

/* ============================================
   Badge Components
   StatusBadge, PriorityBadge, ModeBadge
   ============================================ */

// ---- Status Badge ----
const statusStyles: Record<CaseStatus, string> = {
  received: 'bg-sky-50 text-sky-500 border-sky-200',
  ai_processing: 'bg-brand-50 text-brand-600 border-brand-200',
  assessed: 'bg-brand-100 text-brand-700 border-brand-200',
  assigned: 'bg-amber-50 text-amber-500 border-amber-200',
  under_review: 'bg-amber-100 text-amber-600 border-amber-200',
  action_taken: 'bg-sage-100 text-sage-500 border-sage-200',
  resolved: 'bg-sage-50 text-sage-500 border-sage-200',
  closed: 'bg-surface-secondary text-text-tertiary border-border-light',
};

const statusLabels: Record<CaseStatus, string> = {
  received: 'Received',
  ai_processing: 'AI Processing',
  assessed: 'Assessed',
  assigned: 'Assigned',
  under_review: 'Under Review',
  action_taken: 'Action Taken',
  resolved: 'Resolved',
  closed: 'Closed',
};

export function StatusBadge({ status, className }: { status: CaseStatus; className?: string }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-md border',
      statusStyles[status],
      className,
    )}>
      {statusLabels[status]}
    </span>
  );
}

// ---- Priority Badge ----
const priorityStyles: Record<PriorityLevel, string> = {
  low: 'bg-status-low-bg text-status-low',
  moderate: 'bg-status-moderate-bg text-status-moderate',
  high: 'bg-status-high-bg text-status-high',
  critical: 'bg-status-critical-bg text-status-critical',
};

const priorityLabels: Record<PriorityLevel, string> = {
  low: 'Low',
  moderate: 'Moderate',
  high: 'High Priority',
  critical: 'Critical',
};

export function PriorityBadge({ priority, className }: { priority: PriorityLevel; className?: string }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md',
      priorityStyles[priority],
      className,
    )}>
      {(priority === 'high' || priority === 'critical') && (
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      )}
      {priorityLabels[priority]}
    </span>
  );
}

// ---- Reporting Mode Badge ----
const modeStyles: Record<ReportingMode, string> = {
  voice: 'bg-sky-50 text-sky-500',
  text: 'bg-brand-50 text-brand-600',
  form: 'bg-surface-secondary text-text-secondary',
  silent: 'bg-amber-50 text-amber-600',
};

const modeLabels: Record<ReportingMode, string> = {
  voice: 'Voice Report',
  text: 'Text Report',
  form: 'Form',
  silent: 'Discreet Report',
};

export function ModeBadge({ mode, className }: { mode: ReportingMode; className?: string }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 text-xs font-medium rounded',
      modeStyles[mode],
      className,
    )}>
      {modeLabels[mode]}
    </span>
  );
}
