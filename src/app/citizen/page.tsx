'use client';

import React from 'react';
import Link from 'next/link';
import { Mic, MessageSquare, ShieldAlert, ArrowRight, FileText, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StatusBadge, PriorityBadge } from '@/components/ui/Badge';
import { allCases } from '@/data/cases';
import { formatRelativeTime, truncateText } from '@/lib/utils';

export default function CitizenHomePage() {
  // Simulated active cases for the demo citizen (CIT-001)
  const myCases = allCases.filter(c => c.citizenId === 'CIT-001').slice(0, 3);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      <div className="container-medium">
        {/* Greeting */}
        <div className="mb-10">
          <h1 className="text-heading-1 text-text-primary mb-2">Hello. How can we help?</h1>
          <p className="text-body-lg text-text-secondary">
            Report a grievance, track an existing case, or get support.
          </p>
        </div>

        {/* Primary Action — Report */}
        <div className="mb-12">
          <h2 className="text-heading-3 text-text-primary mb-5">Tell us what happened</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <ReportMethodCard
              href="/citizen/report/voice"
              icon={<Mic className="w-6 h-6" />}
              title="Speak"
              description="Describe it in your own words."
              accentBg="bg-brand-50"
              accentColor="text-brand-600"
            />
            <ReportMethodCard
              href="/citizen/report/text"
              icon={<MessageSquare className="w-6 h-6" />}
              title="Write"
              description="Tell us what happened."
              accentBg="bg-sky-50"
              accentColor="text-sky-500"
            />
            <ReportMethodCard
              href="/citizen/report/silent"
              icon={<ShieldAlert className="w-6 h-6" />}
              title="Report discreetly"
              description="For situations where privacy matters."
              accentBg="bg-amber-50"
              accentColor="text-amber-600"
            />
          </div>
        </div>

        {/* Active Cases */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-heading-3 text-text-primary">Your Cases</h2>
            <Link href="/citizen/cases" className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {myCases.length > 0 ? (
            <div className="space-y-3">
              {myCases.map((c) => (
                <Link key={c.id} href={`/citizen/cases/${c.id}`}>
                  <div className="bg-surface-white rounded-xl border border-border-light p-4 hover:shadow-sm transition-shadow group">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-text-tertiary">{c.caseId}</span>
                          <StatusBadge status={c.status} />
                          <PriorityBadge priority={c.priority} />
                        </div>
                        <p className="text-sm font-medium text-text-primary truncate">{c.title}</p>
                        <p className="text-xs text-text-tertiary mt-1">{c.categoryLabel} • {formatRelativeTime(c.reportDate)}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-text-tertiary group-hover:text-brand-600 transition-colors flex-shrink-0 mt-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-surface-white rounded-xl border border-border-light p-8 text-center">
              <FileText className="w-8 h-8 text-text-tertiary mx-auto mb-2" />
              <p className="text-sm text-text-secondary">No active cases</p>
            </div>
          )}
        </div>

        {/* Support / Safety */}
        <div className="bg-surface-white rounded-xl border border-border-light p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-coral-50 flex items-center justify-center text-coral-500 flex-shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-1">Need immediate help?</h3>
              <p className="text-sm text-text-secondary mb-3">
                If you are in immediate danger, contact emergency services. This platform provides
                grievance reporting, not emergency response.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-coral-50 text-coral-600 rounded-md text-xs font-medium">Emergency: 112</span>
                <span className="px-3 py-1 bg-coral-50 text-coral-600 rounded-md text-xs font-medium">Women Helpline: 181</span>
                <span className="px-3 py-1 bg-coral-50 text-coral-600 rounded-md text-xs font-medium">Cyber Crime: 1930</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportMethodCard({ href, icon, title, description, accentBg, accentColor }: {
  href: string; icon: React.ReactNode; title: string; description: string;
  accentBg: string; accentColor: string;
}) {
  return (
    <Link href={href}>
      <div className="bg-surface-white rounded-xl border border-border-light p-6 hover:shadow-md hover:border-brand-200 transition-all group cursor-pointer h-full">
        <div className={`w-12 h-12 rounded-xl ${accentBg} ${accentColor} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
          {icon}
        </div>
        <h3 className="text-sm font-semibold text-text-primary mb-1">{title}</h3>
        <p className="text-sm text-text-secondary">{description}</p>
      </div>
    </Link>
  );
}
