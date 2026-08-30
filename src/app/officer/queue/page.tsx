'use client';

import React from 'react';
import Link from 'next/link';
import { PriorityBadge, ModeBadge } from '@/components/ui/Badge';
import { getCaseListItems } from '@/data/cases';
import { formatRelativeTime, formatPercentage, cn } from '@/lib/utils';

export default function PriorityQueuePage() {
  const cases = getCaseListItems().sort((a, b) => {
    const priorityOrder = { critical: 0, high: 1, moderate: 2, low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-heading-1 text-text-primary mb-1">Priority Queue</h1>
        <p className="text-body text-text-secondary">{cases.length} cases sorted by priority</p>
      </div>

      <div className="bg-surface-white rounded-xl border border-border-light overflow-hidden">
        <div className="hidden lg:grid grid-cols-12 gap-4 px-5 py-3 border-b border-border-light text-caption text-text-tertiary">
          <div className="col-span-1">Case ID</div>
          <div className="col-span-3">Title</div>
          <div className="col-span-1">Category</div>
          <div className="col-span-1">Priority</div>
          <div className="col-span-1">SVI</div>
          <div className="col-span-1">Delay Risk</div>
          <div className="col-span-1">Mode</div>
          <div className="col-span-1">Region</div>
          <div className="col-span-2">Updated</div>
        </div>

        {cases.map((c) => (
          <Link key={c.id} href={`/officer/cases/${c.id}`}>
            <div className={cn(
              'grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-4 px-5 py-4 border-b border-border-light last:border-b-0',
              'hover:bg-surface-primary transition-colors cursor-pointer',
              c.priority === 'critical' && 'bg-status-critical-bg/30',
              c.priority === 'high' && 'bg-status-high-bg/20',
            )}>
              <div className="lg:col-span-1 font-mono text-xs text-text-tertiary">{c.caseId}</div>
              <div className="lg:col-span-3">
                <p className="text-sm font-medium text-text-primary truncate">{c.title}</p>
              </div>
              <div className="lg:col-span-1 hidden lg:block text-xs text-text-secondary">{c.categoryLabel}</div>
              <div className="lg:col-span-1"><PriorityBadge priority={c.priority} /></div>
              <div className="lg:col-span-1">
                <span className={cn('text-sm font-semibold', c.sviScore >= 80 ? 'text-status-critical' : c.sviScore >= 60 ? 'text-status-high' : c.sviScore >= 40 ? 'text-status-moderate' : 'text-status-low')}>
                  {c.sviScore}
                </span>
              </div>
              <div className="lg:col-span-1 hidden lg:block">
                <span className={cn('text-sm font-medium', c.delayRiskPercentage >= 70 ? 'text-status-high' : c.delayRiskPercentage >= 40 ? 'text-status-moderate' : 'text-status-low')}>
                  {formatPercentage(c.delayRiskPercentage)}
                </span>
              </div>
              <div className="lg:col-span-1 hidden lg:block"><ModeBadge mode={c.reportingMode} /></div>
              <div className="lg:col-span-1 hidden lg:block text-xs text-text-tertiary">{c.region}</div>
              <div className="lg:col-span-2 hidden lg:block text-xs text-text-tertiary">{formatRelativeTime(c.lastUpdate)}</div>
              {/* Mobile summary */}
              <div className="lg:hidden flex items-center gap-2 flex-wrap">
                <ModeBadge mode={c.reportingMode} />
                <span className="text-xs text-text-tertiary">{c.categoryLabel}</span>
                <span className="text-xs text-text-tertiary">{c.region}</span>
                <span className="text-xs text-text-tertiary">{formatRelativeTime(c.lastUpdate)}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
