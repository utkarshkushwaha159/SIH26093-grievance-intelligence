/* ============================================
   Mock Data — Admin (Regions, Trends, Patterns, Audit)
   ============================================ */

import type { AdminMetrics, RegionData, EmergingPattern, AuditLogEntry, TrendDataPoint, CategoryDistribution, ResponseTimeData } from '@/types';

export const adminMetrics: AdminMetrics = {
  totalCases: 1247,
  highPriority: 189,
  delayed: 73,
  resolved: 891,
  totalOfficers: 48,
  avgResolutionDays: 6.2,
};

export const regions: RegionData[] = [
  { id: 'r1', name: 'Delhi NCR', state: 'Delhi', totalComplaints: 234, highPriority: 42, delayed: 15, resolved: 167, avgResponseDays: 4.8, categories: [{ category: 'Harassment', count: 68 }, { category: 'Corruption', count: 45 }, { category: 'Service Delay', count: 52 }, { category: 'Infrastructure', count: 38 }, { category: 'Other', count: 31 }], trend: 'increasing' },
  { id: 'r2', name: 'Maharashtra', state: 'Maharashtra', totalComplaints: 198, highPriority: 31, delayed: 12, resolved: 149, avgResponseDays: 5.2, categories: [{ category: 'Corruption', count: 52 }, { category: 'Domestic Violence', count: 28 }, { category: 'Service Delay', count: 44 }, { category: 'Fraud', count: 35 }, { category: 'Other', count: 39 }], trend: 'stable' },
  { id: 'r3', name: 'Karnataka', state: 'Karnataka', totalComplaints: 167, highPriority: 24, delayed: 9, resolved: 128, avgResponseDays: 4.1, categories: [{ category: 'Service Delay', count: 48 }, { category: 'Workplace', count: 32 }, { category: 'Harassment', count: 38 }, { category: 'Fraud', count: 25 }, { category: 'Other', count: 24 }], trend: 'decreasing' },
  { id: 'r4', name: 'Tamil Nadu', state: 'Tamil Nadu', totalComplaints: 156, highPriority: 28, delayed: 11, resolved: 112, avgResponseDays: 5.8, categories: [{ category: 'Infrastructure', count: 52 }, { category: 'Service Delay', count: 38 }, { category: 'Environmental', count: 28 }, { category: 'Corruption', count: 22 }, { category: 'Other', count: 16 }], trend: 'stable' },
  { id: 'r5', name: 'West Bengal', state: 'West Bengal', totalComplaints: 134, highPriority: 19, delayed: 8, resolved: 98, avgResponseDays: 6.5, categories: [{ category: 'Service Delay', count: 42 }, { category: 'Corruption', count: 31 }, { category: 'Fraud', count: 28 }, { category: 'Discrimination', count: 18 }, { category: 'Other', count: 15 }], trend: 'increasing' },
  { id: 'r6', name: 'Uttar Pradesh', state: 'Uttar Pradesh', totalComplaints: 189, highPriority: 35, delayed: 14, resolved: 127, avgResponseDays: 7.2, categories: [{ category: 'Harassment', count: 48 }, { category: 'Corruption', count: 42 }, { category: 'Workplace', count: 35 }, { category: 'Discrimination', count: 32 }, { category: 'Other', count: 32 }], trend: 'increasing' },
  { id: 'r7', name: 'Rajasthan', state: 'Rajasthan', totalComplaints: 89, highPriority: 12, delayed: 5, resolved: 62, avgResponseDays: 5.0, categories: [{ category: 'Discrimination', count: 28 }, { category: 'Service Delay', count: 22 }, { category: 'Infrastructure', count: 18 }, { category: 'Corruption', count: 12 }, { category: 'Other', count: 9 }], trend: 'stable' },
  { id: 'r8', name: 'Gujarat', state: 'Gujarat', totalComplaints: 80, highPriority: 10, delayed: 4, resolved: 58, avgResponseDays: 4.5, categories: [{ category: 'Environmental', count: 24 }, { category: 'Workplace', count: 20 }, { category: 'Infrastructure', count: 16 }, { category: 'Fraud', count: 12 }, { category: 'Other', count: 8 }], trend: 'decreasing' },
];

export const emergingPatterns: EmergingPattern[] = [
  { id: 'p1', title: 'Harassment complaints surge in Central Delhi', description: 'Similar harassment complaints involving local authority figures increased by 45% in Central Delhi over the last 30 days. Multiple complaints reference similar patterns of intimidation.', relatedCasesCount: 12, location: 'Central Delhi', category: 'Harassment', trend: 'increasing', severity: 'high', timeframe: 'Last 30 days', potentialBottleneck: 'Single department handling majority of cases' },
  { id: 'p2', title: 'Service delay cluster in passport offices', description: 'Passport renewal delays exceeding 3 months across Karnataka and Maharashtra, possibly indicating systemic processing backlog.', relatedCasesCount: 23, location: 'Karnataka, Maharashtra', category: 'Service Delay', trend: 'increasing', severity: 'moderate', timeframe: 'Last 60 days', potentialBottleneck: 'Regional passport office understaffed' },
  { id: 'p3', title: 'Environmental complaints in industrial zones', description: 'Rising environmental complaints in Thane and Surat industrial areas — waste dumping and water contamination.', relatedCasesCount: 8, location: 'Maharashtra, Gujarat', category: 'Environmental', trend: 'increasing', severity: 'moderate', timeframe: 'Last 45 days' },
  { id: 'p4', title: 'Online fraud targeting rural unemployed youth', description: 'Multiple fraud reports involving fake government job portals, predominantly from rural areas across UP and West Bengal.', relatedCasesCount: 15, location: 'Uttar Pradesh, West Bengal', category: 'Fraud', trend: 'increasing', severity: 'moderate', timeframe: 'Last 30 days' },
];

