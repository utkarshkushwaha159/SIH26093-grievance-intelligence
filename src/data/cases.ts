/* ============================================
   Mock Data — Grievance Cases
   20 citizen cases + 55 historical cases
   Fully deterministic data (SSR & Hydration safe)
   Includes the golden demo scenario case
   ============================================ */

import type { GrievanceCase, CaseListItem, ComplaintCategory, PriorityLevel, CaseStatus, ReportingMode } from '@/types';

// ---- Golden Demo Case (NHAA-00421) ----
export const goldenDemoCase: GrievanceCase = {
  id: '1',
  caseId: 'NHAA-00421',
  citizenId: 'CIT-001',
  category: 'harassment',
  categoryLabel: 'Harassment',
  title: 'Repeated harassment and threats from local authority figure',
  description: 'The complainant reports repeated harassment and threatening behavior from a local official over the past several weeks. The situation has been escalating, and the complainant fears for their safety. Previous complaints to local authorities have gone unaddressed.',
  incidentDate: '2026-08-25',
  reportDate: '2026-08-30T10:30:00+05:30',
  location: { region: 'Delhi NCR', district: 'Central Delhi', state: 'Delhi' },
  status: 'under_review',
  statusLabel: 'Under Review',
  priority: 'high',
  urgency: 'high',
  reportingMode: 'voice',
  svi: {
    score: 82,
    label: 'High',
    disclaimer: 'AI-assisted indicator. Not a medical diagnosis or clinical assessment. Human review required.',
    factors: [
      { name: 'Fear-related language', contribution: 28, description: 'Multiple fear-related expressions detected in speech' },
      { name: 'Threat-related content', contribution: 24, description: 'Direct references to threats from authority figure' },
      { name: 'Repeated incident', contribution: 18, description: 'Complainant describes escalating pattern over weeks' },
      { name: 'Previous unresolved complaints', contribution: 12, description: 'Prior complaints were not addressed' },
    ],
  },
  explainablePriority: {
    totalScore: 87,
    factors: [
      { name: 'High vulnerability indicators', score: 25, maxScore: 30, description: 'SVI of 82 indicates elevated vulnerability' },
      { name: 'Threat-related content', score: 20, maxScore: 25, description: 'Direct threat language detected in complaint' },
      { name: 'Related historical cases', score: 18, maxScore: 20, description: '3 similar cases found in the same region' },
      { name: 'Location pattern', score: 14, maxScore: 15, description: 'Region shows increasing harassment complaints' },
      { name: 'Potential delay risk', score: 10, maxScore: 10, description: 'High officer workload in assigned department' },
    ],
    model: 'Prototype prioritization model',
    disclaimer: 'AI-generated priority score. Not a legal determination. Authorized human review required.',
  },
  delayRisk: {
    percentage: 76,
    level: 'high',
    contributingFactors: [
      'High officer workload in Central Delhi division',
      'Missing witness statement',
      '2 similar cases pending in same department',
    ],
    possibleInterventions: [
      'Request missing witness information from complainant',
      'Escalate to supervisor for expedited review',
      'Consider reassignment to less burdened officer',
    ],
    disclaimer: 'AI-generated suggestions for authorized human review.',
  },
  aiBrief: {
    summary: 'Citizen reports repeated harassment and threatening behavior from a local government official in Central Delhi over the past several weeks. The situation has been escalating, with previous complaints to local authorities going unaddressed. The complainant expressed fear for their safety during voice reporting. Three similar historical cases have been identified in the same region.',
    keyFacts: [
      'Repeated harassment by local government official',
      'Escalating threats over several weeks',
      'Previous complaints unaddressed',
      'Complainant reports fear for personal safety',
      'Voice report in Hindi with elevated distress indicators',
    ],
    suggestedCategory: 'harassment',
    suggestedAuthority: 'District Grievance Officer — Central Delhi',
    suggestedActions: [
      'Immediate supervisor review due to threat indicators',
      'Request witness statement for additional evidence',
      'Cross-reference with related cases NHAA-00381, NHAA-00342',
      'Consider protective measures advisory',
    ],
    whyFlagged: [
      'High urgency — threat-related language detected',
      'Fear-related language in voice report',
      'Repeated incident pattern described',
      'Similar historical cases found in region',
      'Previous complaints went unaddressed — risk of systemic issue',
    ],
    disclaimer: 'AI-generated case brief. All determinations must be made by authorized human officers.',
  },
  signals: [
    { label: 'Fear-related language', type: 'language', severity: 'high' },
    { label: 'Threat-related terms', type: 'content', severity: 'high' },
    { label: 'Repeated incident described', type: 'content', severity: 'moderate' },
    { label: 'Elevated urgency in speech patterns', type: 'behavioral', severity: 'moderate' },
    { label: 'Previous unresolved complaints mentioned', type: 'contextual', severity: 'high' },
  ],
  relatedCases: [
    {
      id: 'r1', caseId: 'NHAA-00381', similarity: 91, category: 'harassment',
      sharedFactors: ['Same region', 'Similar authority figure involvement', 'Similar timeline'],
      status: 'under_review', priority: 'high', summary: 'Harassment by local administrative official — repeated complaints from different citizen.',
      date: '2026-08-15', region: 'Delhi NCR',
    },
    {
      id: 'r2', caseId: 'NHAA-00342', similarity: 87, category: 'harassment',
      sharedFactors: ['Same district', 'Similar incident type', 'Unaddressed prior complaints'],
      status: 'assigned', priority: 'moderate', summary: 'Intimidation by local authority regarding land dispute — threatening behavior reported.',
      date: '2026-07-28', region: 'Delhi NCR',
    },
    {
      id: 'r3', caseId: 'NHAA-00291', similarity: 81, category: 'harassment',
      sharedFactors: ['Similar wording patterns', 'Same region', 'Escalating behavior described'],
      status: 'resolved', priority: 'high', summary: 'Repeated threats from government official — case resolved after supervisor intervention.',
      date: '2026-06-10', region: 'Delhi NCR',
    },
  ],
  timeline: [
    { id: 't1', status: 'received', label: 'Complaint Received', description: 'Voice report submitted in Hindi', timestamp: '2026-08-30T10:30:00+05:30', isCompleted: true, isCurrent: false },
    { id: 't2', status: 'ai_processing', label: 'AI Assessment Completed', description: 'Category: Harassment. SVI: 82 (High). 3 related cases identified.', timestamp: '2026-08-30T10:31:00+05:30', isCompleted: true, isCurrent: false },
    { id: 't3', status: 'assigned', label: 'Case Assigned', description: 'Assigned to Officer Rajesh Kumar, Central Delhi Division', timestamp: '2026-08-30T10:45:00+05:30', actor: 'System', isCompleted: true, isCurrent: false },
    { id: 't4', status: 'under_review', label: 'Officer Reviewing', description: 'Case is under active review by assigned officer', timestamp: '2026-08-30T11:00:00+05:30', actor: 'Officer Rajesh Kumar', isCompleted: false, isCurrent: true },
    { id: 't5', status: 'action_taken', label: 'Action Pending', description: '', timestamp: '', isCompleted: false, isCurrent: false },
    { id: 't6', status: 'resolved', label: 'Resolution', description: '', timestamp: '', isCompleted: false, isCurrent: false },
  ],
  assignedOfficerId: 'OFF-001',
  assignedOfficerName: 'Rajesh Kumar',
  assignedDepartment: 'Central Delhi Grievance Division',
  documents: [
    { name: 'Voice Recording', type: 'audio', date: '2026-08-30' },
    { name: 'AI Transcript', type: 'document', date: '2026-08-30' },
  ],
  communications: [
    { from: 'System', message: 'Your complaint has been received and is being reviewed.', date: '2026-08-30T10:32:00+05:30' },
    { from: 'Officer Rajesh Kumar', message: 'We are reviewing your case with priority. Please provide any additional documentation if available.', date: '2026-08-30T11:15:00+05:30' },
  ],
  isConfidential: false,
  language: 'Hindi',
  transcript: 'मुझे पिछले कुछ दिनों से एक स्थानीय अधिकारी से बहुत परेशानी हो रही है। वो बार-बार धमकी दे रहे हैं और मैंने पहले भी शिकायत की थी लेकिन कोई कार्रवाई नहीं हुई। मुझे अपनी सुरक्षा की चिंता है…',
};

