import { IMeta } from "./common.type";

// ================= Tab 1: Security & Emergency Response =================
export interface ISecurityEmergencyKpis {
  avgSosLatency: string;
  latencySubtext: string;
  p1EmergencyClearance: string;
  clearanceSubtext: string;
  totalLoggedIncidents: number;
  incidentsSubtext: string;
  falseDispatchRate: string;
  falseDispatchSubtext: string;
}

export interface ISiteResponseLatency {
  _id: string;
  siteName: string;
  dispatchesCount: number;
  latencyFormatted: string;
  slaDifference: string;
  barPercent: number;
  barColor: string;
}

export interface IPriority1IncidentLog {
  _id: string;
  eventId: string;
  timestamp: string;
  siteLocation: string;
  category: string;
  responseTime: string;
  slaTarget: string;
  assignedOfficer: string;
  clearanceStatus: string;
  dispatchClearance: string;
  voiceClearanceRecorded: string;
  notes: string;
}

// ================= Tab 2: Guard Fleet Vigilance =================
export interface IReportsVigilanceKpis {
  vigilancePassRate: string;
  passRateSubtext: string;
  avgTouchAcknowledgment: string;
  touchSubtext: string;
  nfcCheckpointAdherence: string;
  adherenceSubtext: string;
  circadianLowCompliance: string;
  circadianSubtext: string;
}

export interface IOfficerVigilanceScorecard {
  _id: string;
  officerName: string;
  officerCode: string;
  assignedPost: string;
  site: string;
  handheldDevice: string;
  battery: string;
  challengesPassed: string;
  challengesPercent: string;
  avgLatency: string;
  nfcTourScans: string;
  reliabilityRating: "Tier 1 Gold" | "Tier 2 Silver" | "Tier 3 Bronze";
}

// ================= Tab 3: Client SLA Performance =================
export interface IClientSlaKpis {
  globalFleetSlaScore: string;
  slaScoreSubtext: string;
  contractPenalties: string;
  penaltiesSubtext: string;
  shiftManningDelivery: string;
  manningSubtext: string;
  residentApprovalIndex: string;
  approvalSubtext: string;
}

export interface ICommunitySlaMatrixItem {
  _id: string;
  communityName: string;
  serviceTier: string;
  slaGuarantee: string;
  achievedSla: string;
  guardManning: string;
  emergencyLatency: string;
  residentCsat: string;
  visitorQrClearance: string;
  penaltiesFormatted: string;
}

// ================= Tab 4: Payroll & Hours Audit =================
export interface IPayrollAuditKpis {
  handheldBilledHours: string;
  billedHoursSubtext: string;
  nfcLedgerVariance: string;
  varianceSubtext: string;
  grossPayrollBilling: string;
  grossBillingSubtext: string;
  statutoryRemittance: string;
  remittanceSubtext: string;
}

export interface IPostManningReconciliation {
  _id: string;
  postIdentifier: string;
  postCode: string;
  siteCommunity: string;
  scheduledHours: string;
  verifiedScanned: string;
  variance: string;
  grossJmd: string;
  taxDeduction: string;
  cryptographicHash: string;
}

// ================= Aggregate API Response =================
export interface IReportsAnalyticsComprehensiveData {
  securityKpis: ISecurityEmergencyKpis;
  siteLatencies: ISiteResponseLatency[];
  incidentLogs: IPriority1IncidentLog[];
  vigilanceKpis: IReportsVigilanceKpis;
  vigilanceScorecards: IOfficerVigilanceScorecard[];
  slaKpis: IClientSlaKpis;
  slaMatrix: ICommunitySlaMatrixItem[];
  payrollAuditKpis: IPayrollAuditKpis;
  postManningAudits: IPostManningReconciliation[];
  meta?: IMeta;
}

export interface IGetReportsAnalyticsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IReportsAnalyticsComprehensiveData;
}
