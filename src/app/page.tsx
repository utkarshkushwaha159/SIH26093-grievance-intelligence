'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight, Mic, MessageSquare, ShieldAlert, Eye, Brain, Users,
  Network, Shield, FileCheck, Clock, ChevronRight, Lock, UserCheck,
  Activity, Zap, Heart, AlertTriangle,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

/* ============================================
   LANDING PAGE
   "When reporting is difficult, we make being heard easier."
   
   8 Sections:
   1. Hero
   2. Why This is Different (3 pillars)
   3. Silent Distress Mode
   4. How It Works
   5. Human-in-the-Loop
   6. Case Intelligence Visualization
   7. Trust / Privacy
   8. Final CTA
   ============================================ */

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface-primary">
      {/* ---- Sticky Header ---- */}
      <header className="sticky top-0 z-50 bg-surface-white/90 backdrop-blur-sm border-b border-border-light">
        <div className="container-full px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full border-2 border-white" />
            </div>
            <span className="text-sm font-semibold text-text-primary">
              NHAA <span className="text-text-tertiary font-normal">Grievance Intelligence</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-text-secondary">
            <a href="#how-it-works" className="hover:text-text-primary transition-colors">How It Works</a>
            <a href="#trust" className="hover:text-text-primary transition-colors">Trust & Privacy</a>
            <Link href="/officer/login" className="hover:text-text-primary transition-colors">Officer Login</Link>
            <Link href="/admin/login" className="hover:text-text-primary transition-colors">Admin</Link>
          </nav>
          <Link href="/citizen/report">
            <Button size="sm">Report a Complaint</Button>
          </Link>
        </div>
      </header>

      {/* ======== SECTION 1: HERO ======== */}
      <section className="section-spacing-lg px-4 sm:px-6 lg:px-8">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left — Copy */}
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-6">
                <div className="signal-node signal-node-active" />
                <span className="text-caption text-brand-600">SIH 2026 — Problem Statement 26093</span>
              </div>

              <h1 className="text-display text-text-primary mb-6">
                When reporting is difficult, we make being heard{' '}
                <span className="text-brand-600">easier</span>.
              </h1>

              <p className="text-body-lg text-text-secondary mb-8 leading-relaxed">
                An AI-assisted grievance intelligence platform that adapts to the situation of
                the person reporting — from immediate distress support to intelligent case analysis.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <Link href="/citizen/report">
                  <Button size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                    Report a Complaint
                  </Button>
                </Link>
                <a href="#how-it-works">
                  <Button variant="secondary" size="lg">
                    Explore How It Works
                  </Button>
                </a>
              </div>

              <Link
                href="/citizen/report/silent"
                className="inline-flex items-center gap-2 text-sm text-text-tertiary hover:text-brand-600 transition-colors group"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Need to report privately?</span>
                <span className="text-brand-600 group-hover:translate-x-1 transition-transform">→ Silent Mode</span>
              </Link>
            </div>

            {/* Right — Visual Motif */}
            <div className="hidden lg:block">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ======== SECTION 2: WHY THIS IS DIFFERENT ======== */}
      <section className="section-spacing px-4 sm:px-6 lg:px-8 bg-surface-white">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="text-caption text-brand-600 mb-3">WHAT MAKES THIS DIFFERENT</p>
            <h2 className="text-heading-1 text-text-primary">Three principles. One purpose.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <PillarCard
              icon={<Zap className="w-6 h-6" />}
              title="Respond Now"
              subtitle="Immediate support when distress is detected"
              description="The system identifies urgency and vulnerability indicators during interaction and provides immediate, situational support before formal processing."
              accentColor="text-coral-500"
              accentBg="bg-coral-50"
            />
            <PillarCard
              icon={<Brain className="w-6 h-6" />}
              title="Understand Deeply"
              subtitle="AI connects current complaint with historical intelligence"
              description="Unstructured voice or text is converted into a structured case with related historical cases, pattern detection, and contextual analysis."
              accentColor="text-brand-600"
              accentBg="bg-brand-50"
            />
            <PillarCard
              icon={<Users className="w-6 h-6" />}
              title="Act Proactively"
              subtitle="Officers receive explainable risk and delay insights"
              description="Decision-makers see why a case is flagged, which cases are related, where delays may occur, and what actions might help — with full explainability."
              accentColor="text-sky-500"
              accentBg="bg-sky-50"
            />
          </div>
        </div>
      </section>

      {/* ======== SECTION 3: SILENT DISTRESS MODE ======== */}
      <section className="section-spacing-lg px-4 sm:px-6 lg:px-8">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 text-amber-600 rounded-full text-xs font-semibold mb-6">
                <ShieldAlert className="w-3.5 h-3.5" />
                CORE FEATURE
              </div>
              <h2 className="text-heading-1 text-text-primary mb-4">
                &ldquo;What if speaking openly isn&rsquo;t safe?&rdquo;
              </h2>
              <p className="text-body-lg text-text-secondary mb-8 leading-relaxed">
                Silent Distress Mode lets a person interact discreetly when openly reporting
                may itself create risk. Minimal interaction, discreet interface, quick exit,
                confidential handling.
              </p>
              <div className="space-y-4 mb-8">
                <FeaturePoint icon={<Eye className="w-4 h-4" />} text="Minimal, discreet interface — visually distinct from normal mode" />
                <FeaturePoint icon={<Activity className="w-4 h-4" />} text="Tap-based input — no typing required" />
                <FeaturePoint icon={<AlertTriangle className="w-4 h-4" />} text="Quick Exit — immediately returns to a neutral page" />
                <FeaturePoint icon={<Lock className="w-4 h-4" />} text="Confidential handling throughout the process" />
              </div>
              <Link href="/citizen/report/silent">
                <Button variant="secondary" icon={<ChevronRight className="w-4 h-4" />} iconPosition="right">
                  Learn about Silent Mode
                </Button>
              </Link>
            </div>

            <div className="bg-surface-secondary rounded-2xl p-8 border border-border-light">
              <SilentModePreview />
            </div>
          </div>
        </div>
      </section>

      {/* ======== SECTION 4: HOW IT WORKS ======== */}
      <section id="how-it-works" className="section-spacing px-4 sm:px-6 lg:px-8 bg-surface-white">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="text-caption text-brand-600 mb-3">PROCESS</p>
            <h2 className="text-heading-1 text-text-primary">How it works</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-6">
            {[
              { step: '01', label: 'Report', desc: 'Voice, text, or discreet', icon: <Mic className="w-5 h-5" /> },
              { step: '02', label: 'Understand', desc: 'AI analyzes & structures', icon: <Brain className="w-5 h-5" /> },
              { step: '03', label: 'Support', desc: 'Immediate if needed', icon: <Heart className="w-5 h-5" /> },
              { step: '04', label: 'Connect', desc: 'Related cases & patterns', icon: <Network className="w-5 h-5" /> },
              { step: '05', label: 'Act', desc: 'Human officer decides', icon: <UserCheck className="w-5 h-5" /> },
            ].map((item, i) => (
              <div key={i} className="relative text-center group">
                <div className="w-14 h-14 mx-auto rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-3 group-hover:bg-brand-100 transition-colors">
                  {item.icon}
                </div>
                <div className="text-caption text-text-tertiary mb-1">{item.step}</div>
                <h3 className="text-sm font-semibold text-text-primary">{item.label}</h3>
                <p className="text-xs text-text-secondary mt-0.5">{item.desc}</p>
                {i < 4 && (
                  <div className="hidden md:block absolute top-7 -right-3 lg:-right-3 text-brand-300">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======== SECTION 5: HUMAN-IN-THE-LOOP ======== */}
      <section className="section-spacing px-4 sm:px-6 lg:px-8">
        <div className="container-medium">
          <div className="text-center mb-14">
            <p className="text-caption text-brand-600 mb-3">HUMAN OVERSIGHT</p>
            <h2 className="text-heading-1 text-text-primary mb-4">AI assists. Humans decide.</h2>
            <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
              AI does not replace authorized human decision-makers. Every AI-generated
              insight is a recommendation for human review.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-brand-50 rounded-2xl p-8 border border-brand-100">
              <p className="text-caption text-brand-600 mb-4">AI DOES</p>
              <ul className="space-y-3">
                {['Detects urgency & vulnerability signals', 'Structures unstructured reports', 'Finds related historical cases', 'Generates explainable priority scores', 'Suggests possible actions'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <Brain className="w-4 h-4 text-brand-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-white rounded-2xl p-8 border border-border-light">
              <p className="text-caption text-text-tertiary mb-4">HUMAN DOES</p>
              <ul className="space-y-3">
                {['Reviews AI-generated assessments', 'Makes all case decisions', 'Assigns and takes action', 'Overrides AI recommendations when needed', 'Bears responsibility for outcomes'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <UserCheck className="w-4 h-4 text-text-primary mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ======== SECTION 6: CASE INTELLIGENCE ======== */}
      <section className="section-spacing px-4 sm:px-6 lg:px-8 bg-surface-white">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="text-caption text-brand-600 mb-3">CASE INTELLIGENCE</p>
            <h2 className="text-heading-1 text-text-primary mb-4">This may not be an isolated complaint.</h2>
            <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
              The system connects cases to reveal patterns that individual complaints might miss.
            </p>
          </div>

          <CaseIntelligencePreview />
        </div>
      </section>

      {/* ======== SECTION 7: TRUST & PRIVACY ======== */}
      <section id="trust" className="section-spacing px-4 sm:px-6 lg:px-8">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="text-caption text-brand-600 mb-3">TRUST & PRIVACY</p>
            <h2 className="text-heading-1 text-text-primary">Privacy by design</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Shield className="w-5 h-5" />, title: 'Role-Based Access', desc: 'Officers see only their assigned cases' },
              { icon: <FileCheck className="w-5 h-5" />, title: 'Audit Trails', desc: 'Every access and action is logged' },
              { icon: <Lock className="w-5 h-5" />, title: 'Pseudonymized Data', desc: 'Citizen identities protected in analysis' },
              { icon: <UserCheck className="w-5 h-5" />, title: 'Human Oversight', desc: 'AI never acts without human approval' },
            ].map((item, i) => (
              <div key={i} className="bg-surface-white rounded-xl border border-border-light p-6 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-sm font-semibold text-text-primary mb-1">{item.title}</h3>
                <p className="text-sm text-text-secondary">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======== SECTION 8: FINAL CTA ======== */}
      <section className="section-spacing-lg px-4 sm:px-6 lg:px-8 bg-brand-600">
        <div className="container-medium text-center">
          <h2 className="text-heading-1 text-white mb-4">
            Every complaint deserves to be understood.
          </h2>
          <p className="text-body-lg text-brand-100 mb-8 max-w-xl mx-auto">
            Report through voice, text, or discreet mode. The system adapts to your situation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/citizen/report">
              <Button
                variant="secondary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
                className="bg-white text-brand-700 hover:bg-brand-50 border-transparent"
              >
                Report a Complaint
              </Button>
            </Link>
            <Link href="/citizen/report/silent">
              <Button
                variant="ghost"
                size="lg"
                className="text-brand-100 hover:text-white hover:bg-brand-700"
              >
                Silent Distress Mode
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ---- Footer ---- */}
      <footer className="bg-surface-white border-t border-border-light py-8 px-4 sm:px-6 lg:px-8">
        <div className="container-wide flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-tertiary">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-brand-600 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full border-[1.5px] border-white" />
            </div>
            <span>NHAA Grievance Intelligence Platform</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Smart India Hackathon 2026 — SIH26093</span>
            <span>Prototype / Demo</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============================================
   SUBCOMPONENTS — Landing Page Only
   ============================================ */

function PillarCard({ icon, title, subtitle, description, accentColor, accentBg }: {
  icon: React.ReactNode; title: string; subtitle: string; description: string;
  accentColor: string; accentBg: string;
}) {
  return (
    <div className="group">
      <div className={`w-12 h-12 rounded-xl ${accentBg} ${accentColor} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-heading-3 text-text-primary mb-1">{title}</h3>
      <p className="text-sm font-medium text-text-secondary mb-3">{subtitle}</p>
      <p className="text-body-sm text-text-tertiary leading-relaxed">{description}</p>
    </div>
  );
}

function FeaturePoint({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 mt-0.5 flex-shrink-0">
        {icon}
      </div>
      <span className="text-sm text-text-secondary">{text}</span>
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      <svg viewBox="0 0 400 350" className="w-full h-auto" aria-hidden="true">
        {/* Signal flow: Citizen → AI → Support → Intelligence → Action */}
        {/* Background subtle circles */}
        <circle cx="200" cy="175" r="140" fill="none" stroke="#d4efe9" strokeWidth="1" opacity="0.5" />
        <circle cx="200" cy="175" r="100" fill="none" stroke="#d4efe9" strokeWidth="1" opacity="0.3" />

        {/* Connecting paths */}
        <path d="M 80 175 Q 140 120 200 100" fill="none" stroke="#a9dfd4" strokeWidth="1.5" strokeDasharray="6 4" />
        <path d="M 200 100 Q 260 120 280 175" fill="none" stroke="#a9dfd4" strokeWidth="1.5" strokeDasharray="6 4" />
        <path d="M 280 175 Q 260 230 200 250" fill="none" stroke="#a9dfd4" strokeWidth="1.5" strokeDasharray="6 4" />
        <path d="M 200 250 Q 140 230 120 200" fill="none" stroke="#a9dfd4" strokeWidth="1.5" strokeDasharray="6 4" />

        {/* Node: Citizen Signal */}
        <circle cx="80" cy="175" r="24" fill="#f0f9f7" stroke="#2f8f80" strokeWidth="2" />
        <circle cx="80" cy="175" r="8" fill="#2f8f80" className="animate-pulse-signal" />
        <text x="80" y="215" textAnchor="middle" className="text-xs fill-text-secondary" style={{ fontSize: '10px' }}>Citizen Signal</text>

        {/* Node: AI Understanding */}
        <circle cx="200" cy="100" r="28" fill="#f0f9f7" stroke="#247367" strokeWidth="2" />
        <g transform="translate(189, 89)">
          <rect width="22" height="22" rx="4" fill="#247367" opacity="0.15" />
          <path d="M6 11 L11 6 L16 11 M6 16 L11 11 L16 16" stroke="#247367" strokeWidth="1.5" fill="none" />
        </g>
        <text x="200" y="82" textAnchor="middle" className="text-xs fill-text-secondary" style={{ fontSize: '10px' }}>AI Understanding</text>

        {/* Node: Immediate Support */}
        <circle cx="280" cy="175" r="24" fill="#fff5f3" stroke="#f47461" strokeWidth="2" />
        <g transform="translate(271, 167)">
          <path d="M9 2 C6 2 4 4.5 4 7 C4 12 9 16 9 16 C9 16 14 12 14 7 C14 4.5 12 2 9 2Z" fill="#f47461" opacity="0.7" />
        </g>
        <text x="280" y="215" textAnchor="middle" className="text-xs fill-text-secondary" style={{ fontSize: '10px' }}>Support</text>

        {/* Node: Case Intelligence */}
        <circle cx="200" cy="250" r="24" fill="#f0f7ff" stroke="#4da3e5" strokeWidth="2" />
        <g transform="translate(191, 241)">
          <circle cx="9" cy="9" r="4" fill="none" stroke="#4da3e5" strokeWidth="1.5" />
          <line x1="12" y1="12" x2="16" y2="16" stroke="#4da3e5" strokeWidth="1.5" />
        </g>
        <text x="200" y="290" textAnchor="middle" className="text-xs fill-text-secondary" style={{ fontSize: '10px' }}>Intelligence</text>

        {/* Node: Human Action */}
        <circle cx="120" cy="200" r="20" fill="#f3f7f3" stroke="#4d8a4d" strokeWidth="2" />
        <g transform="translate(113, 193)">
          <circle cx="7" cy="5" r="3" fill="#4d8a4d" opacity="0.7" />
          <path d="M2 14 C2 11 5 9 7 9 C9 9 12 11 12 14" fill="#4d8a4d" opacity="0.5" />
        </g>
        <text x="120" y="232" textAnchor="middle" className="text-xs fill-text-secondary" style={{ fontSize: '10px' }}>Human Action</text>

        {/* Pulse rings on citizen node */}
        <circle cx="80" cy="175" r="30" fill="none" stroke="#2f8f80" strokeWidth="1" opacity="0.3" className="animate-breathe" />
        <circle cx="80" cy="175" r="38" fill="none" stroke="#2f8f80" strokeWidth="0.5" opacity="0.15" className="animate-breathe" style={{ animationDelay: '1s' }} />
      </svg>
    </div>
  );
}

function SilentModePreview() {
  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <ShieldAlert className="w-8 h-8 text-amber-500 mx-auto mb-2" />
        <p className="text-sm font-semibold text-text-primary">Silent Distress Mode</p>
        <p className="text-xs text-text-tertiary">Discreet interaction preview</p>
      </div>

      <div className="bg-surface-white rounded-xl p-4 border border-border-light">
        <p className="text-sm text-text-secondary mb-4 text-center">Choose what you need.</p>
        <div className="grid grid-cols-2 gap-3">
          {['I AM SAFE', 'I FEEL UNSAFE', 'I NEED HELP', 'CONTINUE'].map((label) => (
            <div
              key={label}
              className="px-4 py-3 bg-surface-secondary rounded-lg text-sm font-medium text-text-primary text-center border border-border-light hover:border-brand-300 transition-colors cursor-pointer"
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <div className="px-3 py-1.5 bg-surface-white rounded-lg text-xs text-text-tertiary border border-border-light">
          ✕ Quick Exit
        </div>
      </div>

      <p className="text-xs text-text-tertiary text-center leading-tight">
        Designed for discreet interaction. Device-level privacy cannot be guaranteed.
      </p>
    </div>
  );
}

function CaseIntelligencePreview() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-surface-primary rounded-2xl border border-border-light p-8">
        <div className="flex flex-col items-center">
          {/* Central case */}
          <div className="bg-surface-white rounded-xl border-2 border-brand-500 px-6 py-4 shadow-sm mb-8">
            <p className="text-caption text-brand-600 mb-1">CURRENT CASE</p>
            <p className="text-sm font-semibold text-text-primary">NHAA-00421</p>
            <p className="text-xs text-text-secondary">Harassment — Central Delhi</p>
          </div>

          {/* Connecting lines and related cases */}
          <div className="grid grid-cols-3 gap-6 w-full">
            {[
              { id: 'NHAA-00381', similarity: 91, factor: 'Same region, similar timeline' },
              { id: 'NHAA-00342', similarity: 87, factor: 'Same district, similar incident' },
              { id: 'NHAA-00291', similarity: 81, factor: 'Similar wording, same region' },
            ].map((c) => (
              <div key={c.id} className="text-center">
                <div className="w-px h-8 bg-brand-300 mx-auto mb-2" />
                <div className="text-xs font-semibold text-brand-600 mb-1">{c.similarity}% similar</div>
                <div className="bg-surface-white rounded-lg border border-border-light p-3">
                  <p className="text-sm font-medium text-text-primary">{c.id}</p>
                  <p className="text-xs text-text-tertiary mt-1">{c.factor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
