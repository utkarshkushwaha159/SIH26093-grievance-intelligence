/* ============================================
   App-wide Constants
   ============================================ */

export const APP_NAME = 'NHAA Grievance Intelligence';
export const APP_TAGLINE = 'Respond Now. Understand Deeply. Act Proactively.';
export const APP_DESCRIPTION = 'An AI-assisted grievance intelligence platform that adapts to the situation of the person reporting — from immediate distress support to intelligent case analysis.';

export const AI_DISCLAIMER = 'AI-assisted indicator — human review required.';
export const PROTOTYPE_LABEL = 'Prototype prioritization model';
export const SVI_LABEL = 'Prototype Vulnerability Signal';
export const SVI_DISCLAIMER = 'AI-assisted indicator. Not a medical diagnosis or clinical assessment. Human review required.';

export const OFFICER_DECISION_LABEL = 'AI suggestion — officer decision required.';
export const ADMIN_REVIEW_LABEL = 'AI-generated suggestions for authorized human review.';

export const SILENT_MODE_DISCLAIMER = 'Designed for discreet interaction. Device-level privacy cannot be guaranteed.';

export const COMPLAINT_CATEGORIES = [
  { value: 'harassment', label: 'Harassment' },
  { value: 'corruption', label: 'Corruption' },
  { value: 'service_delay', label: 'Service Delay' },
  { value: 'infrastructure', label: 'Infrastructure' },
  { value: 'domestic_violence', label: 'Domestic Violence' },
  { value: 'workplace', label: 'Workplace Issues' },
  { value: 'discrimination', label: 'Discrimination' },
  { value: 'fraud', label: 'Fraud' },
  { value: 'environmental', label: 'Environmental' },
  { value: 'other', label: 'Other' },
] as const;

export const REGIONS = [
  'Delhi NCR',
  'Maharashtra',
  'Karnataka',
  'Tamil Nadu',
  'West Bengal',
  'Uttar Pradesh',
  'Rajasthan',
  'Gujarat',
] as const;

export const NAV_CITIZEN = [
  { label: 'Home', href: '/citizen', icon: 'Home' },
  { label: 'Report', href: '/citizen/report', icon: 'MessageSquarePlus' },
  { label: 'My Cases', href: '/citizen/cases', icon: 'FileText' },
  { label: 'Support', href: '/citizen/support', icon: 'HelpCircle' },
] as const;

export const NAV_OFFICER = [
  { label: 'Dashboard', href: '/officer', icon: 'LayoutDashboard' },
  { label: 'Priority Queue', href: '/officer/queue', icon: 'ListOrdered' },
  { label: 'Cases', href: '/officer/cases', icon: 'FolderOpen' },
  { label: 'Intelligence', href: '/officer/intelligence', icon: 'Network' },
  { label: 'Analytics', href: '/officer/analytics', icon: 'BarChart3' },
] as const;

export const NAV_ADMIN = [
  { label: 'Overview', href: '/admin', icon: 'LayoutDashboard' },
  { label: 'Cases', href: '/admin/cases', icon: 'FolderOpen' },
  { label: 'Patterns', href: '/admin/trends', icon: 'TrendingUp' },
  { label: 'Regions', href: '/admin/regions', icon: 'Map' },
  { label: 'Analytics', href: '/admin/risk', icon: 'BarChart3' },
  { label: 'Audit', href: '/admin/audit', icon: 'Shield' },
] as const;

export const AI_PROCESSING_MESSAGES = [
  'Understanding your message…',
  'Extracting key details…',
  'Analyzing urgency indicators…',
  'Checking related cases…',
  'Connecting with historical intelligence…',
  'Preparing your case brief…',
] as const;

export const BREATHING_STEPS = [
  { instruction: 'Breathe in slowly…', duration: 4 },
  { instruction: 'Hold gently…', duration: 4 },
  { instruction: 'Breathe out slowly…', duration: 6 },
  { instruction: 'Rest…', duration: 2 },
] as const;
