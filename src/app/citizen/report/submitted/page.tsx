'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Home, Copy } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { goldenDemoCase } from '@/data/cases';

export default function CaseSubmittedPage() {
  const c = goldenDemoCase;
  const [copied, setCopied] = React.useState(false);

  const copyId = () => {
    navigator.clipboard?.writeText(c.caseId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-12 pb-24 md:pb-12">
      <div className="container-narrow">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-sage-50 flex items-center justify-center mx-auto mb-6 animate-fade-in-scale">
            <CheckCircle2 className="w-10 h-10 text-sage-500" />
          </div>

          <h1 className="text-heading-1 text-text-primary mb-3 animate-fade-in">
            Your complaint has been submitted.
          </h1>

          <p className="text-body text-text-secondary mb-8 animate-fade-in">
            Your case has been received and is being processed. You can track its progress at any time.
          </p>

          {/* Case ID */}
          <div className="bg-surface-white rounded-xl border border-border-light p-6 mb-8 animate-slide-in-up">
            <p className="text-caption text-text-tertiary mb-2">YOUR CASE ID</p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl font-bold font-mono text-brand-700">{c.caseId}</span>
              <button
                onClick={copyId}
                className="p-2 text-text-tertiary hover:text-brand-600 transition-colors rounded-lg hover:bg-brand-50"
                title="Copy case ID"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
            {copied && <p className="text-xs text-sage-500 mt-2">Copied to clipboard</p>}
            <p className="text-xs text-text-tertiary mt-3">
              Save this ID to track your case progress.
            </p>
          </div>

          {/* What happens next */}
          <div className="bg-surface-white rounded-xl border border-border-light p-6 mb-8 text-left animate-slide-in-up" style={{ animationDelay: '100ms' }}>
            <h2 className="text-sm font-semibold text-text-primary mb-3">What happens next</h2>
            <ol className="space-y-3">
              {[
                'AI assessment is being completed',
                'Your case will be assigned to the appropriate authority',
                'An officer will review your case',
                'You will receive updates as progress is made',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                  <span className="w-5 h-5 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <Link href={`/citizen/cases/${c.id}`}>
              <Button fullWidth size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                Track Your Case
              </Button>
            </Link>
            <Link href="/citizen">
              <Button variant="ghost" fullWidth size="lg" icon={<Home className="w-4 h-4" />}>
                Go Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
