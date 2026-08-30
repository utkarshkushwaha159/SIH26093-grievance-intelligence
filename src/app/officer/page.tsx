'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, Clock, CheckCircle, FileText, ArrowRight, TrendingUp } from 'lucide-react';
import { MetricCard } from '@/components/ui/MetricCard';
import { PriorityBadge, StatusBadge, ModeBadge } from '@/components/ui/Badge';
import { SVIIndicator } from '@/components/ui/SVIIndicator';
import { officerMetrics, currentOfficer } from '@/data/officers';
import { getCaseListItems } from '@/data/cases';
import { formatRelativeTime, formatPercentage } from '@/lib/utils';
import { cn } from '@/lib/utils';

export default function OfficerDashboardPage() {
  const cases = getCaseListItems()
    .sort((a, b) => {
      const priorityOrder = { critical: 0, high: 1, moderate: 2, low: 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    })
    .slice(0, 8);

  const m = officerMetrics;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-heading-1 text-text-primary mb-1">
          {greeting}, {currentOfficer.name.split(' ')[0]}.
        </h1>
        <p className="text-body text-text-secondary">
          {currentOfficer.department} • {currentOfficer.region}
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard
          label="TOTAL CASES"
          value={m.totalCases}
          icon={<FileText className="w-5 h-5" />}
        />
        <MetricCard
          label="HIGH PRIORITY"
          value={m.highPriority}
          accentColor="text-status-high"
          icon={<AlertTriangle className="w-5 h-5" />}
          trend={{ value: '+5 this week', direction: 'up' }}
        />
        <MetricCard
          label="DELAY RISK"
          value={m.delayRisk}
          accentColor="text-status-moderate"
          icon={<Clock className="w-5 h-5" />}
        />
        <MetricCard
          label="PENDING REVIEW"
          value={m.pendingReview}
          icon={<TrendingUp className="w-5 h-5" />}
          sublabel={`${m.resolvedThisWeek} resolved this week`}
        />
      </div>

      {/* Priority Queue Preview */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-heading-3 text-text-primary">Priority Queue</h2>
          <Link href="/officer/queue" className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="bg-surface-white rounded-xl border border-border-light overflow-hidden">
          {/* Table header */}
          <div className="hidden lg:grid grid-cols-12 gap-4 px-5 py-3 border-b border-border-light text-caption text-text-tertiary">
            <div className="col-span-1">Case ID</div>
            <div className="col-span-3">Title</div>
            <div className="col-span-1">Priority</div>
            <div className="col-span-1">SVI</div>
            <div className="col-span-1">Urgency</div>
            <div className="col-span-1">Delay Risk</div>
            <div className="col-span-1">Mode</div>
            <div className="col-span-1">Region</div>
            <div className="col-span-2">Last Update</div>
          </div>

          {/* Rows */}
          {cases.map((c) => (
            <Link key={c.id} href={`/officer/cases/${c.id}`}>
              <div className={cn(
                'grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-4 px-5 py-4 border-b border-border-light last:border-b-0',
                'hover:bg-surface-primary transition-colors cursor-pointer',
                c.priority === 'critical' && 'bg-status-critical-bg/30',
                c.priority === 'high' && 'bg-status-high-bg/20',
              )}>
                <div className="lg:col-span-1">
                  <span className="font-mono text-xs text-text-tertiary">{c.caseId}</span>
                </div>
                <div className="lg:col-span-3">
                  <p className="text-sm font-medium text-text-primary truncate">{c.title}</p>
                  <p className="text-xs text-text-tertiary lg:hidden">{c.categoryLabel} • {c.region}</p>
                </div>
                <div className="lg:col-span-1">
                  <PriorityBadge priority={c.priority} />
                </div>
                <div className="lg:col-span-1">
                  <span className={cn(
                    'text-sm font-semibold',
                    c.sviScore >= 80 ? 'text-status-critical' :
                    c.sviScore >= 60 ? 'text-status-high' :
                    c.sviScore >= 40 ? 'text-status-moderate' : 'text-status-low',
                  )}>
                    {c.sviScore}
                  </span>
                </div>
                <div className="lg:col-span-1 hidden lg:block">
                  <PriorityBadge priority={c.urgency} />
                </div>
                <div className="lg:col-span-1 hidden lg:block">
                  <span className={cn(
                    'text-sm font-medium',
                    c.delayRiskPercentage >= 70 ? 'text-status-high' :
                    c.delayRiskPercentage >= 40 ? 'text-status-moderate' : 'text-status-low',
                  )}>
                    {formatPercentage(c.delayRiskPercentage)}
                  </span>
                </div>
                <div className="lg:col-span-1 hidden lg:block">
                  <ModeBadge mode={c.reportingMode} />
                </div>
                <div className="lg:col-span-1 hidden lg:block">
                  <span className="text-xs text-text-tertiary">{c.region}</span>
                </div>
                <div className="lg:col-span-2 hidden lg:block">
                  <span className="text-xs text-text-tertiary">{formatRelativeTime(c.lastUpdate)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