export const trendData: TrendDataPoint[] = [
  { date: '2026-03', complaints: 89, resolved: 72, highPriority: 14 },
  { date: '2026-04', complaints: 102, resolved: 85, highPriority: 18 },
  { date: '2026-05', complaints: 118, resolved: 98, highPriority: 22 },
  { date: '2026-06', complaints: 134, resolved: 110, highPriority: 26 },
  { date: '2026-07', complaints: 156, resolved: 128, highPriority: 31 },
  { date: '2026-08', complaints: 178, resolved: 142, highPriority: 34 },
];

export const categoryDistribution: CategoryDistribution[] = [
  { category: 'Harassment', count: 218, percentage: 17.5 },
  { category: 'Corruption', count: 204, percentage: 16.4 },
  { category: 'Service Delay', count: 246, percentage: 19.7 },
  { category: 'Infrastructure', count: 162, percentage: 13.0 },
  { category: 'Domestic Violence', count: 78, percentage: 6.3 },
  { category: 'Workplace', count: 112, percentage: 9.0 },
  { category: 'Discrimination', count: 89, percentage: 7.1 },
  { category: 'Fraud', count: 85, percentage: 6.8 },
  { category: 'Environmental', count: 53, percentage: 4.2 },
];

export const responseTimeData: ResponseTimeData[] = [
  { department: 'Grievance Cell', avgDays: 3.2, target: 5 },
  { department: 'Anti-Corruption', avgDays: 6.8, target: 7 },
  { department: 'Women & Child', avgDays: 1.9, target: 3 },
  { department: 'Infrastructure', avgDays: 8.4, target: 10 },
  { department: 'Cyber Crime', avgDays: 2.5, target: 4 },
  { department: 'Environment', avgDays: 5.6, target: 7 },
  { department: 'Passport Services', avgDays: 12.3, target: 14 },
];

export const auditLogs: AuditLogEntry[] = [
  { id: 'a1', officer: 'Rajesh Kumar', officerId: 'OFF-001', action: 'Viewed case', caseId: 'NHAA-00421', timestamp: '2026-08-30T11:00:00+05:30', reason: 'Assigned case', ipAddress: '10.0.1.45', sensitiveAccess: false },
  { id: 'a2', officer: 'Rajesh Kumar', officerId: 'OFF-001', action: 'Updated case status', caseId: 'NHAA-00421', timestamp: '2026-08-30T11:15:00+05:30', reason: 'Marked under review', ipAddress: '10.0.1.45', sensitiveAccess: false },
  { id: 'a3', officer: 'Sunita Verma', officerId: 'OFF-002', action: 'Viewed case', caseId: 'NHAA-00422', timestamp: '2026-08-30T14:10:00+05:30', reason: 'Confidential case review', ipAddress: '10.0.2.12', sensitiveAccess: true },
  { id: 'a4', officer: 'Priya Sharma', officerId: 'OFF-003', action: 'Assigned case', caseId: 'NHAA-00423', timestamp: '2026-08-28T10:00:00+05:30', reason: 'Auto-assignment', ipAddress: '10.0.3.78', sensitiveAccess: false },
  { id: 'a5', officer: 'Vikram Singh', officerId: 'OFF-006', action: 'Exported case data', caseId: 'NHAA-00426', timestamp: '2026-08-29T09:30:00+05:30', reason: 'Report generation', ipAddress: '10.0.4.22', sensitiveAccess: true },
  { id: 'a6', officer: 'Lakshmi R.', officerId: 'OFF-005', action: 'Added note', caseId: 'NHAA-00425', timestamp: '2026-08-27T15:30:00+05:30', reason: 'Investigation update', ipAddress: '10.0.5.91', sensitiveAccess: false },
  { id: 'a7', officer: 'Ananya Chatterjee', officerId: 'OFF-007', action: 'Viewed case', caseId: 'NHAA-00437', timestamp: '2026-08-26T13:00:00+05:30', reason: 'Assigned case', ipAddress: '10.0.6.33', sensitiveAccess: false },
  { id: 'a8', officer: 'Mohammad Faiz', officerId: 'OFF-008', action: 'Updated priority', caseId: 'NHAA-00431', timestamp: '2026-08-30T06:30:00+05:30', reason: 'Threat assessment update', ipAddress: '10.0.7.55', sensitiveAccess: false },
  { id: 'a9', officer: 'Admin System', officerId: 'SYS', action: 'Bulk status update', timestamp: '2026-08-30T00:00:00+05:30', reason: 'Daily batch processing', ipAddress: '10.0.0.1', sensitiveAccess: false },
  { id: 'a10', officer: 'Deepa Nair', officerId: 'OFF-009', action: 'Resolved case', caseId: 'NHAA-00435', timestamp: '2026-08-28T16:00:00+05:30', reason: 'Pension disbursed — confirmed by citizen', ipAddress: '10.0.8.14', sensitiveAccess: false },
];
