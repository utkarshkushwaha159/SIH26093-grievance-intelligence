'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, UserCheck, Send, AlertTriangle, FileText, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/MetricCard';
import { getCaseById, goldenDemoCase } from '@/data/cases';
import { officers } from '@/data/officers';
import { OFFICER_DECISION_LABEL } from '@/lib/constants';

export default function CaseActionPanelPage() {
  const params = useParams();
  const router = useRouter();
  const c = getCaseById(params.id as string) || goldenDemoCase;

  const [selectedAction, setSelectedAction] = useState<string>('assign_supervisor');
  const [selectedOfficer, setSelectedOfficer] = useState<string>(officers[0].id);
  const [noteText, setNoteText] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'info' } | null>(null);

  const handleSubmitAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsSubmitting(false);
    setToast({ msg: `Action submitted successfully for ${c.caseId}.`, type: 'success' });
    setTimeout(() => {
      router.push(`/officer/cases/${c.id}`);
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Link
        href={`/officer/cases/${c.id}`}
        className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary mb-5"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Case Intelligence
      </Link>

      <div className="mb-6">
        <span className="font-mono text-xs text-text-tertiary font-bold">{c.caseId}</span>
        <h1 className="text-heading-1 text-text-primary">Authorized Case Action Panel</h1>
        <p className="text-body text-text-secondary">
          Execute formal administrative interventions, departmental reassignments, or case resolution.
        </p>
      </div>

      <form onSubmit={handleSubmitAction} className="space-y-6">
        {/* Action Type Selection */}
        <div className="bg-surface-white rounded-xl border border-border-light p-6">
          <h2 className="text-sm font-semibold text-text-primary mb-4">Select Administrative Action</h2>
          <div className="space-y-3">
            {[
              {
                id: 'assign_supervisor',
                title: 'Escalate to Senior Supervisor / Vigilance Division',
                desc: 'Recommended by AI due to high threat and repeated complaint indicators.',
                recommended: true,
              },
              {
                id: 'request_info',
                title: 'Request Missing Information / Witness Verification',
                desc: 'Dispatch structured notification to complainant for supplemental documentation.',
              },
              {
                id: 'reassign',
                title: 'Reassign to Different Officer or Specialized Cell',
                desc: 'Transfer case ownership to balance division workload or address jurisdictional overlap.',
              },
              {
                id: 'mark_resolved',
                title: 'Mark Case as Formally Resolved with Audit Memo',
                desc: 'Closes grievance and dispatches resolution confirmation to the citizen.',
              },
            ].map((action) => (
              <label
                key={action.id}
                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedAction === action.id
                    ? 'border-brand-500 bg-brand-50/40 ring-1 ring-brand-400'
                    : 'border-border-light hover:border-brand-200'
                }`}
              >
                <input
                  type="radio"
                  name="action"
                  value={action.id}
                  checked={selectedAction === action.id}
                  onChange={(e) => setSelectedAction(e.target.value)}
                  className="mt-1 text-brand-600 focus:ring-brand-500"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-text-primary">{action.title}</span>
                    {action.recommended && (
                      <span className="px-2 py-0.5 bg-brand-100 text-brand-700 text-xs font-semibold rounded">
                        AI Recommended
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-text-secondary mt-0.5">{action.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Reassignment Target if selected */}
        {selectedAction === 'reassign' && (
          <div className="bg-surface-white rounded-xl border border-border-light p-6 animate-fade-in">
            <h2 className="text-sm font-semibold text-text-primary mb-3">Select Target Officer / Division</h2>
            <select
              value={selectedOfficer}
              onChange={(e) => setSelectedOfficer(e.target.value)}
              className="w-full px-3 py-2.5 bg-surface-primary border border-border-light rounded-lg text-sm text-text-secondary focus:outline-none focus:border-brand-500"
            >
              {officers.map((off) => (
                <option key={off.id} value={off.id}>
                  {off.name} — {off.designation} ({off.department})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Action Justification / Note */}
        <div className="bg-surface-white rounded-xl border border-border-light p-6">
          <h2 className="text-sm font-semibold text-text-primary mb-1">Official Decision Memo / Case Note</h2>
          <p className="text-xs text-text-tertiary mb-3">
            This justification is logged in the permanent audit trail with your digital officer badge.
          </p>
          <textarea
            rows={4}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Enter reason for intervention, instructions for subordinate officers, or citizen feedback summary..."
            className="w-full px-4 py-3 bg-surface-primary border border-border-light rounded-xl text-sm focus:outline-none focus:border-brand-500 resize-none"
            required
          />
        </div>

        <div className="bg-brand-50 rounded-xl border border-brand-100 p-4">
          <p className="text-xs text-brand-800 text-center font-medium">
            {OFFICER_DECISION_LABEL} You are acting with authorized constitutional jurisdiction.
          </p>
        </div>

        <div className="flex gap-3">
          <Button type="submit" size="lg" isLoading={isSubmitting} icon={<Send className="w-4 h-4" />}>
            Execute & Log Action
          </Button>
          <Link href={`/officer/cases/${c.id}`}>
            <Button variant="secondary" size="lg" type="button">
              Cancel
            </Button>
          </Link>
        </div>
      </form>

      {toast && <Toast message={toast.msg} type={toast.type} isVisible={!!toast} onClose={() => setToast(null)} />}
    </div>
  );
}
