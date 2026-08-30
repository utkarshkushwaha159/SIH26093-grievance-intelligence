/* ============================================
   TypeScript Types — Case Domain
   ============================================ */

export type CaseStatus =
  | 'received'
  | 'ai_processing'
  | 'assessed'
  | 'assigned'
  | 'under_review'
  | 'action_taken'
  | 'resolved'
  | 'closed';

export type PriorityLevel = 'low' | 'moderate' | 'high' | 'critical';

export type UrgencyLevel = 'low' | 'moderate' | 'high' | 'critical';

export type ReportingMode = 'voice' | 'text' | 'form' | 'silent';

export type ComplaintCategory =
  | 'harassment'
  | 'corruption'
  | 'service_delay'
  | 'infrastructure'
  | 'domestic_violence'
  | 'workplace'
  | 'discrimination'
  | 'fraud'
  | 'environmental'
  | 'other';

export interface CaseTimeline {
  id: string;
  status: CaseStatus;
  label: string;
  description: string;
  timestamp: string;
  actor?: string;
  isCompleted: boolean;
  isCurrent: boolean;
}

export interface AISignal {
  label: string;
  type: 'language' | 'content' | 'behavioral' | 'contextual';
  severity: 'low' | 'moderate' | 'high';
}

export interface SVIBreakdown {
  score: number;
  label: string;
  disclaimer: string;
  factors: {
    name: string;
    contribution: number;
    description: string;
  }[];
}

export interface ExplainablePriority {
  totalScore: number;
  factors: {
    name: string;
    score: number;
    maxScore: number;
    description: string;
  }[];
  model: string;
  disclaimer: string;
}

export interface DelayRisk {
  percentage: number;
  level: PriorityLevel;
  contributingFactors: string[];
  possibleInterventions: string[];
  disclaimer: string;
}

export interface RelatedCase {
  id: string;
  caseId: string;
  similarity: number;
  category: ComplaintCategory;
  sharedFactors: string[];
  status: CaseStatus;
  priority: PriorityLevel;
  summary: string;
  date: string;
  region: string;
}

export interface AICaseBrief {
  summary: string;
  keyFacts: string[];
  suggestedCategory: ComplaintCategory;
  suggestedAuthority: string;
  suggestedActions: string[];
  whyFlagged: string[];
  disclaimer: string;
}

export interface GrievanceCase {
  id: string;
  caseId: string;
  citizenId: string;
  category: ComplaintCategory;
  categoryLabel: string;
  title: string;
  description: string;
  incidentDate: string;
  reportDate: string;
  location: {
    region: string;
    district: string;
    state: string;
  };
  status: CaseStatus;
  statusLabel: string;
  priority: PriorityLevel;
  urgency: UrgencyLevel;
  reportingMode: ReportingMode;
  svi: SVIBreakdown;
  explainablePriority: ExplainablePriority;
  delayRisk: DelayRisk;
  aiBrief: AICaseBrief;
  signals: AISignal[];
  relatedCases: RelatedCase[];
  timeline: CaseTimeline[];
  assignedOfficerId?: string;
  assignedOfficerName?: string;
  assignedDepartment?: string;
  documents: { name: string; type: string; date: string }[];
  communications: { from: string; message: string; date: string }[];
  isConfidential: boolean;
  language: string;
  transcript?: string;
}

export interface CaseListItem {
  id: string;
  caseId: string;
  category: ComplaintCategory;
  categoryLabel: string;
  title: string;
  status: CaseStatus;
  statusLabel: string;
  priority: PriorityLevel;
  urgency: UrgencyLevel;
  sviScore: number;
  delayRiskPercentage: number;
  reportingMode: ReportingMode;
  reportDate: string;
  lastUpdate: string;
  region: string;
  assignedOfficerName?: string;
  isConfidential: boolean;
}
