'use client';

import React from 'react';
import { BarChart3, Clock, CheckCircle2, AlertCircle, TrendingUp, Calendar } from 'lucide-react';
import { MetricCard } from '@/components/ui/MetricCard';
import { officerMetrics, currentOfficer } from '@/data/officers';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line, Cell } from 'recharts';

const weeklyPerformanceData = [
  { day: 'Mon', reviewed: 8, resolved: 3, escalated: 1 },
  { day: 'Tue', reviewed: 12, resolved: 4, escalated: 0 },
  { day: 'Wed', reviewed: 9, resolved: 5, escalated: 2 },
  { day: 'Thu', reviewed: 14, resolved: 6, escalated: 1 },
  { day: 'Fri', reviewed: 11, resolved: 4, escalated: 0 },
  { day: 'Sat', reviewed: 5, resolved: 2, escalated: 0 },
];

const priorityBreakdown = [
  { name: 'Critical', count: 4, color: '#b91c1c' },
  { name: 'High', count: 12, color: '#e04d3a' },
  { name: 'Moderate', count: 18, color: '#e69c1a' },
  { name: 'Low', count: 10, color: '#4d8a4d' },
];

export default function OfficerAnalyticsPage() {
  const m = officerMetrics;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-heading-1 text-text-primary mb-1">Officer Workload & SLA Analytics</h1>
        <p className="text-body text-text-secondary">
          Performance metrics for {currentOfficer.name} ({currentOfficer.designation})
        </p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard label="ACTIVE CASELOAD" value={currentOfficer.activeCases} icon={<BarChart3 className="w-5 h-5" />} />
        <MetricCard label="AVG RESPONSE TIME" value={currentOfficer.avgResponseTime} icon={<Clock className="w-5 h-5" />} trend={{ value: '18% faster than division target', direction: 'down' }} />
        <MetricCard label="TOTAL RESOLVED" value={currentOfficer.resolvedCases} accentColor="text-status-low" icon={<CheckCircle2 className="w-5 h-5" />} />
        <MetricCard label="SLA ADHERENCE" value="94.2%" accentColor="text-brand-600" icon={<TrendingUp className="w-5 h-5" />} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Weekly Activity */}
        <div className="bg-surface-white rounded-xl border border-border-light p-6">
          <h2 className="text-caption text-text-tertiary mb-4">WEEKLY CASE REVIEW & RESOLUTION</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={weeklyPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e1" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e8e5e1', fontSize: '12px' }} />
              <Bar dataKey="reviewed" fill="#2f8f80" name="Reviewed" radius={[4, 4, 0, 0]} />
              <Bar dataKey="resolved" fill="#4d8a4d" name="Resolved" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Breakdown */}
        <div className="bg-surface-white rounded-xl border border-border-light p-6">
          <h2 className="text-caption text-text-tertiary mb-4">ACTIVE CASE PRIORITY DISTRIBUTION</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={priorityBreakdown} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e1" />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: '#525252' }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e8e5e1', fontSize: '12px' }} />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {priorityBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Interventions & Bottleneck Advisory */}
      <div className="bg-amber-50/50 rounded-xl border border-amber-200 p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="text-sm font-semibold text-amber-800 mb-1">AI Workload & Delay Advisory</h3>
            <p className="text-sm text-amber-700 leading-relaxed">
              3 cases in your queue have exceeded 72 hours without citizen communication. AI recommends dispatching status updates
              or requesting missing witness statements to prevent SLA breach flags.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
