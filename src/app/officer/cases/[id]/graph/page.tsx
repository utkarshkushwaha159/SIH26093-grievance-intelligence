'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Network } from 'lucide-react';
import { PriorityBadge } from '@/components/ui/Badge';
import { getCaseById, goldenDemoCase } from '@/data/cases';
import { cn } from '@/lib/utils';

/* ============================================
   RELATIONSHIP GRAPH ⭐
   Visual case connection network.
   Current case in center, related cases around it.
   Clean, readable — NOT a complicated technical network.
   ============================================ */

export default function RelationshipGraphPage() {
  const params = useParams();
  const c = getCaseById(params.id as string) || goldenDemoCase;

  return (
    <div>
      <Link href={`/officer/cases/${c.id}`} className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary mb-5">
        <ArrowLeft className="w-4 h-4" /> Back to Case Intelligence
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-sky-50 flex items-center justify-center text-sky-500">
          <Network className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-heading-2 text-text-primary">Case Relationship Graph</h1>
          <p className="text-sm text-text-secondary">
            {c.caseId} — {c.relatedCases.length} related cases identified
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Graph Visualization */}
        <div className="lg:col-span-2 bg-surface-white rounded-xl border border-border-light p-6 min-h-[500px] flex items-center justify-center">
          <RelationshipGraphSVG
            currentCase={{ id: c.caseId, category: c.categoryLabel, region: c.location.region }}
            relatedCases={c.relatedCases.map(rc => ({
              id: rc.caseId,
              similarity: rc.similarity,
              category: rc.category.replace(/_/g, ' '),
              status: rc.status,
              priority: rc.priority,
            }))}
          />
        </div>

        {/* Details Panel */}
        <div className="space-y-4">
          {/* Current Case */}
          <div className="bg-brand-50 rounded-xl border border-brand-200 p-5">
            <p className="text-caption text-brand-600 mb-2">CURRENT CASE</p>
            <p className="font-mono text-lg font-bold text-brand-700">{c.caseId}</p>
            <p className="text-sm text-brand-600 mt-1">{c.categoryLabel}</p>
            <p className="text-xs text-brand-500 mt-0.5">{c.location.region}</p>
          </div>

          {/* Related Cases */}
          {c.relatedCases.map((rc) => (
            <div key={rc.id} className="bg-surface-white rounded-xl border border-border-light p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-sm font-semibold text-text-primary">{rc.caseId}</span>
                <span className="text-sm font-bold text-brand-600">{rc.similarity}%</span>
              </div>
              <p className="text-sm text-text-secondary mb-3">{rc.summary}</p>

              <div className="mb-3">
                <p className="text-xs font-semibold text-text-primary mb-1.5">Shared Factors</p>
                <div className="flex flex-wrap gap-1.5">
                  {rc.sharedFactors.map((f, i) => (
                    <span key={i} className="px-2 py-1 bg-sky-50 text-sky-600 text-xs rounded-md">{f}</span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <PriorityBadge priority={rc.priority} />
                <span className="text-xs text-text-tertiary capitalize">{rc.status.replace(/_/g, ' ')}</span>
              </div>
            </div>
          ))}

          {c.relatedCases.length === 0 && (
            <div className="bg-surface-white rounded-xl border border-border-light p-8 text-center">
              <Network className="w-8 h-8 text-text-tertiary mx-auto mb-2" />
              <p className="text-sm text-text-secondary">No related cases found</p>
            </div>
          )}

          <p className="text-xs text-text-tertiary text-center">
            AI-identified relationships. Authorized human review required.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================
   SVG Relationship Graph Component
   ============================================ */

function RelationshipGraphSVG({ currentCase, relatedCases }: {
  currentCase: { id: string; category: string; region: string };
  relatedCases: { id: string; similarity: number; category: string; status: string; priority: string }[];
}) {
  const centerX = 300;
  const centerY = 250;
  const radius = 160;

  // Position related cases in a circle around the center
  const positions = relatedCases.map((_, i) => {
    const angle = (i * 2 * Math.PI) / Math.max(relatedCases.length, 1) - Math.PI / 2;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  return (
    <svg viewBox="0 0 600 500" className="w-full h-auto max-w-xl" aria-label="Case relationship graph">
      {/* Background decoration */}
      <circle cx={centerX} cy={centerY} r="200" fill="none" stroke="#e8e5e1" strokeWidth="0.5" strokeDasharray="4 6" />
      <circle cx={centerX} cy={centerY} r="120" fill="none" stroke="#e8e5e1" strokeWidth="0.5" strokeDasharray="4 6" />

      {/* Connection lines */}
      {positions.map((pos, i) => {
        const rc = relatedCases[i];
        const opacity = rc.similarity / 100;
        return (
          <g key={`line-${i}`}>
            <line
              x1={centerX} y1={centerY}
              x2={pos.x} y2={pos.y}
              stroke="#a9dfd4"
              strokeWidth={1 + (rc.similarity / 50)}
              opacity={opacity}
              className="animate-fade-in"
              style={{ animationDelay: `${i * 200}ms` }}
            />
            {/* Similarity label on line */}
            <text
              x={(centerX + pos.x) / 2}
              y={(centerY + pos.y) / 2 - 8}
              textAnchor="middle"
              className="fill-brand-600"
              style={{ fontSize: '11px', fontWeight: 600 }}
            >
              {rc.similarity}%
            </text>
          </g>
        );
      })}

      {/* Center node — Current Case */}
      <g className="animate-fade-in-scale">
        <circle cx={centerX} cy={centerY} r="50" fill="#f0f9f7" stroke="#2f8f80" strokeWidth="2.5" />
        <circle cx={centerX} cy={centerY} r="56" fill="none" stroke="#2f8f80" strokeWidth="1" opacity="0.3" className="animate-breathe" />
        <text x={centerX} y={centerY - 8} textAnchor="middle" className="fill-brand-700" style={{ fontSize: '13px', fontWeight: 700 }}>
          {currentCase.id}
        </text>
        <text x={centerX} y={centerY + 10} textAnchor="middle" className="fill-text-secondary" style={{ fontSize: '10px' }}>
          {currentCase.category}
        </text>
        <text x={centerX} y={centerY + 24} textAnchor="middle" className="fill-text-tertiary" style={{ fontSize: '9px' }}>
          {currentCase.region}
        </text>
      </g>

      {/* Related case nodes */}
      {positions.map((pos, i) => {
        const rc = relatedCases[i];
        const nodeColor = rc.priority === 'critical' ? '#b91c1c' : rc.priority === 'high' ? '#e04d3a' : rc.priority === 'moderate' ? '#e69c1a' : '#4d8a4d';
        const bgColor = rc.priority === 'critical' ? '#fef2f2' : rc.priority === 'high' ? '#fff5f3' : rc.priority === 'moderate' ? '#fffbf0' : '#f3f7f3';

        return (
          <g key={`node-${i}`} className="animate-fade-in" style={{ animationDelay: `${i * 150 + 300}ms` }}>
            <circle cx={pos.x} cy={pos.y} r="38" fill={bgColor} stroke={nodeColor} strokeWidth="1.5" />
            <text x={pos.x} y={pos.y - 6} textAnchor="middle" fill={nodeColor} style={{ fontSize: '11px', fontWeight: 700 }}>
              {rc.id}
            </text>
            <text x={pos.x} y={pos.y + 10} textAnchor="middle" className="fill-text-secondary" style={{ fontSize: '9px' }}>
              {rc.category}
            </text>
            <text x={pos.x} y={pos.y + 22} textAnchor="middle" className="fill-text-tertiary" style={{ fontSize: '8px' }}>
              {rc.status.replace(/_/g, ' ')}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
