'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, Brain, AlertTriangle, Clock, Network, FileText,
  ChevronRight, Shield, MessageSquare, CheckCircle, ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StatusBadge, PriorityBadge, ModeBadge } from '@/components/ui/Badge';
import { SVIIndicator, UrgencyIndicator } from '@/components/ui/SVIIndicator';
import { CaseTimeline } from '@/components/ui/CaseTimeline';
import { Toast } from '@/components/ui/MetricCard';
import { getCaseById, goldenDemoCase } from '@/data/cases';
import { formatDate, cn } from '@/lib/utils';
import { AI_DISCLAIMER, OFFICER_DECISION_LABEL, PROTOTYPE_LABEL } from '@/lib/constants';

/* ============================================
   CASE INTELLIGENCE PAGE
   The most important officer dashboard page.
   Three-column layout: Case Info | AI Brief | Intelligence
   ============================================ */

export default function CaseIntelligencePage() {
  const params = useParams();
  const c = getCaseById(params.id as string) || goldenDemoCase;
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'info' } | null>(null);
  const [actionTaken, setActionTaken] = useState<string | null>(null);

  const handleAction = (action: string) => {
    setActionTaken(action);
    setToast({ msg: `Action "${action}" has been recorded.`, type: 'success' });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div>
      {/* Back */}
      <Link href="/officer/queue" className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary mb-5">
        <ArrowLeft className="w-4 h-4" /> Back to Queue
      </Link>

      {/* Case Header */}
      <div className="bg-surface-white rounded-xl border border-border-light p-5 mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="font-mono text-sm font-semibold text-text-primary">{c.caseId}</span>
          <PriorityBadge priority={c.priority} />
          <StatusBadge status={c.status} />
          <ModeBadge mode={c.reportingMode} />
          {c.isConfidential && (
            <span className="px-2 py-0.5 bg-amber-50 text-amber-600 text-xs font-medium rounded">Confidential</span>
          )}
        </div>
        <h1 className="text-heading-2 text-text-primary mb-1">{c.title}</h1>
        <p className="text-sm text-text-secondary">
          {c.categoryLabel} • {c.location.district}, {c.location.state} • Reported {formatDate(c.reportDate)}
        </p>
      </div>

      {/* Three Column Layout */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* ---- LEFT: Case Info ---- */}
        <div className="space-y-5">
          {/* Description */}
          <div className="bg-surface-white rounded-xl border border-border-light p-5">
            <h2 className="text-caption text-text-tertiary mb-3">CASE DETAILS</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">{c.description}</p>
            {c.transcript && (
              <div className="bg-surface-primary rounded-lg p-4">
                <p className="text-xs text-text-tertiary mb-1">Original Transcript ({c.language})</p>
                <p className="text-sm text-text-primary leading-relaxed" style={{ fontFamily: 'var(--font-hindi)' }}>
                  {c.transcript}
                </p>
              </div>
            )}
          </div>

          {/* Assessment Scores */}
          <div className="bg-surface-white rounded-xl border border-border-light p-5">
            <h2 className="text-caption text-text-tertiary mb-4">ASSESSMENT</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-text-tertiary mb-1">Priority</p>
                <PriorityBadge priority={c.priority} />
              </div>
              <div>
                <p className="text-xs text-text-tertiary mb-1">Urgency</p>
                <UrgencyIndicator level={c.urgency} />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border-light flex justify-center">
              <SVIIndicator score={c.svi.score} size="lg" showDisclaimer />
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-surface-white rounded-xl border border-border-light p-5">
            <h2 className="text-caption text-text-tertiary mb-4">TIMELINE</h2>
            <CaseTimeline events={c.timeline} />
          </div>
        </div>

        {/* ---- CENTER: AI Brief ---- */}
        <div className="space-y-5">
          {/* AI Case Brief */}
          <div className="bg-brand-50 rounded-xl border border-brand-100 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Brain className="w-4 h-4 text-brand-600" />
              <h2 className="text-caption text-brand-700">AI CASE BRIEF</h2>
            </div>
            <p className="text-sm text-brand-800 leading-relaxed mb-4">{c.aiBrief.summary}</p>

            <div className="mb-4">
              <p className="text-xs font-semibold text-brand-700 mb-2">Key Facts</p>
              <ul className="space-y-1.5">
                {c.aiBrief.keyFacts.map((fact, i) => (
                  <li key={i} className="text-sm text-brand-700 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-1.5 flex-shrink-0" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <p className="text-xs font-semibold text-brand-700 mb-1">Suggested Authority</p>
              <p className="text-sm text-brand-800">{c.aiBrief.suggestedAuthority}</p>
            </div>

            <p className="text-xs text-brand-500">{c.aiBrief.disclaimer}</p>
          </div>

          {/* Why This Case Was Flagged */}
          <div className="bg-surface-white rounded-xl border border-border-light p-5">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-coral-500" />
              <h2 className="text-caption text-text-tertiary">WHY THIS CASE WAS FLAGGED</h2>
            </div>
            <ul className="space-y-2">
              {c.aiBrief.whyFlagged.map((reason, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <div className="w-1.5 h-1.5 rounded-full bg-coral-400 mt-1.5 flex-shrink-0" />
                  {reason}
                </li>
              ))}
            </ul>
          </div>

          {/* Explainable Priority ⭐ */}
          <div className="bg-surface-white rounded-xl border border-border-light p-5">
            <h2 className="text-caption text-text-tertiary mb-1">WHY IS THIS CASE HIGH PRIORITY?</h2>
            <p className="text-xs text-text-tertiary mb-4">{PROTOTYPE_LABEL}</p>

            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl font-bold text-text-primary">{c.explainablePriority.totalScore}</span>
              <span className="text-sm text-text-secondary">/ 100</span>
            </div>

            <div className="space-y-3">
              {c.explainablePriority.factors.map((factor, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-text-secondary">{factor.name}</span>
                    <span className="text-sm font-semibold text-text-primary">+{factor.score}</span>
                  </div>
                  <div className="w-full h-2 bg-surface-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-500 rounded-full transition-all duration-700"
                      style={{ width: `${(factor.score / factor.maxScore) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-text-tertiary mt-0.5">{factor.description}</p>
                </div>
              ))}
            </div>

            <p className="text-xs text-text-tertiary mt-4">{c.explainablePriority.disclaimer}</p>
          </div>
        </div>

        {/* ---- RIGHT: Intelligence Panel ---- */}
        <div className="space-y-5">
          {/* Related Cases */}
          <div className="bg-surface-white rounded-xl border border-border-light p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-sky-500" />
                <h2 className="text-caption text-text-tertiary">RELATED CASES</h2>
              </div>
              {c.relatedCases.length > 0 && (
                <Link
                  href={`/officer/cases/${c.id}/graph`}
                  className="text-xs text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1"
                >
                  View Graph <ExternalLink className="w-3 h-3" />
                </Link>
              )}
            </div>

            {c.relatedCases.length > 0 ? (
              <div className="space-y-3">
                {c.relatedCases.map((rc) => (
                  <div key={rc.id} className="bg-surface-primary rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-xs text-text-tertiary">{rc.caseId}</span>
                      <span className="text-xs font-semibold text-brand-600">{rc.similarity}% similar</span>
                    </div>
                    <p className="text-sm text-text-secondary mb-2">{rc.summary}</p>
                    <div className="flex flex-wrap gap-1">
                      {rc.sharedFactors.map((f, i) => (
                        <span key={i} className="px-2 py-0.5 bg-sky-50 text-sky-600 text-xs rounded">{f}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-tertiary text-center py-4">No related cases found</p>
            )}
          </div>

          {/* Delay Risk */}
          <div className="bg-surface-white rounded-xl border border-border-light p-5">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-amber-500" />
              <h2 className="text-caption text-text-tertiary">POTENTIAL DELAY RISK</h2>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <span className={cn(
                'text-3xl font-bold',
                c.delayRisk.percentage >= 70 ? 'text-status-high' :
                c.delayRisk.percentage >= 40 ? 'text-status-moderate' : 'text-status-low',
              )}>
                {c.delayRisk.percentage}%
              </span>
            </div>

            <div className="mb-4">
              <p className="text-xs font-semibold text-text-primary mb-2">Contributing factors</p>
              <ul className="space-y-1.5">
                {c.delayRisk.contributingFactors.map((f, i) => (
                  <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-text-primary mb-2">Possible interventions</p>
              <ul className="space-y-1.5">
                {c.delayRisk.possibleInterventions.map((f, i) => (
                  <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                    <ChevronRight className="w-3 h-3 text-brand-500 mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-text-tertiary mt-4">{c.delayRisk.disclaimer}</p>
          </div>

          {/* AI Suggested Actions */}
          <div className="bg-surface-white rounded-xl border border-border-light p-5">
            <h2 className="text-caption text-text-tertiary mb-3">AI SUGGESTED ACTIONS</h2>
            <div className="space-y-2 mb-4">
              {c.aiBrief.suggestedActions.map((action, i) => (
                <button
                  key={i}
                  onClick={() => handleAction(action)}
                  disabled={actionTaken === action}
                  className={cn(
                    'w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors',
                    actionTaken === action
                      ? 'bg-sage-50 border-sage-200 text-sage-600'
                      : 'bg-surface-primary border-border-light hover:border-brand-300 hover:bg-brand-50 text-text-secondary',
                  )}
                >
                  <div className="flex items-center gap-2">
                    {actionTaken === action ? (
                      <CheckCircle className="w-4 h-4 text-sage-500" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-brand-500" />
                    )}
                    {action}
                  </div>
                </button>
              ))}
            </div>
            <p className="text-xs text-text-tertiary">{OFFICER_DECISION_LABEL}</p>
          </div>

          {/* Quick Actions */}
          <div className="bg-surface-white rounded-xl border border-border-light p-5">
            <h2 className="text-caption text-text-tertiary mb-3">OFFICER ACTIONS</h2>
            <div className="grid grid-cols-2 gap-2">
              {['Assign', 'Reassign', 'Request Info', 'Add Note', 'Update Status', 'Resolve'].map((action) => (
                <Button key={action} variant="secondary" size="sm" fullWidth onClick={() => handleAction(action)}>
                  {action}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <Toast message={toast.msg} type={toast.type} isVisible={!!toast} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
