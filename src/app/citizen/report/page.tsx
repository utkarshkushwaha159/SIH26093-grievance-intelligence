'use client';

import React from 'react';
import Link from 'next/link';
import { Mic, MessageSquare, ShieldAlert, FileEdit, ArrowRight } from 'lucide-react';

export default function ReportHubPage() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      <div className="container-narrow">
        <div className="text-center mb-10">
          <h1 className="text-heading-1 text-text-primary mb-3">Tell us what happened.</h1>
          <p className="text-body-lg text-text-secondary">
            Choose how you&rsquo;d like to share your experience. You can switch between methods at any time.
          </p>
        </div>

        <div className="space-y-4">
          <ReportOption
            href="/citizen/report/voice"
            icon={<Mic className="w-7 h-7" />}
            title="Speak"
            description="Describe what happened in your own words. We'll listen and transcribe."
            features={['Available in Hindi, English, and other languages', 'AI generates a structured report from your voice', 'Takes 2–5 minutes']}
            accentBg="bg-brand-50"
            accentColor="text-brand-600"
            recommended
          />

          <ReportOption
            href="/citizen/report/text"
            icon={<MessageSquare className="w-7 h-7" />}
            title="Write"
            description="Type what happened. The system will guide you through the important details."
            features={['Conversational, step-by-step process', 'AI extracts key information as you type', 'No form knowledge required']}
            accentBg="bg-sky-50"
            accentColor="text-sky-500"
          />

          <ReportOption
            href="/citizen/report/silent"
            icon={<ShieldAlert className="w-7 h-7" />}
            title="Report Discreetly"
            description="For situations where openly reporting may not be safe."
            features={['Minimal, tap-based interface', 'Quick Exit always available', 'Confidential handling']}
            accentBg="bg-amber-50"
            accentColor="text-amber-600"
            highlight
          />
        </div>
      </div>
    </div>
  );
}

function ReportOption({ href, icon, title, description, features, accentBg, accentColor, recommended, highlight }: {
  href: string; icon: React.ReactNode; title: string; description: string;
  features: string[]; accentBg: string; accentColor: string;
  recommended?: boolean; highlight?: boolean;
}) {
  return (
    <Link href={href}>
      <div className={`bg-surface-white rounded-xl border p-6 hover:shadow-md transition-all group cursor-pointer ${
        highlight ? 'border-amber-200 bg-amber-50/30' : 'border-border-light hover:border-brand-200'
      }`}>
        <div className="flex items-start gap-5">
          <div className={`w-14 h-14 rounded-xl ${accentBg} ${accentColor} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-heading-3 text-text-primary">{title}</h3>
              {recommended && (
                <span className="px-2 py-0.5 bg-brand-50 text-brand-600 text-xs font-medium rounded-full">Recommended</span>
              )}
            </div>
            <p className="text-sm text-text-secondary mb-3">{description}</p>
            <ul className="space-y-1.5">
              {features.map((f, i) => (
                <li key={i} className="text-xs text-text-tertiary flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-text-tertiary flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <ArrowRight className="w-5 h-5 text-text-tertiary group-hover:text-brand-600 transition-colors flex-shrink-0 mt-2" />
        </div>
      </div>
    </Link>
  );
}