// ---- Silent Mode Demo Case ----
export const silentDemoCase: GrievanceCase = {
  id: '2',
  caseId: 'NHAA-00422',
  citizenId: 'CIT-002',
  category: 'domestic_violence',
  categoryLabel: 'Domestic Violence',
  title: 'Discreet report — safety concern at home',
  description: 'Citizen reported through Silent Distress Mode indicating they feel unsafe at home. Selected urgency: High. Minimal text provided for safety.',
  incidentDate: '2026-08-30',
  reportDate: '2026-08-30T14:00:00+05:30',
  location: { region: 'Maharashtra', district: 'Mumbai Suburban', state: 'Maharashtra' },
  status: 'assessed',
  statusLabel: 'Assessed',
  priority: 'critical',
  urgency: 'critical',
  reportingMode: 'silent',
  svi: {
    score: 91,
    label: 'Critical',
    disclaimer: 'AI-assisted indicator. Not a medical diagnosis or clinical assessment. Human review required.',
    factors: [
      { name: 'Explicit safety concern', contribution: 35, description: 'Citizen selected "I FEEL UNSAFE" in Silent Mode' },
      { name: 'Discreet reporting mode used', contribution: 25, description: 'Use of Silent Mode indicates potential risk in open reporting' },
      { name: 'High urgency selection', contribution: 20, description: 'Citizen indicated high urgency' },
      { name: 'Domestic situation indicators', contribution: 11, description: 'Category and context suggest domestic situation' },
    ],
  },
  explainablePriority: {
    totalScore: 93,
    factors: [
      { name: 'Explicit safety concern', score: 28, maxScore: 30, description: 'Citizen indicated feeling unsafe' },
      { name: 'Silent Mode reporting', score: 22, maxScore: 25, description: 'Discreet mode used — potential reporting risk' },
      { name: 'Critical urgency', score: 20, maxScore: 20, description: 'Citizen selected highest urgency' },
      { name: 'Domestic violence category', score: 15, maxScore: 15, description: 'Category associated with immediate risk' },
      { name: 'Delay risk assessment', score: 8, maxScore: 10, description: 'Time-sensitive situation' },
    ],
    model: 'Prototype prioritization model',
    disclaimer: 'AI-generated priority score. Not a legal determination. Authorized human review required.',
  },
  delayRisk: {
    percentage: 85,
    level: 'critical',
    contributingFactors: ['Time-sensitive safety concern', 'Limited information due to discreet reporting', 'Requires immediate outreach protocol'],
    possibleInterventions: ['Immediate supervisor notification', 'Activate confidential outreach protocol', 'Coordinate with local support services'],
    disclaimer: 'AI-generated suggestions for authorized human review.',
  },
  aiBrief: {
    summary: 'Citizen used Silent Distress Mode to report a safety concern. Selected "I FEEL UNSAFE" and indicated high urgency. Limited details provided due to the discreet nature of reporting. Category assessed as domestic violence based on available indicators.',
    keyFacts: ['Silent Distress Mode used', 'Citizen indicated feeling unsafe', 'High urgency selected', 'Domestic situation suspected', 'Minimal text provided for safety'],
    suggestedCategory: 'domestic_violence',
    suggestedAuthority: 'Women & Child Safety Unit — Mumbai',
    suggestedActions: ['Immediate confidential outreach', 'Supervisor notification', 'Coordinate with local support services'],
    whyFlagged: ['Silent Distress Mode activation', 'Explicit unsafe status selected', 'Critical urgency level', 'Domestic violence indicators'],
    disclaimer: 'AI-generated case brief. All determinations must be made by authorized human officers.',
  },
  signals: [
    { label: 'Silent Mode activated', type: 'behavioral', severity: 'high' },
    { label: 'Explicit unsafe indication', type: 'content', severity: 'high' },
    { label: 'Critical urgency selected', type: 'content', severity: 'high' },
  ],
  relatedCases: [],
  timeline: [
    { id: 't1', status: 'received', label: 'Discreet Report Received', description: 'Silent Distress Mode — confidential handling', timestamp: '2026-08-30T14:00:00+05:30', isCompleted: true, isCurrent: false },
    { id: 't2', status: 'ai_processing', label: 'AI Assessment Completed', description: 'Category: Domestic Violence. SVI: 91 (Critical).', timestamp: '2026-08-30T14:01:00+05:30', isCompleted: true, isCurrent: false },
    { id: 't3', status: 'assessed', label: 'Awaiting Assignment', description: 'Flagged for immediate confidential handling', timestamp: '2026-08-30T14:02:00+05:30', isCompleted: false, isCurrent: true },
  ],
  documents: [],
  communications: [],
  isConfidential: true,
  language: 'English',
};

