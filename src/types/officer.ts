/* ============================================
   TypeScript Types — Officer Domain
   ============================================ */

export interface Officer {
  id: string;
  name: string;
  designation: string;
  department: string;
  region: string;
  email: string;
  activeCases: number;
  resolvedCases: number;
  avgResponseTime: string;
  isAvailable: boolean;
}

export interface OfficerMetrics {
  totalCases: number;
  highPriority: number;
  delayRisk: number;
  pendingReview: number;
  resolvedThisWeek: number;
  avgResponseTimeHours: number;
}
