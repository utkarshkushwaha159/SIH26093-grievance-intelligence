'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, Shield, Eye, Download } from 'lucide-react';
import { PriorityBadge, StatusBadge, ModeBadge } from '@/components/ui/Badge';
import { getCaseListItems, allCases } from '@/data/cases';
import { formatRelativeTime, formatPercentage, cn } from '@/lib/utils';
import { COMPLAINT_CATEGORIES, REGIONS } from '@/lib/constants';

export default function AdminCasesDirectoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');

  const caseItems = getCaseListItems();

  const filtered = caseItems.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.region.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || c.category === selectedCategory;
    const matchesReg = selectedRegion === 'all' || c.region === selectedRegion;
    const matchesPri = selectedPriority === 'all' || c.priority === selectedPriority;
    return matchesSearch && matchesCat && matchesReg && matchesPri;
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-heading-1 text-text-primary mb-1">National Case Oversight Registry</h1>
          <p className="text-body text-text-secondary">
            System-level audit and compliance view across all jurisdictions.
          </p>
        </div>
        <button
          onClick={() => alert('Exporting pseudonymized CSV compliance report...')}
          className="px-4 py-2.5 bg-surface-white border border-border-light rounded-lg text-sm font-semibold text-text-primary hover:bg-surface-secondary transition-colors flex items-center gap-2 shadow-xs self-start"
        >
          <Download className="w-4 h-4 text-text-tertiary" /> Export Compliance Log (CSV)
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-surface-white rounded-xl border border-border-light p-4 mb-6 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Case ID or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-surface-primary border border-border-light rounded-lg text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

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
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface-white rounded-xl border border-border-light overflow-hidden shadow-xs">
        <div className="hidden lg:grid grid-cols-12 gap-4 px-5 py-3 border-b border-border-light text-caption text-text-tertiary bg-surface-primary">
          <div className="col-span-2">Case ID</div>
          <div className="col-span-4">Category & Title</div>
          <div className="col-span-2">Assigned Officer / Region</div>
          <div className="col-span-1">Priority</div>
          <div className="col-span-1">Status</div>
          <div className="col-span-1">SVI</div>
          <div className="col-span-1 text-right">Privacy</div>
        </div>

        {filtered.map((c) => (
          <div
            key={c.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-4 px-5 py-4 border-b border-border-light last:border-b-0 hover:bg-surface-primary transition-colors items-center"
          >
            <div className="lg:col-span-2 flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-text-primary">{c.caseId}</span>
              <ModeBadge mode={c.reportingMode} />
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-text-primary truncate">{c.title}</p>
              <p className="text-xs text-text-tertiary">{c.categoryLabel}</p>
            </div>
            <div className="lg:col-span-2">
              <p className="text-xs font-medium text-text-primary">{c.assignedOfficerName || 'Awaiting Routing'}</p>
              <p className="text-xs text-text-tertiary">{c.region}</p>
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
            <div className="lg:col-span-1 flex justify-end">
              {c.isConfidential ? (
                <span className="px-2 py-0.5 bg-amber-50 text-amber-600 text-xs font-medium rounded flex items-center gap-1">
                  <Shield className="w-3 h-3" /> Silent
                </span>
              ) : (
                <span className="text-xs text-text-tertiary">Standard</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
