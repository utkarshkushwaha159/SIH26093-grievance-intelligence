'use client';

import React from 'react';
import { responseTimeData, regions } from '@/data/admin';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell, ReferenceLine } from 'recharts';
import { cn } from '@/lib/utils';
import { Clock, AlertTriangle, TrendingUp } from 'lucide-react';

export default function DelayRiskAnalyticsPage() {
  const delayedRegions = regions.sort((a, b) => b.delayed - a.delayed);
  const totalDelayed = regions.reduce((sum, r) => sum + r.delayed, 0);

  return (
    <div>
      <h1 className="text-heading-1 text-text-primary mb-1">Delay / Risk Analytics</h1>
      <p className="text-body text-text-secondary mb-8">System-wide delay risk distribution and bottleneck analysis.</p>

      <div className="grid lg:grid-cols-3 gap-4 mb-8">
        <div className="bg-surface-white rounded-xl border border-border-light p-5">
          <p className="text-caption text-text-tertiary mb-1">TOTAL DELAYED CASES</p>
          <p className="text-heading-1 text-status-moderate">{totalDelayed}</p>
          <p className="text-xs text-text-tertiary mt-1">Across all regions</p>
        </div>
        <div className="bg-surface-white rounded-xl border border-border-light p-5">
          <p className="text-caption text-text-tertiary mb-1">HIGHEST RISK REGION</p>
          <p className="text-heading-2 text-status-high">{delayedRegions[0]?.name}</p>
          <p className="text-xs text-text-tertiary mt-1">{delayedRegions[0]?.delayed} delayed cases</p>
        </div>
        <div className="bg-surface-white rounded-xl border border-border-light p-5">
          <p className="text-caption text-text-tertiary mb-1">AVG RESPONSE TIME</p>
          <p className="text-heading-2 text-text-primary">
            {(regions.reduce((s, r) => s + r.avgResponseDays, 0) / regions.length).toFixed(1)} days
          </p>
          <p className="text-xs text-text-tertiary mt-1">System-wide average</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Response Time by Department */}
        <div className="bg-surface-white rounded-xl border border-border-light p-5">
          <h2 className="text-caption text-text-tertiary mb-4">RESPONSE TIME BY DEPARTMENT (DAYS)</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={responseTimeData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e1" />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="department" type="category" tick={{ fontSize: 10, fill: '#525252' }} axisLine={false} tickLine={false} width={110} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e8e5e1', fontSize: '12px' }} />
              <Bar dataKey="avgDays" radius={[0, 4, 4, 0]} name="Avg Days">
                {responseTimeData.map((d, i) => (
                  <Cell key={i} fill={d.avgDays > d.target ? '#e04d3a' : '#4d8a4d'} />
                ))}
              </Bar>
              <Bar dataKey="target" radius={[0, 4, 4, 0]} fill="#e8e5e1" name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Delay by Region */}
        <div className="bg-surface-white rounded-xl border border-border-light p-5">
          <h2 className="text-caption text-text-tertiary mb-4">DELAYED CASES BY REGION</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={delayedRegions}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e1" />
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#8a8a8a', angle: -20 }} axisLine={false} tickLine={false} height={50} />
              <YAxis tick={{ fontSize: 11, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e8e5e1', fontSize: '12px' }} />
              <Bar dataKey="delayed" radius={[4, 4, 0, 0]} fill="#e69c1a" name="Delayed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Region Risk Table */}
      <div className="bg-surface-white rounded-xl border border-border-light overflow-hidden">
        <div className="px-5 py-3 border-b border-border-light">
          <h2 className="text-caption text-text-tertiary">REGIONAL RISK SUMMARY</h2>
        </div>
        <div className="hidden sm:grid grid-cols-6 gap-4 px-5 py-2 border-b border-border-light text-xs text-text-tertiary font-medium">
          <div>Region</div>
          <div>Total</div>
          <div>High Priority</div>
          <div>Delayed</div>
          <div>Avg Response</div>
          <div>Trend</div>
        </div>
        {delayedRegions.map((r) => (
          <div key={r.id} className="grid grid-cols-2 sm:grid-cols-6 gap-2 sm:gap-4 px-5 py-3 border-b border-border-light last:border-b-0 hover:bg-surface-primary transition-colors">
            <div className="text-sm font-medium text-text-primary">{r.name}</div>
            <div className="text-sm text-text-secondary">{r.totalComplaints}</div>
            <div className="text-sm font-medium text-status-high">{r.highPriority}</div>
            <div className="text-sm font-medium text-status-moderate">{r.delayed}</div>
            <div className={cn('text-sm font-medium', r.avgResponseDays > 6 ? 'text-status-high' : 'text-status-low')}>
              {r.avgResponseDays}d
            </div>
            <div className={cn('text-sm font-medium capitalize',
              r.trend === 'increasing' ? 'text-coral-500' : r.trend === 'decreasing' ? 'text-sage-500' : 'text-text-secondary'
            )}>
              {r.trend}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