// ---- Additional Citizen Cases (20 total) with deterministic scores ----
const staticCaseDefinitions = [
  { id: '3', caseId: 'NHAA-00423', citizenId: 'CIT-003', category: 'corruption' as ComplaintCategory, categoryLabel: 'Corruption', title: 'Bribery demand at municipal office for building permit', priority: 'moderate' as PriorityLevel, urgency: 'moderate' as PriorityLevel, status: 'assigned' as CaseStatus, reportingMode: 'text' as ReportingMode, region: 'Maharashtra', district: 'Pune', state: 'Maharashtra', reportDate: '2026-08-28T09:15:00+05:30', sviScore: 45, priorityScore: 58, delayRiskPct: 42, assignedOfficer: 'Priya Sharma' },
  { id: '4', caseId: 'NHAA-00424', citizenId: 'CIT-004', category: 'service_delay' as ComplaintCategory, categoryLabel: 'Service Delay', title: 'Passport application stalled without explanation', priority: 'low' as PriorityLevel, urgency: 'low' as PriorityLevel, status: 'under_review' as CaseStatus, reportingMode: 'form' as ReportingMode, region: 'Karnataka', district: 'Bengaluru Urban', state: 'Karnataka', reportDate: '2026-08-25T14:30:00+05:30', sviScore: 22, priorityScore: 34, delayRiskPct: 28, assignedOfficer: 'Amit Desai' },
  { id: '5', caseId: 'NHAA-00425', citizenId: 'CIT-005', category: 'infrastructure' as ComplaintCategory, categoryLabel: 'Infrastructure', title: 'Dangerous road condition causing accidents', priority: 'high' as PriorityLevel, urgency: 'high' as PriorityLevel, status: 'assigned' as CaseStatus, reportingMode: 'voice' as ReportingMode, region: 'Tamil Nadu', district: 'Chennai', state: 'Tamil Nadu', reportDate: '2026-08-27T11:00:00+05:30', sviScore: 65, priorityScore: 72, delayRiskPct: 55, assignedOfficer: 'Lakshmi R.' },
  { id: '6', caseId: 'NHAA-00426', citizenId: 'CIT-006', category: 'workplace' as ComplaintCategory, categoryLabel: 'Workplace Issues', title: 'Unfair termination from government contract position', priority: 'moderate' as PriorityLevel, urgency: 'moderate' as PriorityLevel, status: 'under_review' as CaseStatus, reportingMode: 'text' as ReportingMode, region: 'Uttar Pradesh', district: 'Lucknow', state: 'Uttar Pradesh', reportDate: '2026-08-29T08:00:00+05:30', sviScore: 52, priorityScore: 61, delayRiskPct: 48, assignedOfficer: 'Vikram Singh' },
  { id: '7', caseId: 'NHAA-00427', citizenId: 'CIT-007', category: 'discrimination' as ComplaintCategory, categoryLabel: 'Discrimination', title: 'Denial of scholarship based on caste discrimination', priority: 'high' as PriorityLevel, urgency: 'high' as PriorityLevel, status: 'assigned' as CaseStatus, reportingMode: 'voice' as ReportingMode, region: 'Rajasthan', district: 'Jaipur', state: 'Rajasthan', reportDate: '2026-08-28T16:30:00+05:30', sviScore: 74, priorityScore: 79, delayRiskPct: 62, assignedOfficer: 'Deepa Nair' },
  { id: '8', caseId: 'NHAA-00428', citizenId: 'CIT-008', category: 'fraud' as ComplaintCategory, categoryLabel: 'Fraud', title: 'Online job scam targeting unemployed youth', priority: 'moderate' as PriorityLevel, urgency: 'moderate' as PriorityLevel, status: 'assessed' as CaseStatus, reportingMode: 'text' as ReportingMode, region: 'Gujarat', district: 'Ahmedabad', state: 'Gujarat', reportDate: '2026-08-27T13:45:00+05:30', sviScore: 48, priorityScore: 54, delayRiskPct: 38, assignedOfficer: 'Karthik Menon' },
  { id: '9', caseId: 'NHAA-00429', citizenId: 'CIT-009', category: 'service_delay' as ComplaintCategory, categoryLabel: 'Service Delay', title: 'Ration card application pending for 8 months', priority: 'moderate' as PriorityLevel, urgency: 'moderate' as PriorityLevel, status: 'assigned' as CaseStatus, reportingMode: 'form' as ReportingMode, region: 'West Bengal', district: 'Kolkata', state: 'West Bengal', reportDate: '2026-08-26T10:00:00+05:30', sviScore: 38, priorityScore: 49, delayRiskPct: 52, assignedOfficer: 'Ananya Chatterjee' },
  { id: '10', caseId: 'NHAA-00430', citizenId: 'CIT-010', category: 'environmental' as ComplaintCategory, categoryLabel: 'Environmental', title: 'Illegal industrial waste dumping in residential area', priority: 'high' as PriorityLevel, urgency: 'high' as PriorityLevel, status: 'under_review' as CaseStatus, reportingMode: 'voice' as ReportingMode, region: 'Maharashtra', district: 'Thane', state: 'Maharashtra', reportDate: '2026-08-29T07:30:00+05:30', sviScore: 68, priorityScore: 75, delayRiskPct: 58, assignedOfficer: 'Sunita Verma' },
  { id: '11', caseId: 'NHAA-00431', citizenId: 'CIT-011', category: 'harassment' as ComplaintCategory, categoryLabel: 'Harassment', title: 'Cyber harassment and online threats', priority: 'high' as PriorityLevel, urgency: 'high' as PriorityLevel, status: 'assessed' as CaseStatus, reportingMode: 'text' as ReportingMode, region: 'Karnataka', district: 'Bengaluru Urban', state: 'Karnataka', reportDate: '2026-08-30T06:00:00+05:30', sviScore: 78, priorityScore: 81, delayRiskPct: 65, assignedOfficer: 'Mohammad Faiz' },
  { id: '12', caseId: 'NHAA-00432', citizenId: 'CIT-012', category: 'corruption' as ComplaintCategory, categoryLabel: 'Corruption', title: 'Irregular land registration — suspected bribery', priority: 'moderate' as PriorityLevel, urgency: 'moderate' as PriorityLevel, status: 'resolved' as CaseStatus, reportingMode: 'form' as ReportingMode, region: 'Uttar Pradesh', district: 'Varanasi', state: 'Uttar Pradesh', reportDate: '2026-08-10T11:00:00+05:30', sviScore: 42, priorityScore: 51, delayRiskPct: 20, assignedOfficer: 'Vikram Singh' },
  { id: '13', caseId: 'NHAA-00433', citizenId: 'CIT-013', category: 'domestic_violence' as ComplaintCategory, categoryLabel: 'Domestic Violence', title: 'Discreet report — ongoing domestic situation', priority: 'critical' as PriorityLevel, urgency: 'critical' as PriorityLevel, status: 'assigned' as CaseStatus, reportingMode: 'silent' as ReportingMode, region: 'Delhi NCR', district: 'South Delhi', state: 'Delhi', reportDate: '2026-08-29T22:00:00+05:30', sviScore: 89, priorityScore: 92, delayRiskPct: 82, assignedOfficer: 'Rajesh Kumar' },
  { id: '14', caseId: 'NHAA-00434', citizenId: 'CIT-014', category: 'infrastructure' as ComplaintCategory, categoryLabel: 'Infrastructure', title: 'Contaminated water supply in colony', priority: 'high' as PriorityLevel, urgency: 'high' as PriorityLevel, status: 'action_taken' as CaseStatus, reportingMode: 'voice' as ReportingMode, region: 'Tamil Nadu', district: 'Madurai', state: 'Tamil Nadu', reportDate: '2026-08-20T09:00:00+05:30', sviScore: 66, priorityScore: 73, delayRiskPct: 35, assignedOfficer: 'Lakshmi R.' },
  { id: '15', caseId: 'NHAA-00435', citizenId: 'CIT-015', category: 'service_delay' as ComplaintCategory, categoryLabel: 'Service Delay', title: 'Pension disbursement delayed by 5 months', priority: 'moderate' as PriorityLevel, urgency: 'moderate' as PriorityLevel, status: 'resolved' as CaseStatus, reportingMode: 'form' as ReportingMode, region: 'Rajasthan', district: 'Jodhpur', state: 'Rajasthan', reportDate: '2026-07-15T10:00:00+05:30', sviScore: 35, priorityScore: 44, delayRiskPct: 15, assignedOfficer: 'Deepa Nair' },
  { id: '16', caseId: 'NHAA-00436', citizenId: 'CIT-016', category: 'workplace' as ComplaintCategory, categoryLabel: 'Workplace Issues', title: 'Unsafe working conditions at government construction site', priority: 'high' as PriorityLevel, urgency: 'high' as PriorityLevel, status: 'under_review' as CaseStatus, reportingMode: 'voice' as ReportingMode, region: 'Gujarat', district: 'Surat', state: 'Gujarat', reportDate: '2026-08-28T15:00:00+05:30', sviScore: 71, priorityScore: 76, delayRiskPct: 54, assignedOfficer: 'Karthik Menon' },
  { id: '17', caseId: 'NHAA-00437', citizenId: 'CIT-017', category: 'fraud' as ComplaintCategory, categoryLabel: 'Fraud', title: 'Fake government scheme message — financial loss', priority: 'moderate' as PriorityLevel, urgency: 'moderate' as PriorityLevel, status: 'assigned' as CaseStatus, reportingMode: 'text' as ReportingMode, region: 'West Bengal', district: 'Howrah', state: 'West Bengal', reportDate: '2026-08-26T12:30:00+05:30', sviScore: 46, priorityScore: 53, delayRiskPct: 44, assignedOfficer: 'Ananya Chatterjee' },
  { id: '18', caseId: 'NHAA-00438', citizenId: 'CIT-018', category: 'harassment' as ComplaintCategory, categoryLabel: 'Harassment', title: 'Stalking and harassment at workplace', priority: 'high' as PriorityLevel, urgency: 'high' as PriorityLevel, status: 'assessed' as CaseStatus, reportingMode: 'silent' as ReportingMode, region: 'Maharashtra', district: 'Nagpur', state: 'Maharashtra', reportDate: '2026-08-30T08:00:00+05:30', sviScore: 79, priorityScore: 84, delayRiskPct: 70, assignedOfficer: 'Sunita Verma' },
  { id: '19', caseId: 'NHAA-00439', citizenId: 'CIT-019', category: 'discrimination' as ComplaintCategory, categoryLabel: 'Discrimination', title: 'Discriminatory treatment at public hospital', priority: 'moderate' as PriorityLevel, urgency: 'moderate' as PriorityLevel, status: 'under_review' as CaseStatus, reportingMode: 'voice' as ReportingMode, region: 'Delhi NCR', district: 'East Delhi', state: 'Delhi', reportDate: '2026-08-29T14:00:00+05:30', sviScore: 56, priorityScore: 63, delayRiskPct: 49, assignedOfficer: 'Rajesh Kumar' },
  { id: '20', caseId: 'NHAA-00440', citizenId: 'CIT-020', category: 'corruption' as ComplaintCategory, categoryLabel: 'Corruption', title: 'Police refusing to file FIR without bribe', priority: 'high' as PriorityLevel, urgency: 'high' as PriorityLevel, status: 'assigned' as CaseStatus, reportingMode: 'text' as ReportingMode, region: 'Uttar Pradesh', district: 'Agra', state: 'Uttar Pradesh', reportDate: '2026-08-30T09:30:00+05:30', sviScore: 76, priorityScore: 82, delayRiskPct: 67, assignedOfficer: 'Vikram Singh' },
];

