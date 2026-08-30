'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldAlert, X, ArrowRight, AlertTriangle, ChevronRight, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { QuickExitButton } from '@/components/ui/MetricCard';
import { cn } from '@/lib/utils';
import { SILENT_MODE_DISCLAIMER, COMPLAINT_CATEGORIES } from '@/lib/constants';

/* ============================================
   SILENT DISTRESS MODE ⭐
   Core differentiator. Visually distinct.
   Discreet, minimal, tap-based.
   ============================================ */

type SilentStep = 'intro' | 'safety' | 'category' | 'urgency' | 'detail' | 'review';

export default function SilentDistressModePage() {
  const router = useRouter();
  const [step, setStep] = useState<SilentStep>('intro');
  const [safetyStatus, setSafetyStatus] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [urgencyLevel, setUrgencyLevel] = useState<string | null>(null);
  const [additionalText, setAdditionalText] = useState('');
  const [isActivated, setIsActivated] = useState(false);

  if (!isActivated) {
    return <SilentModeIntro onActivate={() => { setIsActivated(true); setStep('safety'); }} />;
  }

  return (
    <div className="min-h-screen silent-mode fixed inset-0 z-50 flex flex-col">
      <QuickExitButton />

      {/* Progress */}
      <div className="px-4 pt-16 pb-4">
        <div className="max-w-md mx-auto flex gap-1.5">
          {['safety', 'category', 'urgency', 'detail', 'review'].map((s, i) => (
            <div key={s} className={cn(
              'h-1 flex-1 rounded-full transition-colors',
              ['safety', 'category', 'urgency', 'detail', 'review'].indexOf(step) >= i
                ? 'bg-text-primary' : 'bg-border-light',
            )} />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 pb-8">
        <div className="w-full max-w-md">
          {/* Step: Safety */}
          {step === 'safety' && (
            <div className="animate-fade-in">
              <p className="text-sm text-text-secondary text-center mb-8">Choose what you need.</p>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { label: 'I AM SAFE', value: 'safe', style: 'border-sage-200 hover:border-sage-400 hover:bg-sage-50' },
                  { label: 'I FEEL UNSAFE', value: 'unsafe', style: 'border-amber-200 hover:border-amber-400 hover:bg-amber-50' },
                  { label: 'I NEED HELP', value: 'need_help', style: 'border-coral-200 hover:border-coral-400 hover:bg-coral-50' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => { setSafetyStatus(option.value); setStep('category'); }}
                    className={cn(
                      'silent-card px-6 py-5 text-center text-sm font-semibold text-text-primary transition-all',
                      option.style,
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step: Category */}
          {step === 'category' && (
            <div className="animate-fade-in">
              <p className="text-sm text-text-secondary text-center mb-6">What is this about?</p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: 'Harassment', value: 'harassment' },
                  { label: 'Violence', value: 'domestic_violence' },
                  { label: 'Threats', value: 'threats' },
                  { label: 'Corruption', value: 'corruption' },
                  { label: 'Workplace', value: 'workplace' },
                  { label: 'Other', value: 'other' },
                ].map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => { setCategory(cat.value); setStep('urgency'); }}
                    className="silent-card px-4 py-4 text-center text-sm font-medium text-text-primary hover:border-brand-300 transition-all"
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step: Urgency */}
          {step === 'urgency' && (
            <div className="animate-fade-in">
              <p className="text-sm text-text-secondary text-center mb-6">How urgent is this?</p>
              <div className="space-y-3">
                {[
                  { label: 'Can wait', value: 'low', desc: 'Not time-sensitive' },
                  { label: 'Somewhat urgent', value: 'moderate', desc: 'Should be addressed soon' },
                  { label: 'Very urgent', value: 'high', desc: 'Needs quick attention' },
                  { label: 'Immediate', value: 'critical', desc: 'Cannot wait' },
                ].map((u) => (
                  <button
                    key={u.value}
                    onClick={() => { setUrgencyLevel(u.value); setStep('detail'); }}
                    className="silent-card w-full px-5 py-4 text-left hover:border-brand-300 transition-all"
                  >
                    <span className="text-sm font-semibold text-text-primary">{u.label}</span>
                    <span className="text-xs text-text-tertiary ml-2">{u.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step: Additional (optional short text) */}
          {step === 'detail' && (
            <div className="animate-fade-in">
              <p className="text-sm text-text-secondary text-center mb-6">
                Anything else? <span className="text-text-tertiary">(optional)</span>
              </p>
              <textarea
                value={additionalText}
                onChange={(e) => setAdditionalText(e.target.value)}
                placeholder="Short text only if safe to type..."
                rows={3}
                className="w-full px-4 py-3 bg-white border border-border-light rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-brand-500 resize-none mb-4"
              />
              <div className="flex gap-2">
                <Button variant="secondary" fullWidth onClick={() => setStep('review')}>
                  Skip
                </Button>
                <Button fullWidth onClick={() => setStep('review')}>
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step: Review */}
          {step === 'review' && (
            <div className="animate-fade-in">
              <p className="text-sm text-text-secondary text-center mb-6">Review your report</p>
              <div className="silent-card p-5 space-y-3 mb-6">
                <ReviewRow label="Safety status" value={safetyStatus?.replace('_', ' ').toUpperCase() || '—'} />
                <ReviewRow label="Category" value={category?.replace('_', ' ') || '—'} />
                <ReviewRow label="Urgency" value={urgencyLevel || '—'} />
                {additionalText && <ReviewRow label="Details" value={additionalText} />}
                <ReviewRow label="Reporting mode" value="Silent / Discreet" />
              </div>

              <div className="space-y-2">
                <Button fullWidth onClick={() => router.push('/citizen/report/preview')}>
                  Submit Report
                </Button>
                <Button variant="ghost" fullWidth onClick={() => setStep('safety')}>
                  Start over
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-4 text-center">
        <p className="text-xs text-text-tertiary leading-tight">
          {SILENT_MODE_DISCLAIMER}
        </p>
      </div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-start gap-4">
      <span className="text-xs text-text-tertiary">{label}</span>
      <span className="text-sm font-medium text-text-primary text-right capitalize">{value}</span>
    </div>
  );
}

function SilentModeIntro({ onActivate }: { onActivate: () => void }) {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      <div className="container-narrow">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-5">
              <ShieldAlert className="w-7 h-7 text-amber-600" />
            </div>
            <h1 className="text-heading-1 text-text-primary mb-3">Silent Distress Mode</h1>
            <p className="text-body-lg text-text-secondary">
              For situations where openly reporting may not be safe.
            </p>
          </div>

          <div className="bg-surface-white rounded-xl border border-border-light p-6 mb-6 space-y-4">
            <h2 className="text-sm font-semibold text-text-primary">What to expect</h2>
            <ul className="space-y-3">
              {[
                'The interface will switch to a minimal, discreet design',
                'You will interact through taps and short selections — no typing required',
                'A Quick Exit button is always visible to leave immediately',
                'Your report will be handled confidentially',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <Lock className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-700 leading-relaxed">
                {SILENT_MODE_DISCLAIMER}
              </p>
            </div>
          </div>

          <Button onClick={onActivate} fullWidth size="lg" variant="silent">
            Activate Silent Mode
          </Button>

          <button
            onClick={() => window.history.back()}
            className="w-full mt-3 py-2.5 text-sm text-text-tertiary hover:text-text-secondary transition-colors"
          >
            Go back
          </button>
        </div>
      </div>
    </div>
  );
}
