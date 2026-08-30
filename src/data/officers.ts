/* ============================================
   Mock Data — Officers
   ============================================ */

import type { Officer, OfficerMetrics } from '@/types';

export const officers: Officer[] = [
  { id: 'OFF-001', name: 'Rajesh Kumar', designation: 'Senior Grievance Officer', department: 'Central Delhi Grievance Division', region: 'Delhi NCR', email: 'rajesh.kumar@nhaa.gov.in', activeCases: 8, resolvedCases: 45, avgResponseTime: '2.3 days', isAvailable: true },
  { id: 'OFF-002', name: 'Sunita Verma', designation: 'Grievance Officer', department: 'Women & Child Safety', region: 'Maharashtra', email: 'sunita.verma@nhaa.gov.in', activeCases: 6, resolvedCases: 38, avgResponseTime: '1.8 days', isAvailable: true },
  { id: 'OFF-003', name: 'Priya Sharma', designation: 'Anti-Corruption Officer', department: 'Anti-Corruption Division', region: 'Maharashtra', email: 'priya.sharma@nhaa.gov.in', activeCases: 5, resolvedCases: 52, avgResponseTime: '3.1 days', isAvailable: true },
  { id: 'OFF-004', name: 'Amit Desai', designation: 'Passport Services Officer', department: 'Passport Services', region: 'Karnataka', email: 'amit.desai@nhaa.gov.in', activeCases: 12, resolvedCases: 67, avgResponseTime: '4.2 days', isAvailable: true },
  { id: 'OFF-005', name: 'Lakshmi R.', designation: 'Infrastructure Officer', department: 'PWD Chennai', region: 'Tamil Nadu', email: 'lakshmi.r@nhaa.gov.in', activeCases: 9, resolvedCases: 41, avgResponseTime: '2.7 days', isAvailable: true },
  { id: 'OFF-006', name: 'Vikram Singh', designation: 'Senior Grievance Officer', department: 'UP Grievance Cell', region: 'Uttar Pradesh', email: 'vikram.singh@nhaa.gov.in', activeCases: 14, resolvedCases: 78, avgResponseTime: '3.5 days', isAvailable: false },
  { id: 'OFF-007', name: 'Ananya Chatterjee', designation: 'Grievance Officer', department: 'WB Grievance Division', region: 'West Bengal', email: 'ananya.c@nhaa.gov.in', activeCases: 7, resolvedCases: 33, avgResponseTime: '2.0 days', isAvailable: true },
  { id: 'OFF-008', name: 'Mohammad Faiz', designation: 'Cyber Crime Officer', department: 'Cyber Crime Cell', region: 'Karnataka', email: 'mohammad.f@nhaa.gov.in', activeCases: 4, resolvedCases: 29, avgResponseTime: '1.5 days', isAvailable: true },
  { id: 'OFF-009', name: 'Deepa Nair', designation: 'Grievance Officer', department: 'Rajasthan Grievance Cell', region: 'Rajasthan', email: 'deepa.nair@nhaa.gov.in', activeCases: 6, resolvedCases: 44, avgResponseTime: '2.8 days', isAvailable: true },
  { id: 'OFF-010', name: 'Karthik Menon', designation: 'Environmental Officer', department: 'Environment Division', region: 'Gujarat', email: 'karthik.m@nhaa.gov.in', activeCases: 3, resolvedCases: 21, avgResponseTime: '3.0 days', isAvailable: true },
];

export const officerMetrics: OfficerMetrics = {
  totalCases: 156,
  highPriority: 34,
  delayRisk: 18,
  pendingReview: 42,
  resolvedThisWeek: 12,
  avgResponseTimeHours: 52,
};

export function getOfficerById(id: string): Officer | undefined {
  return officers.find(o => o.id === id);
}

// Current logged-in officer for demo
export const currentOfficer = officers[0];
