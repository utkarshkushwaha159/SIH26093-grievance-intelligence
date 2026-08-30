'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { PriorityBadge, StatusBadge, ModeBadge } from '@/components/ui/Badge';
import { getCaseListItems } from '@/data/cases';
import { formatRelativeTime, formatPercentage, cn } from '@/lib/utils';
import { COMPLAINT_CATEGORIES, REGIONS } from '@/lib/constants';
import type { ComplaintCategory, PriorityLevel, CaseStatus } from '@/types';

export default function OfficerCasesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  const allCaseItems = getCaseListItems();

  const filteredCases = allCaseItems.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.region.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || c.category === selectedCategory;
    const matchesPri = selectedPriority === 'all' || c.priority === selectedPriority;
    const matchesReg = selectedRegion === 'all' || c.region === selectedRegion;
    return matchesSearch && matchesCat && matchesPri && matchesReg;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-heading-1 text-text-primary mb-1">Assigned & Division Cases</h1>
          <p className="text-body text-text-secondary">
            Browse, filter, and inspect {filteredCases.length} grievances across divisions.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-surface-white rounded-xl border border-border-light p-4 mb-6 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Case ID, title, keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-surface-primary border border-border-light rounded-lg text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Category */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-surface-primary border border-border-light rounded-lg text-sm text-text-secondary focus:outline-none focus:border-brand-500"
          >
            <option value="all">All Categories</option>
            {COMPLAINT_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>

          {/* Priority */}
          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="px-3 py-2 bg-surface-primary border border-border-light rounded-lg text-sm text-text-secondary focus:outline-none focus:border-brand-500"
          >
            <option value="all">All Priorities</option>
            <option value="critical">Critical</option>
            <option value="high">High Priority</option>
            <option value="moderate">Moderate</option>
            <option value="low">Low</option>
          </select>

          {/* Region */}
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="px-3 py-2 bg-surface-primary border border-border-light rounded-lg text-sm text-text-secondary focus:outline-none focus:border-brand-500"
          >
            <option value="all">All Regions</option>
            {REGIONS.map((reg) => (
              <option key={reg} value={reg}>
                {reg}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface-white rounded-xl border border-border-light overflow-hidden">
        <div className="hidden lg:grid grid-cols-12 gap-4 px-5 py-3 border-b border-border-light text-caption text-text-tertiary bg-surface-primary">
          <div className="col-span-2">Case ID & Mode</div>
          <div className="col-span-4">Title & Details</div>
          <div className="col-span-1">Priority</div>
          <div className="col-span-1">Status</div>
          <div className="col-span-1">SVI</div>
          <div className="col-span-1">Delay Risk</div>
          <div className="col-span-1">Region</div>
          <div className="col-span-1 text-right">Action</div>
        </div>

        {filteredCases.length > 0 ? (
          filteredCases.map((c) => (
            <Link key={c.id} href={`/officer/cases/${c.id}`}>
              <div
                className={cn(
                  'grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-4 px-5 py-4 border-b border-border-light last:border-b-0 hover:bg-surface-primary transition-colors cursor-pointer items-center',
                  c.priority === 'critical' && 'bg-status-critical-bg/30',
                  c.priority === 'high' && 'bg-status-high-bg/20'
                )}
              >
                <div className="lg:col-span-2 flex flex-col gap-1">
                  <span className="font-mono text-xs font-semibold text-text-primary">{c.caseId}</span>
                  <ModeBadge mode={c.reportingMode} />
                </div>
                <div className="lg:col-span-4">
                  <p className="text-sm font-medium text-text-primary truncate">{c.title}</p>
                  <p className="text-xs text-text-tertiary">
                    {c.categoryLabel} • Updated {formatRelativeTime(c.lastUpdate)}
                  </p>
                </div>
                <div className="lg:col-span-1">
                  <PriorityBadge priority={c.priority} />
                </div>
                <div className="lg:col-span-1">
                  <StatusBadge status={c.status} />
                </div>
                <div className="lg:col-span-1">
                  <span
                    className={cn(
                      'text-sm font-semibold',
                      c.sviScore >= 80
                        ? 'text-status-critical'
                        : c.sviScore >= 60
                        ? 'text-status-high'
                        : c.sviScore >= 40
                        ? 'text-status-moderate'
                        : 'text-status-low'
                    )}
                  >
                    {c.sviScore}
                  </span>
                </div>
                <div className="lg:col-span-1">
                  <span
                    className={cn(
                      'text-sm font-medium',
                      c.delayRiskPercentage >= 70
                        ? 'text-status-high'
                        : c.delayRiskPercentage >= 40
                        ? 'text-status-moderate'
                        : 'text-status-low'
                    )}
                  >
                    {formatPercentage(c.delayRiskPercentage)}
                  </span>
                </div>
                <div className="lg:col-span-1 text-xs text-text-secondary">{c.region}</div>
                <div className="lg:col-span-1 flex justify-end">
                  <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center hover:bg-brand-100 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="py-12 text-center text-text-secondary">
            <p className="text-sm">No cases match the selected filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
