'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Edit3, ArrowRight, FileText, MapPin, Calendar, Shield, Brain, Link2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StatusBadge, PriorityBadge, ModeBadge } from '@/components/ui/Badge';
import { SVIIndicator } from '@/components/ui/SVIIndicator';
import { goldenDemoCase } from '@/data/cases';
import { formatDate } from '@/lib/utils';
import { AI_DISCLAIMER } from '@/lib/constants';

export default function CasePreviewPage() {
  const router = useRouter();
  const c = goldenDemoCase;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 2000));
    router.push('/citizen/report/submitted');
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      <div className="container-medium">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-14 h-14 rounded-full bg-brand-50 flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7 text-brand-600" />
            </div>
            <h1 className="text-heading-1 text-text-primary mb-2">We&rsquo;ve understood your report.</h1>
            <p className="text-body text-text-secondary">Please review the details before submitting.</p>
          </div>

          {/* Case Details */}
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="bg-surface-white rounded-xl border border-border-light p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-text-primary">Case Details</h2>
                <span className="font-mono text-xs text-text-tertiary">{c.caseId}</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <DetailRow icon={<FileText className="w-4 h-4" />} label="Category" value={c.categoryLabel} />
                <DetailRow icon={<Calendar className="w-4 h-4" />} label="Incident Date" value={formatDate(c.incidentDate)} />
                <DetailRow icon={<MapPin className="w-4 h-4" />} label="Location" value={`${c.location.district}, ${c.location.state}`} />
                <DetailRow icon={<Shield className="w-4 h-4" />} label="Reporting Mode" value={c.reportingMode === 'voice' ? 'Voice Report' : 'Text Report'} />
              </div>
              <div className="mt-4 pt-4 border-t border-border-light">
                <p className="text-xs text-text-tertiary mb-1">Incident Description</p>
                <p className="text-sm text-text-secondary leading-relaxed">{c.description}</p>
              </div>
            </div>

            {/* AI Assessment */}
            <div className="bg-surface-white rounded-xl border border-border-light p-6">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-4 h-4 text-brand-600" />
                <h2 className="text-sm font-semibold text-text-primary">AI Assessment</h2>
              </div>
              <div className="grid sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-xs text-text-tertiary mb-1">Priority</p>
                  <PriorityBadge priority={c.priority} />
                </div>
                <div>
                  <p className="text-xs text-text-tertiary mb-1">Urgency</p>
                  <PriorityBadge priority={c.urgency} />
                </div>
                <div>
                  <SVIIndicator score={c.svi.score} size="sm" />
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border-light">
                <p className="text-xs text-text-tertiary mb-2">Key Facts</p>
                <ul className="space-y-1.5">
                  {c.aiBrief.keyFacts.map((fact, i) => (
                    <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-1.5 flex-shrink-0" />
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-text-tertiary mt-4">{AI_DISCLAIMER}</p>
            </div>

            {/* AI Case Brief */}
            <div className="bg-brand-50 rounded-xl border border-brand-100 p-6">
              <h2 className="text-sm font-semibold text-brand-700 mb-2">AI Case Brief</h2>
              <p className="text-sm text-brand-800 leading-relaxed">{c.aiBrief.summary}</p>
              <div className="mt-4">
                <p className="text-xs text-brand-600 font-medium mb-1">Suggested Authority</p>
                <p className="text-sm text-brand-800">{c.aiBrief.suggestedAuthority}</p>
              </div>
            </div>

            {/* Related Cases Preview */}
            {c.relatedCases.length > 0 && (
              <div className="bg-surface-white rounded-xl border border-border-light p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Link2 className="w-4 h-4 text-sky-500" />
                  <h2 className="text-sm font-semibold text-text-primary">
                    {c.relatedCases.length} related cases found
                  </h2>
                </div>
                <div className="space-y-2">
                  {c.relatedCases.slice(0, 3).map((rc) => (
                    <div key={rc.id} className="flex items-center justify-between py-2 px-3 bg-surface-primary rounded-lg">
                      <div>
                        <span className="text-xs font-mono text-text-tertiary">{rc.caseId}</span>
                        <span className="text-xs text-brand-600 ml-2">{rc.similarity}% similar</span>
                      </div>
                      <span className="text-xs text-text-tertiary">{rc.sharedFactors[0]}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Button
              onClick={handleSubmit}
              isLoading={isSubmitting}
              size="lg"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
              fullWidth
            >
              Confirm &amp; Submit
            </Button>
            <Button variant="secondary" size="lg" fullWidth onClick={() => router.back()}>
              <Edit3 className="w-4 h-4 mr-2" /> Edit Details
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="text-text-tertiary mt-0.5">{icon}</div>
      <div>
        <p className="text-xs text-text-tertiary">{label}</p>
        <p className="text-sm font-medium text-text-primary">{value}</p>
      </div>
    </div>
  );
}
