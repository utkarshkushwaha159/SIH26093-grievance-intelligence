'use client';

import React from 'react';
import Link from 'next/link';
import { FileText, AlertTriangle, Clock, CheckCircle, TrendingUp, ArrowRight, Users } from 'lucide-react';
import { MetricCard } from '@/components/ui/MetricCard';
import { adminMetrics, emergingPatterns, categoryDistribution, trendData } from '@/data/admin';
import { cn } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

const CHART_COLORS = ['#2f8f80', '#4da3e5', '#e69c1a', '#f47461', '#4d8a4d', '#85c1f0', '#fbd26e', '#ffa08e', '#97c097'];

export default function AdminDashboardPage() {
  const m = adminMetrics;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-heading-1 text-text-primary mb-1">System Overview</h1>
        <p className="text-body text-text-secondary">Aggregated intelligence across all regions and departments.</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard label="TOTAL CASES" value={m.totalCases.toLocaleString()} icon={<FileText className="w-5 h-5" />} />
        <MetricCard label="HIGH PRIORITY" value={m.highPriority} accentColor="text-status-high" icon={<AlertTriangle className="w-5 h-5" />} trend={{ value: '+12% this month', direction: 'up' }} />
        <MetricCard label="DELAYED" value={m.delayed} accentColor="text-status-moderate" icon={<Clock className="w-5 h-5" />} />
        <MetricCard label="RESOLVED" value={m.resolved} accentColor="text-status-low" icon={<CheckCircle className="w-5 h-5" />} sublabel={`Avg ${m.avgResolutionDays} days`} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Trend Chart */}
        <div className="bg-surface-white rounded-xl border border-border-light p-5">
          <h2 className="text-caption text-text-tertiary mb-4">COMPLAINT TRENDS (6 MONTHS)</h2>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e1" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e8e5e1', fontSize: '12px' }} />
              <Line type="monotone" dataKey="complaints" stroke="#2f8f80" strokeWidth={2} dot={false} name="Total" />
              <Line type="monotone" dataKey="resolved" stroke="#4d8a4d" strokeWidth={2} dot={false} name="Resolved" />
              <Line type="monotone" dataKey="highPriority" stroke="#e04d3a" strokeWidth={2} dot={false} name="High Priority" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-surface-white rounded-xl border border-border-light p-5">
          <h2 className="text-caption text-text-tertiary mb-4">COMPLAINT CATEGORIES</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={categoryDistribution} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 11, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="category" type="category" tick={{ fontSize: 11, fill: '#525252' }} axisLine={false} tickLine={false} width={100} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e8e5e1', fontSize: '12px' }} />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {categoryDistribution.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Emerging Patterns */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-heading-3 text-text-primary">Emerging Patterns</h2>
          <Link href="/admin/trends" className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {emergingPatterns.slice(0, 4).map((p) => (
            <div key={p.id} className={cn(
              'bg-surface-white rounded-xl border border-border-light p-5 hover:shadow-sm transition-shadow',
              p.severity === 'high' && 'border-l-4 border-l-coral-400',
            )}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-sm font-semibold text-text-primary">{p.title}</h3>
                <span className={cn(
                  'px-2 py-0.5 text-xs font-medium rounded',
                  p.severity === 'high' ? 'bg-coral-50 text-coral-600' : 'bg-amber-50 text-amber-600',
                )}>
                  {p.severity}
                </span>
              </div>
              <p className="text-sm text-text-secondary mb-3">{p.description}</p>
              <div className="flex items-center gap-4 text-xs text-text-tertiary">
                <span>{p.relatedCasesCount} related cases</span>
                <span>{p.location}</span>
                <span>{p.timeframe}</span>
              </div>
              {p.potentialBottleneck && (
                <div className="mt-3 px-3 py-2 bg-amber-50 rounded-lg text-xs text-amber-700">
                  <strong>Potential bottleneck:</strong> {p.potentialBottleneck}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Trends', href: '/admin/trends', icon: <TrendingUp className="w-4 h-4" /> },
          { label: 'Regions', href: '/admin/regions', icon: <Users className="w-4 h-4" /> },
          { label: 'Risk Analytics', href: '/admin/risk', icon: <Clock className="w-4 h-4" /> },
          { label: 'Audit Logs', href: '/admin/audit', icon: <AlertTriangle className="w-4 h-4" /> },
        ].map((item) => (
          <Link key={item.href} href={item.href}>
            <div className="bg-surface-white rounded-xl border border-border-light p-4 flex items-center gap-3 hover:shadow-sm transition-shadow">
              <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">{item.icon}</div>
              <span className="text-sm font-medium text-text-primary">{item.label}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
