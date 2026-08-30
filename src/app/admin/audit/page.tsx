'use client';

import React from 'react';
import { Shield, Eye, FileText, Lock, User, AlertTriangle } from 'lucide-react';
import { auditLogs } from '@/data/admin';
import { formatDate, formatTime, cn } from '@/lib/utils';

export default function AuditSecurityPage() {
  return (
    <div>
      <h1 className="text-heading-1 text-text-primary mb-1">Audit & Security</h1>
      <p className="text-body text-text-secondary mb-8">Access controls, audit trails, and data privacy oversight.</p>

      {/* RBAC Section */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {[
          {
            icon: <User className="w-5 h-5" />,
            title: 'Role-Based Access (RBAC)',
            items: ['Citizens: own cases only', 'Officers: assigned cases + related intelligence', 'Admin: aggregated analytics + audit logs', 'System: automated processing with audit trail'],
          },
          {
            icon: <Lock className="w-5 h-5" />,
            title: 'Data Protection',
            items: ['Pseudonymized citizen IDs in analytics', 'Encrypted data in transit and at rest', 'Automatic session management', 'Sensitive-access logging'],
          },
          {
            icon: <Eye className="w-5 h-5" />,
            title: 'Privacy Controls',
            items: ['Confidential case handling for Silent Mode', 'Minimal data collection principle', 'Right to data correction', 'Transparent AI processing disclosure'],
          },
        ].map((section, i) => (
          <div key={i} className="bg-surface-white rounded-xl border border-border-light p-5">
            <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600 mb-4">
              {section.icon}
            </div>
            <h2 className="text-sm font-semibold text-text-primary mb-3">{section.title}</h2>
            <ul className="space-y-2">
              {section.items.map((item, j) => (
                <li key={j} className="text-sm text-text-secondary flex items-start gap-2">
                  <Shield className="w-3 h-3 text-brand-400 mt-1 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Audit Logs */}
      <div className="bg-surface-white rounded-xl border border-border-light overflow-hidden">
        <div className="px-5 py-4 border-b border-border-light flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-text-tertiary" />
            <h2 className="text-sm font-semibold text-text-primary">Audit Log</h2>
          </div>
          <span className="text-xs text-text-tertiary">{auditLogs.length} entries</span>
        </div>

        {/* Table Header */}
        <div className="hidden lg:grid grid-cols-12 gap-4 px-5 py-2 border-b border-border-light text-xs text-text-tertiary font-medium bg-surface-primary">
          <div className="col-span-2">Officer</div>
          <div className="col-span-2">Action</div>
          <div className="col-span-1">Case</div>
          <div className="col-span-2">Timestamp</div>
          <div className="col-span-3">Reason</div>
          <div className="col-span-1">IP</div>
          <div className="col-span-1">Sensitive</div>
        </div>

        {/* Rows */}
        {auditLogs.map((log) => (
          <div key={log.id} className={cn(
            'grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-4 px-5 py-3 border-b border-border-light last:border-b-0',
            'hover:bg-surface-primary transition-colors',
            log.sensitiveAccess && 'bg-amber-50/30',
          )}>
            <div className="lg:col-span-2">
              <p className="text-sm font-medium text-text-primary">{log.officer}</p>
              <p className="text-xs text-text-tertiary lg:hidden">{log.action}</p>
            </div>
            <div className="lg:col-span-2 hidden lg:block text-sm text-text-secondary">{log.action}</div>
            <div className="lg:col-span-1 font-mono text-xs text-text-tertiary">{log.caseId || '—'}</div>
            <div className="lg:col-span-2 text-xs text-text-tertiary">
              {formatDate(log.timestamp)} • {formatTime(log.timestamp)}
            </div>
            <div className="lg:col-span-3 text-sm text-text-secondary hidden lg:block">{log.reason}</div>
            <div className="lg:col-span-1 text-xs text-text-tertiary font-mono hidden lg:block">{log.ipAddress}</div>
            <div className="lg:col-span-1 hidden lg:block">
              {log.sensitiveAccess && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-600 text-xs font-medium rounded">
                  <AlertTriangle className="w-3 h-3" /> Yes
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
