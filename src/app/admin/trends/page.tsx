'use client';

import React from 'react';
import { trendData, categoryDistribution, emergingPatterns } from '@/data/admin';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar, Cell } from 'recharts';
import { cn } from '@/lib/utils';

const CHART_COLORS = ['#2f8f80', '#4da3e5', '#e69c1a', '#f47461', '#4d8a4d', '#85c1f0', '#fbd26e', '#ffa08e', '#97c097'];

export default function TrendsPage() {
  return (
    <div>
      <h1 className="text-heading-1 text-text-primary mb-1">Trends & Patterns</h1>
      <p className="text-body text-text-secondary mb-8">System-wide complaint trends, category analysis, and emerging patterns.</p>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-surface-white rounded-xl border border-border-light p-5">
          <h2 className="text-caption text-text-tertiary mb-4">COMPLAINT VOLUME TREND</h2>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e1" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e8e5e1', fontSize: '12px' }} />
              <Line type="monotone" dataKey="complaints" stroke="#2f8f80" strokeWidth={2.5} dot={{ r: 3 }} name="Total Complaints" />
              <Line type="monotone" dataKey="resolved" stroke="#4d8a4d" strokeWidth={2} dot={{ r: 3 }} name="Resolved" />
              <Line type="monotone" dataKey="highPriority" stroke="#e04d3a" strokeWidth={2} dot={{ r: 3 }} name="High Priority" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-surface-white rounded-xl border border-border-light p-5">
          <h2 className="text-caption text-text-tertiary mb-4">CATEGORY DISTRIBUTION</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={categoryDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e1" />
              <XAxis dataKey="category" tick={{ fontSize: 9, fill: '#8a8a8a', angle: -30 }} axisLine={false} tickLine={false} height={60} />
              <YAxis tick={{ fontSize: 11, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e8e5e1', fontSize: '12px' }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {categoryDistribution.map((_, i) => (<Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <h2 className="text-heading-3 text-text-primary mb-4">All Emerging Patterns</h2>
        <div className="space-y-4">
          {emergingPatterns.map((p) => (
            <div key={p.id} className={cn(
              'bg-surface-white rounded-xl border border-border-light p-5',
              p.severity === 'high' && 'border-l-4 border-l-coral-400',
            )}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-sm font-semibold text-text-primary">{p.title}</h3>
                <div className="flex items-center gap-2">
                  <span className={cn('px-2 py-0.5 text-xs font-medium rounded', p.severity === 'high' ? 'bg-coral-50 text-coral-600' : 'bg-amber-50 text-amber-600')}>{p.severity}</span>
                  <span className="px-2 py-0.5 bg-sky-50 text-sky-600 text-xs font-medium rounded">{p.trend}</span>
                </div>
              </div>
              <p className="text-sm text-text-secondary mb-3">{p.description}</p>
              <div className="flex flex-wrap gap-4 text-xs text-text-tertiary">
                <span><strong>{p.relatedCasesCount}</strong> related cases</span>
                <span>{p.location}</span>
                <span>{p.category}</span>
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
    </div>
  );
}
