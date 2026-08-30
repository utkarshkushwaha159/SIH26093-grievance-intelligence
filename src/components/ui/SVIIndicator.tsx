'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { SVI_DISCLAIMER } from '@/lib/constants';

/* ============================================
   SVI Indicator — Prototype Vulnerability Signal
   NOT a medical measurement. Clear disclaimers.
   ============================================ */

interface SVIIndicatorProps {
  score: number;
  label?: string;
  showDisclaimer?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function getScoreColor(score: number): string {
  if (score >= 80) return 'text-status-critical';
  if (score >= 60) return 'text-status-high';
  if (score >= 40) return 'text-status-moderate';
  return 'text-status-low';
}

function getScoreBgColor(score: number): string {
  if (score >= 80) return 'bg-status-critical-bg';
  if (score >= 60) return 'bg-status-high-bg';
  if (score >= 40) return 'bg-status-moderate-bg';
  return 'bg-status-low-bg';
}

function getScoreTrackColor(score: number): string {
  if (score >= 80) return '#b91c1c';
  if (score >= 60) return '#e04d3a';
  if (score >= 40) return '#e69c1a';
  return '#4d8a4d';
}

function getScoreLabel(score: number): string {
  if (score >= 80) return 'Critical';
  if (score >= 60) return 'High';
  if (score >= 40) return 'Moderate';
  return 'Low';
}

export function SVIIndicator({ score, label, showDisclaimer = false, size = 'md', className }: SVIIndicatorProps) {
  const displayLabel = label || getScoreLabel(score);
  const circumference = 2 * Math.PI * 36;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const sizes = {
    sm: { container: 'w-14 h-14', fontSize: 'text-sm', labelSize: 'text-xs' },
    md: { container: 'w-20 h-20', fontSize: 'text-xl', labelSize: 'text-xs' },
    lg: { container: 'w-28 h-28', fontSize: 'text-2xl', labelSize: 'text-sm' },
  };

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <div className={cn('relative', sizes[size].container)}>
        <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="4" className="text-surface-tertiary" />
          <circle
            cx="40" cy="40" r="36" fill="none"
            stroke={getScoreTrackColor(score)}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn('font-bold', sizes[size].fontSize, getScoreColor(score))}>{score}</span>
        </div>
      </div>
      <div className="text-center">
        <div className={cn('font-semibold', sizes[size].labelSize, getScoreColor(score))}>{displayLabel}</div>
        <div className="text-caption text-text-tertiary mt-0.5">SVI</div>
      </div>
      {showDisclaimer && (
        <p className="text-xs text-text-tertiary text-center max-w-48 leading-tight mt-1">
          {SVI_DISCLAIMER}
        </p>
      )}
    </div>
  );
}

/* ============================================
   Urgency Indicator
   ============================================ */

interface UrgencyIndicatorProps {
  level: 'low' | 'moderate' | 'high' | 'critical';
  className?: string;
}

const urgencyStyles = {
  low: { bg: 'bg-status-low-bg', text: 'text-status-low', label: 'Low' },
  moderate: { bg: 'bg-status-moderate-bg', text: 'text-status-moderate', label: 'Moderate' },
  high: { bg: 'bg-status-high-bg', text: 'text-status-high', label: 'High' },
  critical: { bg: 'bg-status-critical-bg', text: 'text-status-critical', label: 'Critical' },
};

export function UrgencyIndicator({ level, className }: UrgencyIndicatorProps) {
  const style = urgencyStyles[level];
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn('flex gap-0.5')}>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              'w-1.5 rounded-full transition-all',
              i === 0 ? 'h-2' : i === 1 ? 'h-3' : i === 2 ? 'h-4' : 'h-5',
              i <= (['low', 'moderate', 'high', 'critical'].indexOf(level))
                ? style.text.replace('text-', 'bg-')
                : 'bg-surface-tertiary',
            )}
          />
        ))}
      </div>
      <span className={cn('text-xs font-medium', style.text)}>{style.label}</span>
    </div>
  );
}

export default SVIIndicator;
