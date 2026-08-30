'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { formatDate, formatTime } from '@/lib/utils';
import type { CaseTimeline as CaseTimelineType } from '@/types';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

/* ============================================
   CaseTimeline — Vertical timeline
   ============================================ */

interface CaseTimelineProps {
  events: CaseTimelineType[];
  className?: string;
}

export function CaseTimeline({ events, className }: CaseTimelineProps) {
  return (
    <div className={cn('relative', className)}>
      {events.map((event, index) => (
        <div key={event.id} className="relative flex gap-4 pb-8 last:pb-0">
          {/* Connecting line */}
          {index < events.length - 1 && (
            <div className={cn(
              'absolute left-[15px] top-8 w-0.5 h-[calc(100%-24px)]',
              event.isCompleted ? 'bg-brand-300' : 'bg-border-light',
            )} />
          )}

          {/* Icon */}
          <div className="relative z-10 flex-shrink-0 mt-0.5">
            {event.isCompleted ? (
              <CheckCircle2 className="w-8 h-8 text-brand-500" />
            ) : event.isCurrent ? (
              <div className="w-8 h-8 rounded-full border-2 border-brand-500 bg-brand-50 flex items-center justify-center">
                <Clock className="w-4 h-4 text-brand-600" />
              </div>
            ) : (
              <Circle className="w-8 h-8 text-border-medium" />
            )}
          </div>

          {/* Content */}
          <div className={cn('flex-1 min-w-0', event.isCurrent && 'animate-fade-in')}>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className={cn(
                'text-sm font-semibold',
                event.isCompleted || event.isCurrent ? 'text-text-primary' : 'text-text-tertiary',
              )}>
                {event.label}
              </h4>
              {event.isCurrent && (
                <span className="px-2 py-0.5 bg-brand-50 text-brand-600 text-xs font-medium rounded-full">
                  Current
                </span>
              )}
            </div>
            {event.description && (
              <p className="text-sm text-text-secondary mt-0.5">{event.description}</p>
            )}
            <div className="flex items-center gap-3 mt-1 text-xs text-text-tertiary">
              {event.timestamp && (
                <span>{formatDate(event.timestamp)} • {formatTime(event.timestamp)}</span>
              )}
              {event.actor && <span>by {event.actor}</span>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CaseTimeline;