const additionalCases: GrievanceCase[] = staticCaseDefinitions.map((item) => ({
  id: item.id,
  caseId: item.caseId,
  citizenId: item.citizenId,
  category: item.category,
  categoryLabel: item.categoryLabel,
  title: item.title,
  description: item.title,
  incidentDate: '2026-08-15',
  reportDate: item.reportDate,
  location: { region: item.region, district: item.district, state: item.state },
  status: item.status,
  statusLabel: item.status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
  priority: item.priority,
  urgency: item.urgency,
  reportingMode: item.reportingMode,
  svi: {
    score: item.sviScore,
    label: item.sviScore >= 80 ? 'Critical' : item.sviScore >= 60 ? 'High' : item.sviScore >= 40 ? 'Moderate' : 'Low',
    disclaimer: 'AI-assisted indicator. Human review required.',
    factors: [{ name: 'Contextual risk indicators', contribution: Math.round(item.sviScore * 0.4), description: 'Analyzed report indicators' }],
  },
  explainablePriority: {
    totalScore: item.priorityScore,
    factors: [
      { name: 'Vulnerability factor', score: Math.round(item.priorityScore * 0.4), maxScore: 40, description: 'SVI correlation' },
      { name: 'Urgency indicator', score: Math.round(item.priorityScore * 0.35), maxScore: 35, description: 'Incident urgency' },
      { name: 'Jurisdiction index', score: Math.round(item.priorityScore * 0.25), maxScore: 25, description: 'Regional caseload balance' },
    ],
    model: 'Prototype prioritization model',
    disclaimer: 'AI-generated priority score. Authorized human review required.',
  },
  delayRisk: {
    percentage: item.delayRiskPct,
    level: item.delayRiskPct >= 70 ? 'high' : item.delayRiskPct >= 40 ? 'moderate' : 'low',
    contributingFactors: ['Division workload analysis', 'Response time trends'],
    possibleInterventions: ['Routine queue review', 'Coordinate with regional desk'],
    disclaimer: 'AI-generated suggestions for human review.',
  },
  aiBrief: {
    summary: `${item.title} reported in ${item.district}, ${item.state}. Evaluated with ${item.priority} priority.`,
    keyFacts: [item.title, `Jurisdiction: ${item.region}`, `Reporting method: ${item.reportingMode}`],
    suggestedCategory: item.category,
    suggestedAuthority: `${item.region} Grievance Cell`,
    suggestedActions: ['Initial assessment review', 'Route to assigned department'],
    whyFlagged: [`${item.priority.toUpperCase()} priority assessment`, `SVI score of ${item.sviScore}`],
    disclaimer: 'AI-generated case brief. Human decision required.',
  },
  signals: [{ label: 'Automated intake assessment', type: 'contextual', severity: item.priority === 'critical' || item.priority === 'high' ? 'high' : 'moderate' }],
  relatedCases: item.id === '5' ? [
    { id: 'r4', caseId: 'NHAA-00398', similarity: 78, category: 'infrastructure', sharedFactors: ['Same district', 'Road infrastructure'], status: 'resolved', priority: 'moderate', summary: 'Road pothole complaint — resolved after escalation.', date: '2026-06-20', region: 'Tamil Nadu' },
  ] : [],
  timeline: [
    { id: 't1', status: 'received', label: 'Complaint Received', description: 'Report submitted', timestamp: item.reportDate, isCompleted: true, isCurrent: false },
    { id: 't2', status: item.status, label: item.status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()), description: `Assigned to ${item.assignedOfficer}`, timestamp: item.reportDate, isCompleted: false, isCurrent: true },
  ],
  assignedOfficerName: item.assignedOfficer,
  assignedDepartment: `${item.region} Division`,
  documents: [],
  communications: [],
  isConfidential: item.reportingMode === 'silent',
  language: 'English',
}));

