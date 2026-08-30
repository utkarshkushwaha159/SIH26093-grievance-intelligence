'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, Shield, Phone, ArrowRight, Wind } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { BREATHING_STEPS } from '@/lib/constants';
import { cn } from '@/lib/utils';

/* ============================================
   IMMEDIATE ASSISTANCE PAGE
   "Let's make sure you're okay before we continue."
   Human-centered, never patronizing.
   ============================================ */

export default function ImmediateAssistancePage() {
  const router = useRouter();
  const [safetyResponse, setSafetyResponse] = useState<'safe' | 'danger' | 'unsure' | null>(null);
  const [showBreathing, setShowBreathing] = useState(false);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      <div className="container-narrow">
        <div className="max-w-lg mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-14 h-14 rounded-full bg-coral-50 flex items-center justify-center mx-auto mb-5">
              <Heart className="w-7 h-7 text-coral-500" />
            </div>
            <h1 className="text-heading-1 text-text-primary mb-3">
              Let&rsquo;s make sure you&rsquo;re okay before we continue.
            </h1>
            <p className="text-body-lg text-text-secondary">
              Your wellbeing comes first. Take a moment if you need to.
            </p>
          </div>

          {/* Safety Check */}
          {!safetyResponse && (
            <div className="animate-fade-in">
              <h2 className="text-heading-3 text-text-primary text-center mb-6">
                Are you currently in immediate danger?
              </h2>
              <div className="space-y-3">
                <button
                  onClick={() => setSafetyResponse('danger')}
                  className="w-full px-6 py-4 bg-coral-50 border-2 border-coral-200 rounded-xl text-left hover:border-coral-400 transition-colors group"
                >
                  <span className="text-sm font-semibold text-coral-700">Yes, I need help now</span>
                  <p className="text-xs text-coral-600 mt-0.5">We&rsquo;ll show you emergency resources</p>
                </button>

                <button
                  onClick={() => setSafetyResponse('safe')}
                  className="w-full px-6 py-4 bg-sage-50 border-2 border-sage-200 rounded-xl text-left hover:border-sage-400 transition-colors group"
                >
                  <span className="text-sm font-semibold text-sage-600">No, I am safe</span>
                  <p className="text-xs text-sage-500 mt-0.5">You can continue with your report</p>
                </button>

                <button
                  onClick={() => setSafetyResponse('unsure')}
                  className="w-full px-6 py-4 bg-surface-white border-2 border-border-light rounded-xl text-left hover:border-amber-300 transition-colors group"
                >
                  <span className="text-sm font-semibold text-text-primary">I&rsquo;m not sure</span>
                  <p className="text-xs text-text-secondary mt-0.5">We&rsquo;ll provide some guidance</p>
                </button>
              </div>
            </div>
          )}

          {/* Response: In Danger */}
          {safetyResponse === 'danger' && (
            <div className="animate-slide-in-up space-y-6">
              <div className="bg-coral-50 border border-coral-200 rounded-xl p-6">
                <div className="flex items-start gap-3 mb-4">
                  <Phone className="w-5 h-5 text-coral-600 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-coral-700 mb-2">Emergency contacts</h3>
                    <div className="space-y-2">
                      <p className="text-sm text-coral-700"><strong>Emergency:</strong> 112</p>
                      <p className="text-sm text-coral-700"><strong>Women Helpline:</strong> 181</p>
                      <p className="text-sm text-coral-700"><strong>Police:</strong> 100</p>
                      <p className="text-sm text-coral-700"><strong>Cyber Crime:</strong> 1930</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface-white border border-border-light rounded-xl p-6">
                <h3 className="text-sm font-semibold text-text-primary mb-2">Safety guidance</h3>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li>• If you can safely leave, move to a safe location</li>
                  <li>• Contact a trusted person if possible</li>
                  <li>• Your report will be saved automatically</li>
                  <li>• You can complete it later when you feel safe</li>
                </ul>
              </div>

              <div className="flex flex-col gap-2">
                <Button onClick={() => router.push('/citizen/report')} fullWidth>
                  Continue with report when ready
                </Button>
                <Button variant="ghost" onClick={() => router.push('/citizen')} fullWidth>
                  Return to home
                </Button>
              </div>
            </div>
          )}

          {/* Response: Safe / Unsure */}
          {(safetyResponse === 'safe' || safetyResponse === 'unsure') && (
            <div className="animate-slide-in-up space-y-6">
              {safetyResponse === 'unsure' && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                  <p className="text-sm text-amber-700">
                    It&rsquo;s okay not to be sure. Take a moment. Your report will be here when you&rsquo;re ready.
                  </p>
                </div>
              )}

              {/* Grounding Guidance */}
              <div className="bg-surface-white border border-border-light rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Wind className="w-4 h-4 text-brand-600" />
                  <h3 className="text-sm font-semibold text-text-primary">Take a moment</h3>
                </div>
                <p className="text-sm text-text-secondary mb-4">
                  You can take a moment before continuing. There&rsquo;s no rush.
                </p>

                {!showBreathing ? (
                  <Button variant="secondary" size="sm" onClick={() => setShowBreathing(true)}>
                    Try a breathing exercise
                  </Button>
                ) : (
                  <BreathingGuide />
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Button
                  onClick={() => router.push('/citizen/report/voice')}
                  fullWidth
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                >
                  Continue with your report
                </Button>
                <Button variant="ghost" onClick={() => router.push('/citizen')} fullWidth>
                  Return to home
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function BreathingGuide() {
  const [stepIndex, setStepIndex] = React.useState(0);

  React.useEffect(() => {
    const currentStep = BREATHING_STEPS[stepIndex];
    const timer = setTimeout(() => {
      setStepIndex((prev) => (prev + 1) % BREATHING_STEPS.length);
    }, currentStep.duration * 1000);
    return () => clearTimeout(timer);
  }, [stepIndex]);

  const current = BREATHING_STEPS[stepIndex];

  return (
    <div className="flex flex-col items-center py-6">
      <div className={cn(
        'w-24 h-24 rounded-full bg-brand-100 flex items-center justify-center transition-all duration-1000 ease-in-out',
        stepIndex === 0 && 'scale-110 bg-brand-200',
        stepIndex === 1 && 'scale-110 bg-brand-200',
        stepIndex === 2 && 'scale-90 bg-brand-100',
        stepIndex === 3 && 'scale-100 bg-brand-50',
      )}>
        <Wind className="w-8 h-8 text-brand-500" />
      </div>
      <p className="text-body text-text-primary mt-4 font-medium animate-fade-in" key={stepIndex}>
        {current.instruction}
      </p>
      <p className="text-xs text-text-tertiary mt-1">{current.duration} seconds</p>
    </div>
  );
}
