'use client';

import React from 'react';
import { HelpCircle, Phone, MessageSquare, FileText, ExternalLink } from 'lucide-react';

export default function SupportPage() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      <div className="container-narrow">
        <h1 className="text-heading-1 text-text-primary mb-2">Support</h1>
        <p className="text-body text-text-secondary mb-8">Resources and help for using the platform.</p>

        <div className="space-y-4">
          <div className="bg-surface-white rounded-xl border border-border-light p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-coral-50 text-coral-500 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-text-primary mb-2">Emergency Contacts</h2>
                <div className="space-y-1 text-sm text-text-secondary">
                  <p><strong>Emergency:</strong> 112</p>
                  <p><strong>Women Helpline:</strong> 181</p>
                  <p><strong>Police:</strong> 100</p>
                  <p><strong>Child Helpline:</strong> 1098</p>
                  <p><strong>Cyber Crime:</strong> 1930</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-white rounded-xl border border-border-light p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-text-primary mb-2">How to Report a Complaint</h2>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li>1. Choose your preferred method: Voice, Text, or Discreet</li>
                  <li>2. Describe what happened in your own words</li>
                  <li>3. Review the AI-structured case preview</li>
                  <li>4. Confirm and submit your complaint</li>
                  <li>5. Track your case progress using your Case ID</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-surface-white rounded-xl border border-border-light p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-500 flex items-center justify-center flex-shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-text-primary mb-2">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {[
                    { q: 'Is my complaint confidential?', a: 'Yes. All reports are handled according to privacy protocols. Silent Mode reports receive additional confidential handling.' },
                    { q: 'Can I report in my own language?', a: 'Yes. Voice reporting supports Hindi, English, and other languages. The AI transcribes and translates.' },
                    { q: 'What is the SVI score?', a: 'The Sensitivity & Vulnerability Indicator is an AI-assisted prototype signal. It is not a medical diagnosis.' },
                    { q: 'Who reviews my complaint?', a: 'AI assists with analysis, but all case decisions are made by authorized human officers.' },
                  ].map((faq, i) => (
                    <div key={i}>
                      <p className="text-sm font-medium text-text-primary">{faq.q}</p>
                      <p className="text-sm text-text-secondary mt-0.5">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
