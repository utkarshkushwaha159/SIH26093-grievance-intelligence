'use client';

import React from 'react';
import Link from 'next/link';
import { Network, Brain, AlertTriangle, ArrowRight, ShieldCheck, Layers, FileText } from 'lucide-react';
import { goldenDemoCase, allCases } from '@/data/cases';
import { PriorityBadge, ModeBadge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';
import { AI_DISCLAIMER } from '@/lib/constants';

export default function OfficerIntelligencePage() {
  const highSVICases = allCases.filter((c) => c.svi.score >= 65);
  const clusteredCases = allCases.filter((c) => c.relatedCases.length > 0);

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
            <Network className="w-5 h-5" />
          </div>
          <span className="text-caption text-brand-700">CROSS-CASE INTELLIGENCE</span>
        </div>
        <h1 className="text-heading-1 text-text-primary mb-1">Pattern & Relationship Hub</h1>
        <p className="text-body text-text-secondary">
          AI-identified grievance clusters, multi-complainant patterns, and elevated vulnerability signals.
        </p>
      </div>

      {/* Hero Intelligence Card */}
      <div className="bg-surface-white rounded-2xl border border-border-light p-6 mb-8 shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-border-light">
          <div>
            <span className="px-2.5 py-1 bg-coral-50 text-coral-600 rounded-md text-xs font-semibold uppercase tracking-wider inline-block mb-2">
              Critical Cluster Detected
            </span>
            <h2 className="text-heading-2 text-text-primary mb-1">
              Central Delhi Harassment & Authority Misconduct Cluster
            </h2>
            <p className="text-sm text-text-secondary max-w-2xl">
              3 active grievances show 81%–91% semantic and factual similarity with common entity references
              and escalating threat timelines.
            </p>
          </div>
          <Link href={`/officer/cases/${goldenDemoCase.id}/graph`}>
            <button className="px-5 py-2.5 bg-brand-600 text-white rounded-lg text-sm font-semibold hover:bg-brand-700 transition-colors flex items-center gap-2 shadow-xs">
              <Network className="w-4 h-4" /> Open Relationship Graph
            </button>
          </Link>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 pt-6">
          <div className="p-4 bg-surface-primary rounded-xl">
            <span className="text-xs text-text-tertiary block mb-1">Primary Anchor Case</span>
            <p className="text-sm font-mono font-bold text-brand-700">{goldenDemoCase.caseId}</p>
            <p className="text-xs text-text-secondary mt-0.5">SVI Score: 82 (High)</p>
          </div>
          <div className="p-4 bg-surface-primary rounded-xl">
            <span className="text-xs text-text-tertiary block mb-1">Connected Cases</span>
            <p className="text-sm font-bold text-text-primary">3 Historical / Active</p>
            <p className="text-xs text-text-secondary mt-0.5">NHAA-00381, NHAA-00342, NHAA-00291</p>
          </div>
          <div className="p-4 bg-surface-primary rounded-xl">
            <span className="text-xs text-text-tertiary block mb-1">Shared Factors</span>
            <p className="text-sm font-bold text-text-primary">Entity + Geographic</p>
            <p className="text-xs text-text-secondary mt-0.5">Central Delhi Municipal Jurisdiction</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* High SVI Queue */}
        <div className="bg-surface-white rounded-xl border border-border-light p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-coral-500" />
              <h3 className="text-heading-3 text-text-primary">Elevated Vulnerability (SVI ≥ 65)</h3>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 bg-coral-50 text-coral-600 rounded">
              {highSVICases.length} Cases
            </span>
          </div>
          <div className="space-y-3">
            {highSVICases.map((c) => (
              <Link key={c.id} href={`/officer/cases/${c.id}`}>
                <div className="p-4 bg-surface-primary hover:bg-surface-secondary rounded-lg transition-colors border border-border-light/60 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs text-text-tertiary font-bold">{c.caseId}</span>
                      <PriorityBadge priority={c.priority} />
                      <ModeBadge mode={c.reportingMode} />
                    </div>
                    <p className="text-sm font-medium text-text-primary truncate">{c.title}</p>
                    <p className="text-xs text-text-tertiary mt-0.5">{c.location.region} • {c.categoryLabel}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-sm font-bold text-coral-600 block">SVI {c.svi.score}</span>
                    <span className="text-xs text-text-tertiary">Urgency: {c.urgency}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Multi-Case Relationship Clusters */}
        <div className="bg-surface-white rounded-xl border border-border-light p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-sky-500" />
              <h3 className="text-heading-3 text-text-primary">Cross-Linked Grievances</h3>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 bg-sky-50 text-sky-600 rounded">
              {clusteredCases.length} Anchor Cases
            </span>
          </div>
          <div className="space-y-3">
            {clusteredCases.map((c) => (
              <div key={c.id} className="p-4 bg-surface-primary rounded-lg border border-border-light/60">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="font-mono text-xs font-bold text-text-tertiary">{c.caseId}</span>
                    <h4 className="text-sm font-semibold text-text-primary">{c.title}</h4>
                  </div>
                  <Link href={`/officer/cases/${c.id}/graph`}>
                    <span className="text-xs text-brand-600 hover:text-brand-700 font-semibold flex items-center gap-1">
                      Graph <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {c.relatedCases.map((rc) => (
                    <span key={rc.id} className="px-2 py-0.5 bg-surface-white border border-border-light text-xs font-medium text-text-secondary rounded">
                      🔗 {rc.caseId} ({rc.similarity}% match)
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-brand-50/50 rounded-xl border border-brand-100 p-4 text-center">
        <p className="text-xs text-brand-800 font-medium">
          {AI_DISCLAIMER} — All cluster linkages are generated based on semantic NLP and geo-temporal proximity models.
        </p>
      </div>
    </div>
  );
}