export const allCases: GrievanceCase[] = [goldenDemoCase, silentDemoCase, ...additionalCases];

export function getCaseListItems(): CaseListItem[] {
  return allCases.map((c) => ({
    id: c.id,
    caseId: c.caseId,
    category: c.category,
    categoryLabel: c.categoryLabel,
    title: c.title,
    status: c.status,
    statusLabel: c.statusLabel,
    priority: c.priority,
    urgency: c.urgency,
    sviScore: c.svi.score,
    delayRiskPercentage: c.delayRisk.percentage,
    reportingMode: c.reportingMode,
    reportDate: c.reportDate,
    lastUpdate: c.timeline.filter((t) => t.isCompleted).pop()?.timestamp || c.reportDate,
    region: c.location.region,
    assignedOfficerName: c.assignedOfficerName,
    isConfidential: c.isConfidential,
  }));
}

export function getCaseById(id: string): GrievanceCase | undefined {
  return allCases.find((c) => c.id === id || c.caseId === id);
}

export function getCasesByCitizen(citizenId: string): CaseListItem[] {
  return getCaseListItems().filter((c) => {
    const full = allCases.find((fc) => fc.id === c.id);
    return full?.citizenId === citizenId;
  });
}

// ---- Historical Cases (55 deterministic items for related-case matching) ----
const fixedCategories: ComplaintCategory[] = ['harassment', 'corruption', 'service_delay', 'infrastructure', 'domestic_violence', 'workplace', 'discrimination', 'fraud', 'environmental'];
const fixedRegions = ['Delhi NCR', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Uttar Pradesh', 'Rajasthan', 'Gujarat'];
const fixedPriorities: PriorityLevel[] = ['low', 'moderate', 'high', 'critical'];
const fixedStatuses: CaseStatus[] = ['resolved', 'closed', 'action_taken'];
const fixedModes: ReportingMode[] = ['voice', 'text', 'form', 'silent'];

export const historicalCases: CaseListItem[] = Array.from({ length: 55 }, (_, i) => {
  const cat = fixedCategories[i % fixedCategories.length];
  const priority = fixedPriorities[i % fixedPriorities.length];
  const status = fixedStatuses[i % fixedStatuses.length];
  const mode = fixedModes[i % fixedModes.length];
  const region = fixedRegions[i % fixedRegions.length];
  const svi = 20 + ((i * 17) % 65);
  const delayRisk = 15 + ((i * 13) % 60);
  const monthStr = String((i % 8) + 1).padStart(2, '0');
  const dayStr = String((i % 28) + 1).padStart(2, '0');

  return {
    id: `hist-${i + 1}`,
    caseId: `NHAA-00${200 + i}`,
    category: cat,
    categoryLabel: cat.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
    title: `Historical case — ${cat.replace(/_/g, ' ')} record #${i + 1}`,
    status: status,
    statusLabel: status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
    priority: priority,
    urgency: priority,
    sviScore: svi,
    delayRiskPercentage: delayRisk,
    reportingMode: mode,
    reportDate: `2026-${monthStr}-${dayStr}T10:00:00+05:30`,
    lastUpdate: `2026-${monthStr}-${dayStr}T14:30:00+05:30`,
    region: region,
    isConfidential: i % 7 === 0,
  };
});
