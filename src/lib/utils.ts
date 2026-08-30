/* ============================================
   Utility Functions
   ============================================ */

import type { CaseStatus, PriorityLevel, UrgencyLevel, ComplaintCategory, ReportingMode } from '@/types';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Format a date string into a deterministic human-readable format.
 */
export function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  const day = date.getDate();
  const month = MONTH_NAMES[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

/**
 * Format a date string into relative time or clean date representation.
 */
export function formatRelativeTime(dateStr: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  const day = date.getDate();
  const month = MONTH_NAMES[date.getMonth()];
  return `${day} ${month}`;
}

/**
 * Format time deterministically as HH:MM AM/PM
 */
export function formatTime(dateStr: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return '';
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  return `${hours}:${minutes} ${ampm}`;
}

/**
 * Get status label from status key.
 */
export function getStatusLabel(status: CaseStatus): string {
  const labels: Record<CaseStatus, string> = {
    received: 'Received',
    ai_processing: 'AI Processing',
    assessed: 'Assessed',
    assigned: 'Assigned',
    under_review: 'Under Review',
    action_taken: 'Action Taken',
    resolved: 'Resolved',
    closed: 'Closed',
  };
  return labels[status];
}

/**
 * Get priority label
 */
export function getPriorityLabel(priority: PriorityLevel): string {
  const labels: Record<PriorityLevel, string> = {
    low: 'Low',
    moderate: 'Moderate',
    high: 'High',
    critical: 'Critical',
  };
  return labels[priority];
}

/**
 * Get urgency label
 */
export function getUrgencyLabel(urgency: UrgencyLevel): string {
  return getPriorityLabel(urgency);
}

/**
 * Get category label
 */
export function getCategoryLabel(category: ComplaintCategory): string {
  const labels: Record<ComplaintCategory, string> = {
    harassment: 'Harassment',
    corruption: 'Corruption',
    service_delay: 'Service Delay',
    infrastructure: 'Infrastructure',
    domestic_violence: 'Domestic Violence',
    workplace: 'Workplace Issues',
    discrimination: 'Discrimination',
    fraud: 'Fraud',
    environmental: 'Environmental',
    other: 'Other',
  };
  return labels[category];
}

/**
 * Get reporting mode label
 */
export function getReportingModeLabel(mode: ReportingMode): string {
  const labels: Record<ReportingMode, string> = {
    voice: 'Voice Report',
    text: 'Text Report',
    form: 'Form Submission',
    silent: 'Discreet Report',
  };
  return labels[mode];
}

/**
 * Get color class name based on priority level.
 */
export function getPriorityColor(priority: PriorityLevel): string {
  const colors: Record<PriorityLevel, string> = {
    low: 'text-status-low',
    moderate: 'text-status-moderate',
    high: 'text-status-high',
    critical: 'text-status-critical',
  };
  return colors[priority];
}

/**
 * Get background color class based on priority level.
 */
export function getPriorityBgColor(priority: PriorityLevel): string {
  const colors: Record<PriorityLevel, string> = {
    low: 'bg-status-low-bg',
    moderate: 'bg-status-moderate-bg',
    high: 'bg-status-high-bg',
    critical: 'bg-status-critical-bg',
  };
  return colors[priority];
}

/**
 * Join class names, filtering out falsy values.
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Generate a random case ID.
 */
export function generateCaseId(): string {
  const num = Math.floor(Math.random() * 900) + 100;
  return `NHAA-00${num}`;
}

/**
 * Format a number as a percentage string.
 */
export function formatPercentage(value: number): string {
  return `${Math.round(value)}%`;
}

/**
 * Format seconds as MM:SS
 */
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Truncate text to a certain length.
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '…';
}

/**
 * Simulate an async delay for demo purposes.
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
