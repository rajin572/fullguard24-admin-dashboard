import { IMeta } from "./common.type";

export type TSiteTier = "SENTINEL" | "FORTRESS" | "SOVEREIGN" | "CITADEL" | "VANGUARD";
export type TSiteContractStatus = "ACTIVE" | "PENDING" | "EXPIRED";

// ===================== Sites list =====================
export interface ISiteItem {
  _id: string;
  name: string;
  address: string;
  tier: TSiteTier;
  guardsActive: number;
  guardsRequired: number;
  gatesCount: number;
  slaScore: string;
  openIncidentsCount: number;
  headOfSecurity: string;
  contractStatus: TSiteContractStatus;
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

// ===================== Site detail =====================
export interface ISiteGuardItem {
  _id: string;
  officerId: string;
  badgeNumber: string;
  name: string;
  initials: string;
  avatarUrl?: string;
  designation: string;
  assignedPost: string;
  onDuty: boolean;
}

export interface ISiteQualificationItem {
  _id: string;
  officerId: string;
  badgeNumber: string;
  name: string;
  initials: string;
  avatarUrl?: string;
  assignedPost: string;
  psraNumber: string;
  psraExpiry: string;
  psraStatusText: string;
  armedStatus: "ARMED L4" | "ARMED L3" | "Unarmed";
  firstAidCertified: boolean;
  verifiedSkills: string[];
}

export interface ISiteQualificationSummary {
  psraLicensingRate: string;
  psraLicensingDesc: string;
  armedLevel4: string;
  armedLevel4Desc: string;
  firstAidRate: string;
  firstAidDesc: string;
  tacticalInductionRate: string;
  tacticalInductionDesc: string;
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
  /** Evidence attachments (thumbnail label + optional image url) */
  evidence?: { _id: string; label: string; thumbnailUrl?: string }[];
  assignedUnit: string;
  location: string;
  status: string;
  slaRemaining: string;
}

export interface ISiteIncidentSummary {
  recorded: number;
  underInvestigation: number;
  avgResponseSla: string;
  policeDispatcherLogged: string;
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
  agreementTitle: string;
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
  tier: TSiteTier;
  contractStatus: TSiteContractStatus;
  onDutyGuards: string;
  guardShiftRotation: string;
  contractSlaScore: string;
  slaTarget: string;
  openIncidents24h: number;
  incidentsInvestigation: string;
  contractTerm: string;
  contractBilling: string;
  communityAdmin: string;
  headOfSecurity: string;
  operationsSupervisor: string;
  geofenceRadius: string;
  contractScopeDeployments: string[];
  guards: ISiteGuardItem[];
  qualificationSummary: ISiteQualificationSummary;
  qualifications: ISiteQualificationItem[];
  incidentSummary: ISiteIncidentSummary;
  incidents: ISiteIncidentItem[];
  standingOrders: {
    version: string;
    psraActCompliant: string;
    signOffRate: string;
    signOffRateDesc: string;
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

// ===================== Officer detail =====================
export interface IOfficerCredentialDetail {
  _id: string;
  title: string;
  tag: string;
  primaryValue: string;
  details: { label: string; value: string; highlight?: boolean }[];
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
  avatarUrl?: string;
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
  endorsements: { label: string; value: string }[];
  handheldDevice: {
    title: string;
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

// ===================== Transcript =====================
export interface ITranscriptModuleItem {
  _id: string;
  name: string;
  score: string;
  status: "PASSED" | "CERTIFIED";
}

export interface ITranscriptRecord {
  transcriptNumber: string;
  officerName: string;
  employeeId: string;
  psraLicense: string;
  licenseStatus: string;
  modules: ITranscriptModuleItem[];
  trainingDirector: string;
  verificationHash: string;
  complianceFooter: string;
}

export interface IGetTranscriptResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ITranscriptRecord;
}

// ===================== Add Community wizard =====================
export interface ISubscriptionTierOption {
  value: "SENTINEL" | "FORTRESS" | "SOVEREIGN";
  badge: string;
  title: string;
  price: string;
}

export interface ICreateSiteCommunityPayload {
  basicIdentity: {
    communityName: string;
    legalEntityName: string;
    siteIdentifier: string;
    classification: string;
    parish: string;
    city?: string;
    streetAddress: string;
    officialEmail: string;
    officePhone: string;
  };
  siteDetails: {
    totalLots: number;
    activeGatehouses: number;
    gatehouseDesignations?: string;
    deploymentFeatures: string[];
  };
  adminAccount: {
    fullName: string;
    email: string;
    phone: string;
    temporaryPassword: string;
  };
  planContract: {
    tier: "SENTINEL" | "FORTRESS" | "SOVEREIGN";
    contractStart: string;
    contractEnd: string;
    monthlyRetainer: number;
    slaTarget: number;
  };
  securityFleet: {
    rosterGuardFleet: number;
    headOfSecurity: string;
    fieldSupervisor?: string;
    minimumPostArming: string;
    antiSleepChallengeRate: string;
  };
}
