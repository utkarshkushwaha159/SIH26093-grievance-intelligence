/* ============================================
   TypeScript Types — Admin Domain
   ============================================ */

export interface AdminMetrics {
  totalCases: number;
  highPriority: number;
  delayed: number;
  resolved: number;
  totalOfficers: number;
  avgResolutionDays: number;
}

export interface RegionData {
  id: string;
  name: string;
  state: string;
  totalComplaints: number;
  highPriority: number;
  delayed: number;
  resolved: number;
  avgResponseDays: number;
  categories: { category: string; count: number }[];
  trend: 'increasing' | 'stable' | 'decreasing';
}

export interface EmergingPattern {
  id: string;
  title: string;
  description: string;
  relatedCasesCount: number;
  location: string;
  category: string;
  trend: 'increasing' | 'stable';
  severity: 'low' | 'moderate' | 'high';
  timeframe: string;
  potentialBottleneck?: string;
}

export interface AuditLogEntry {
  id: string;
  officer: string;
  officerId: string;
  action: string;
  caseId?: string;
  timestamp: string;
  reason: string;
  ipAddress: string;
  sensitiveAccess: boolean;
}

export interface TrendDataPoint {
  date: string;
  complaints: number;
  resolved: number;
  highPriority: number;
}

export interface CategoryDistribution {
  category: string;
  count: number;
  percentage: number;
}

export interface ResponseTimeData {
  department: string;
  avgDays: number;
  target: number;
}
