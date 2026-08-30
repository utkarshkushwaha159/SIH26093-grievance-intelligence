'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';
import { StatusBadge, PriorityBadge, ModeBadge } from '@/components/ui/Badge';
import { allCases } from '@/data/cases';
import { formatRelativeTime } from '@/lib/utils';

export default function MyCasesPage() {
  const myCases = allCases.filter(c => c.citizenId === 'CIT-001');

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      <div className="container-medium">
        <h1 className="text-heading-1 text-text-primary mb-2">My Cases</h1>
        <p className="text-body text-text-secondary mb-8">Track the progress of your complaints.</p>

        {myCases.length > 0 ? (
          <div className="space-y-3">
            {myCases.map((c) => (
              <Link key={c.id} href={`/citizen/cases/${c.id}`}>
                <div className="bg-surface-white rounded-xl border border-border-light p-5 hover:shadow-sm transition-all group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-xs font-mono text-text-tertiary">{c.caseId}</span>
                        <StatusBadge status={c.status} />
                        <PriorityBadge priority={c.priority} />
                        <ModeBadge mode={c.reportingMode} />
                      </div>
                      <p className="text-sm font-medium text-text-primary">{c.title}</p>
                      <p className="text-xs text-text-tertiary mt-1.5">
                        {c.categoryLabel} • {c.location.region} • {formatRelativeTime(c.reportDate)}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-text-tertiary group-hover:text-brand-600 transition-colors flex-shrink-0 mt-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-surface-white rounded-xl border border-border-light p-12 text-center">
            <FileText className="w-8 h-8 text-text-tertiary mx-auto mb-3" />
            <p className="text-body text-text-secondary">No cases filed yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
