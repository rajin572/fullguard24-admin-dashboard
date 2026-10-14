import { IMeta } from "./common.type";

export interface ISiteItem {
  _id: string;
  name: string;
  address: string;
  tier: "SOVEREIGN" | "FORTRESS" | "CITADEL" | "VANGUARD";
  guardsActive: number;
  guardsRequired: number;
  gatesCount: number;
  slaScore: string;
  openIncidentsCount: number;
  headOfSecurity: string;
  contractStatus: "ACTIVE" | "PENDING" | "EXPIRED";
}

export interface ISitesFleetQueryArgs {
  page?: number;
  limit?: number;
  searchParams?: string;
  tier?: string;
  status?: string;
}

export interface IGetSitesFleetListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: ISiteItem[];
    meta: IMeta;
  };
}

export interface ISiteGuardItem {
  _id: string;
  officerId: string;
  name: string;
  initials: string;
  designation: string;
  assignedPost: string;
  onDuty: boolean;
}

export interface ISiteQualificationItem {
  _id: string;
  officerId: string;
  name: string;
  initials: string;
  assignedPost: string;
  psraNumber: string;
  psraExpiry: string;
  psraStatusText: string;
  armedStatus: "ARMED L4" | "Unarmed" | "ARMED L3";
  firstAidCertified: boolean;
  verifiedSkills: string[];
}

export interface ISiteIncidentItem {
  _id: string;
  incidentCode: string;
  category: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  reportedBy: string;
  timestamp: string;
  narrative: string;
  audioTelemetry?: string;
  tags?: string[];
  assignedUnit: string;
  location: string;
  status: string;
  slaRemaining: string;
}

export interface ISiteSopDirective {
  _id: string;
  directiveNumber: number;
  title: string;
  enforcement: string;
  content: string;
}

export interface ISiteSignatureAudit {
  _id: string;
  guardName: string;
  postLocation: string;
  versionSigned: string;
  timestamp: string;
  verification: string;
}

export interface ISiteContractInfo {
  contractStart: string;
  contractExpiry: string;
  regularHourlyRate: string;
  armedResponseRate: string;
  holidayMultiplier: string;
  supervisorPremium: string;
}

export interface ISiteDetail {
  _id: string;
  name: string;
  address: string;
  tier: "SOVEREIGN" | "FORTRESS";
  contractStatus: "ACTIVE" | "PENDING";
  onDutyGuards: string;
  guardShiftRotation: string;
  contractSlaScore: string;
  slaTarget: string;
  openIncidents24h: number;
  incidentsInvestigation: string;
  contractTerm: string;
  contractBilling: string;
  headOfSecurity: string;
  operationsSupervisor: string;
  geofenceRadius: string;
  contractScopeDeployments: string[];
  guards: ISiteGuardItem[];
  qualifications: ISiteQualificationItem[];
  incidents: ISiteIncidentItem[];
  standingOrders: {
    version: string;
    psraActCompliant: string;
    signOffRate: string;
    commandApprover: string;
    directives: ISiteSopDirective[];
    auditLogs: ISiteSignatureAudit[];
  };
  contract: ISiteContractInfo;
}

export interface IGetSiteDetailResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ISiteDetail;
}

export interface IOfficerCredentialDetail {
  _id: string;
  title: string;
  tag: string;
  tagColor: "green" | "blue" | "amber";
  primaryValue: string;
  detail1Label: string;
  detail1Value: string;
  detail2Label: string;
  detail2Value: string;
}

export interface IOfficerSkillBadge {
  _id: string;
  title: string;
  status: string;
  level: string;
  assessor: string;
}

export interface ISiteOfficerDetail {
  _id: string;
  officerId: string;
  name: string;
  initials: string;
  badge: string;
  role: string;
  site: string;
  phone: string;
  psraNumber: string;
  psraActiveUntil: string;
  policeRecordClearance: string;
  policeRecordValidUntil: string;
  shiftAssignment: string;
  tacticalPost: string;
  verifiedCompetencies: string[];
  credentials: IOfficerCredentialDetail[];
  badges: IOfficerSkillBadge[];
  handheldDevice: {
    model: string;
    assetId: string;
    imei: string;
    battery: string;
    heartbeat: string;
  };
  performance: {
    patrolScore: string;
    patrolScoreDesc: string;
    vigilanceScore: string;
    vigilanceScoreDesc: string;
  };
}

export interface IGetOfficerDetailResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ISiteOfficerDetail;
}

export interface ITranscriptModuleItem {
  _id: string;
  name: string;
  score: string;
  status: "PASSED" | "CERTIFIED";
}

export interface ITranscriptRecord {
  officerName: string;
  employeeId: string;
  psraLicense: string;
  licenseStatus: string;
  modules: ITranscriptModuleItem[];
  trainingDirector: string;
  verificationHash: string;
}

export interface IGetTranscriptResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ITranscriptRecord;
}

