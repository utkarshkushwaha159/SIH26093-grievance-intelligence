'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Send, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SVIIndicator, UrgencyIndicator } from '@/components/ui/SVIIndicator';
import { cn, delay } from '@/lib/utils';
import { AI_DISCLAIMER, SVI_LABEL, AI_PROCESSING_MESSAGES } from '@/lib/constants';

const GUIDED_PROMPTS = [
  { question: 'What happened?', placeholder: 'Describe the incident in your own words...' },
  { question: 'When did this happen?', placeholder: 'e.g., Last week, August 25th, ongoing...' },
  { question: 'Where did this happen?', placeholder: 'e.g., Municipal office in Pune...' },
  { question: 'Is there anything else you\'d like to add?', placeholder: 'Any additional details that might help...' },
];

export default function TextReportingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState<{ from: 'system' | 'user'; text: string }[]>([
    { from: 'system', text: 'Tell us what happened. Take your time — there\'s no rush.' },
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingMessage, setProcessingMessage] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [sviScore, setSviScore] = useState(0);
  const [urgency, setUrgency] = useState<'low' | 'moderate' | 'high'>('low');

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { from: 'user', text: userMessage }]);
    setInput('');
    setIsProcessing(true);

    // Simulate AI processing
    await delay(1500);

    const nextStep = step + 1;
    setStep(nextStep);

    // Progressively increase SVI for demo
    const newSvi = Math.min(45 + nextStep * 12, 65);
    setSviScore(newSvi);
    if (nextStep >= 2) setUrgency('moderate');

    if (nextStep < GUIDED_PROMPTS.length) {
      setMessages(prev => [...prev, { from: 'system', text: GUIDED_PROMPTS[nextStep].question }]);
      setIsProcessing(false);
    } else {
      // Complete
      for (const msg of AI_PROCESSING_MESSAGES.slice(0, 4)) {
        setProcessingMessage(msg);
        await delay(1000);
      }
      setProcessingMessage('');
      setIsComplete(true);
      setIsProcessing(false);
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-8">
      <div className="container-full">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Main Chat Area */}
          <div className="lg:col-span-3">
            <div className="max-w-2xl mx-auto">
              <h1 className="text-heading-2 text-text-primary mb-2">Tell us what happened</h1>
              <p className="text-body text-text-secondary mb-6">
                Type your experience. The system will guide you through the important details.
              </p>

              {/* Messages */}
              <div className="space-y-4 mb-6">
                {messages.map((msg, i) => (
                  <div key={i} className={cn(
                    'max-w-[85%] animate-fade-in',
                    msg.from === 'user' ? 'ml-auto' : '',
                  )}>
                    <div className={cn(
                      'rounded-2xl px-5 py-3',
                      msg.from === 'user'
                        ? 'bg-brand-600 text-white rounded-br-md'
                        : 'bg-surface-white border border-border-light text-text-primary rounded-bl-md',
                    )}>
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                ))}

                {isProcessing && !processingMessage && (
                  <div className="max-w-[85%] animate-fade-in">
                    <div className="bg-surface-white border border-border-light rounded-2xl rounded-bl-md px-5 py-3">
                      <div className="flex gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-brand-300 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 rounded-full bg-brand-300 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 rounded-full bg-brand-300 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}

                {processingMessage && (
                  <div className="flex items-center justify-center gap-3 py-4 animate-fade-in">
                    <div className="w-5 h-5 rounded-full border-2 border-brand-200 border-t-brand-500 animate-spin" />
                    <span className="text-sm text-text-secondary">{processingMessage}</span>
                  </div>
                )}
              </div>

              {/* Input */}
              {!isComplete ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder={GUIDED_PROMPTS[step]?.placeholder || 'Type your message...'}
                    disabled={isProcessing}
                    className="flex-1 px-4 py-3 bg-surface-white border border-border-light rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 disabled:opacity-50"
                  />
                  <Button onClick={sendMessage} disabled={!input.trim() || isProcessing} icon={<Send className="w-4 h-4" />}>
                    Send
                  </Button>
                </div>
              ) : (
                <div className="text-center animate-fade-in">
                  <Sparkles className="w-8 h-8 text-brand-500 mx-auto mb-3" />
                  <p className="text-body text-text-secondary mb-4">
                    Your report has been analyzed. Review your case before submitting.
                  </p>
                  <Button onClick={() => router.push('/citizen/report/preview')} size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                    Review Case Preview
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* AI Analysis Sidebar */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="bg-surface-white rounded-xl border border-border-light p-5">
                <p className="text-caption text-text-tertiary mb-4">AI ANALYSIS</p>
                {step === 0 ? (
                  <p className="text-sm text-text-tertiary py-4 text-center">
                    Analysis will update as you provide information.
                  </p>
                ) : (
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs text-text-tertiary mb-1">Category</p>
                      <p className="text-sm font-medium text-brand-700">Being analyzed…</p>
                    </div>
                    <div>
                      <p className="text-xs text-text-tertiary mb-1.5">Urgency</p>
                      <UrgencyIndicator level={urgency} />
                    </div>
                    <div className="pt-2 border-t border-border-light">
                      <p className="text-xs text-text-tertiary mb-3">{SVI_LABEL}</p>
                      <SVIIndicator score={sviScore} size="md" showDisclaimer />
                    </div>
                  </div>
                )}
              </div>
              <p className="text-xs text-text-tertiary text-center">{AI_DISCLAIMER}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
