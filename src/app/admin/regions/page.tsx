'use client';

import React, { useState } from 'react';
import { regions } from '@/data/admin';
import { cn } from '@/lib/utils';
import { MapPin, TrendingUp, TrendingDown, Minus, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CHART_COLORS = ['#2f8f80', '#4da3e5', '#e69c1a', '#f47461', '#4d8a4d'];

export default function RegionalIntelligencePage() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const selected = regions.find(r => r.id === selectedRegion);

  return (
    <div>
      <h1 className="text-heading-1 text-text-primary mb-1">Regional Intelligence</h1>
      <p className="text-body text-text-secondary mb-8">Complaint distribution and trends by region.</p>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Region List (serves as map alternative) */}
        <div className="lg:col-span-2">
          <div className="grid sm:grid-cols-2 gap-4">
            {regions.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelectedRegion(r.id)}
                className={cn(
                  'bg-surface-white rounded-xl border p-5 text-left transition-all hover:shadow-sm',
                  selectedRegion === r.id ? 'border-brand-500 shadow-md ring-1 ring-brand-200' : 'border-border-light hover:border-brand-200',
                )}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-brand-600" />
                    <h3 className="text-sm font-semibold text-text-primary">{r.name}</h3>
                  </div>
                  {r.trend === 'increasing' ? <TrendingUp className="w-4 h-4 text-coral-500" /> :
                   r.trend === 'decreasing' ? <TrendingDown className="w-4 h-4 text-sage-500" /> :
                   <Minus className="w-4 h-4 text-text-tertiary" />}
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="text-lg font-bold text-text-primary">{r.totalComplaints}</p>
                    <p className="text-xs text-text-tertiary">Total</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-status-high">{r.highPriority}</p>
                    <p className="text-xs text-text-tertiary">High</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-status-low">{r.resolved}</p>
                    <p className="text-xs text-text-tertiary">Resolved</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs">
                  <span className="text-text-tertiary">Avg response:</span>
                  <span className={cn('font-medium', r.avgResponseDays > 6 ? 'text-status-high' : 'text-status-low')}>
                    {r.avgResponseDays} days
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Detail Panel */}
        <div className="space-y-4">
          {selected ? (
            <>
              <div className="bg-brand-50 rounded-xl border border-brand-100 p-5">
                <h2 className="text-heading-3 text-brand-700 mb-1">{selected.name}</h2>
                <p className="text-sm text-brand-600">{selected.state}</p>
              </div>

              <div className="bg-surface-white rounded-xl border border-border-light p-5">
                <h3 className="text-caption text-text-tertiary mb-4">CATEGORY BREAKDOWN</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={selected.categories} layout="vertical">
                    <XAxis type="number" tick={{ fontSize: 10, fill: '#8a8a8a' }} axisLine={false} tickLine={false} />
                    <YAxis dataKey="category" type="category" tick={{ fontSize: 10, fill: '#525252' }} axisLine={false} tickLine={false} width={90} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e8e5e1', fontSize: '12px' }} />
                    <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                      {selected.categories.map((_, i) => (<Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-surface-white rounded-xl border border-border-light p-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-text-tertiary">Delayed Cases</p>
                    <p className="text-xl font-bold text-status-moderate">{selected.delayed}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-tertiary">Trend</p>
                    <p className={cn('text-sm font-semibold capitalize',
                      selected.trend === 'increasing' ? 'text-coral-500' :
                      selected.trend === 'decreasing' ? 'text-sage-500' : 'text-text-secondary',
                    )}>
                      {selected.trend}
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-surface-white rounded-xl border border-border-light p-8 text-center">
              <MapPin className="w-8 h-8 text-text-tertiary mx-auto mb-2" />
              <p className="text-sm text-text-secondary">Select a region to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
