'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Network, Link2, ExternalLink, Calendar, MapPin } from 'lucide-react';
import { PriorityBadge, StatusBadge } from '@/components/ui/Badge';
import { getCaseById, goldenDemoCase, historicalCases } from '@/data/cases';
import { formatDate } from '@/lib/utils';
import { AI_DISCLAIMER } from '@/lib/constants';

export default function RelatedCasesDeepDivePage() {
  const params = useParams();
  const c = getCaseById(params.id as string) || goldenDemoCase;

  return (
    <div>
      <Link
        href={`/officer/cases/${c.id}`}
        className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary mb-5"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Case Intelligence
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-sm text-brand-700 font-bold">{c.caseId}</span>
            <span className="text-caption text-text-tertiary">HISTORICAL CORRELATIONS</span>
          </div>
          <h1 className="text-heading-1 text-text-primary">Related Case Intelligence</h1>
        </div>
        <Link href={`/officer/cases/${c.id}/graph`}>
          <button className="px-4 py-2 bg-brand-50 text-brand-700 border border-brand-200 rounded-lg text-sm font-semibold hover:bg-brand-100 transition-colors flex items-center gap-2">
            <Network className="w-4 h-4" /> View Node Graph
          </button>
        </Link>
      </div>

      <div className="space-y-4 mb-8">
        {c.relatedCases.map((rc) => (
          <div key={rc.id} className="bg-surface-white rounded-xl border border-border-light p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-border-light">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-mono text-base font-bold text-text-primary">{rc.caseId}</span>
                  <PriorityBadge priority={rc.priority} />
                  <StatusBadge status={rc.status} />
                </div>
                <p className="text-sm text-text-secondary mt-1">{rc.summary}</p>
              </div>
              <div className="text-right flex-shrink-0 bg-brand-50 px-3 py-1.5 rounded-lg">
                <span className="text-xs text-brand-700 font-medium block">Semantic Match</span>
                <span className="text-lg font-bold text-brand-700">{rc.similarity}%</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div>
                <span className="text-xs font-semibold text-text-tertiary block mb-2">SHARED PATTERN FACTORS</span>
                <div className="flex flex-wrap gap-2">
                  {rc.sharedFactors.map((factor, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-sky-50 text-sky-700 border border-sky-100 rounded-md text-xs font-medium">
                      ✓ {factor}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-text-tertiary block mb-2">METADATA</span>
                <div className="space-y-1 text-xs text-text-secondary">
                  <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-text-tertiary" /> Reported: {formatDate(rc.date)}</p>
                  <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-text-tertiary" /> Region: {rc.region}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-surface-white rounded-xl border border-border-light p-6 text-center">
        <p className="text-xs text-text-tertiary max-w-xl mx-auto">
          {AI_DISCLAIMER} — Historical correlations are calculated using vectorized embeddings across complaint descriptions, authority entity tags, and localized incident dates.
        </p>
      </div>
    </div>
  );
}
