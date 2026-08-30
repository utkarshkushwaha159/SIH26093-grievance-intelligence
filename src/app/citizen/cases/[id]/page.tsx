'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft, FileText, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { StatusBadge, PriorityBadge, ModeBadge } from '@/components/ui/Badge';
import { CaseTimeline } from '@/components/ui/CaseTimeline';
import { getCaseById, goldenDemoCase } from '@/data/cases';
import { formatDate, formatTime } from '@/lib/utils';

export default function CaseTrackingPage() {
  const params = useParams();
  const c = getCaseById(params.id as string) || goldenDemoCase;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      <div className="container-medium">
        <div className="max-w-2xl mx-auto">
          {/* Back */}
          <Link href="/citizen/cases" className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to My Cases
          </Link>

          {/* Header */}
          <div className="bg-surface-white rounded-xl border border-border-light p-6 mb-6">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="font-mono text-sm text-text-tertiary">{c.caseId}</span>
              <StatusBadge status={c.status} />
              <PriorityBadge priority={c.priority} />
              <ModeBadge mode={c.reportingMode} />
            </div>
            <h1 className="text-heading-2 text-text-primary mb-2">{c.title}</h1>
            <p className="text-sm text-text-secondary">{c.categoryLabel} • {c.location.district}, {c.location.state}</p>
            {c.assignedOfficerName && (
              <p className="text-sm text-text-secondary mt-2">
                <span className="text-text-tertiary">Assigned to:</span> {c.assignedOfficerName} — {c.assignedDepartment}
              </p>
            )}
          </div>

          {/* Timeline */}
          <div className="bg-surface-white rounded-xl border border-border-light p-6 mb-6">
            <h2 className="text-sm font-semibold text-text-primary mb-6">Case Progress</h2>
            <CaseTimeline events={c.timeline} />
          </div>

          {/* Documents */}
          {c.documents.length > 0 && (
            <div className="bg-surface-white rounded-xl border border-border-light p-6 mb-6">
              <h2 className="text-sm font-semibold text-text-primary mb-4">Documents</h2>
              <div className="space-y-2">
                {c.documents.map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 py-2 px-3 bg-surface-primary rounded-lg">
                    <FileText className="w-4 h-4 text-text-tertiary" />
                    <span className="text-sm text-text-primary flex-1">{doc.name}</span>
                    <span className="text-xs text-text-tertiary">{formatDate(doc.date)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Communications */}
          {c.communications.length > 0 && (
            <div className="bg-surface-white rounded-xl border border-border-light p-6">
              <h2 className="text-sm font-semibold text-text-primary mb-4">Messages</h2>
              <div className="space-y-3">
                {c.communications.map((msg, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 flex-shrink-0">
                      <MessageSquare className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-text-primary">{msg.from}</span>
                        <span className="text-xs text-text-tertiary">{formatDate(msg.date)} • {formatTime(msg.date)}</span>
                      </div>
                      <p className="text-sm text-text-secondary mt-0.5">{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
