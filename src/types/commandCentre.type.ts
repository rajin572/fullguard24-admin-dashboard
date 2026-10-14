export interface ICommandCentreMetrics {
  activeSites: number;
  guardsOnDuty: number;
  openIncidents: number;
  residentSos: number;
  guardPanic: number;
  vigilancePromptsUnconfirmed: number;
  overdueTours: number;
  clientSlaPercent: number;
  vigilancePassRatePercent: number;
  nfcCheckpointsScanned: number;
  nfcCheckpointsTotal: number;
  emergencyResponseAvgTime: string;
}

export interface IEstateSite {
  _id: string;
  name: string;
  address: string;
  tier: "SOVEREIGN TIER" | "FORTRESS TIER";
  alertStatus: "All Clear" | "2 Alerts Active" | "1 Alert Active";
  alertVariant: "clear" | "alert";
  guardsActive: number;
  guardsTotal: number;
  gatesCount: number;
  slaPercent: number;
  headOfSecurity: string;
}

export interface ILiveAlert {
  _id: string;
  type: "RESIDENT SOS" | "GUARD PANIC" | "FAILED VIGILANCE" | "OVERDUE TOUR";
  typeVariant: "red" | "yellow";
  siteName: string;
  location: string;
  description: string;
  status: "Responding" | "Assigned" | "Acknowledged" | "Active";
  timestamp: string;
  elapsedTime: string;
}

export interface IGuardDeployed {
  _id: string;
  officerId: string;
  name: string;
  initials: string;
  designation: string;
  assignedPost: string;
  onDuty: boolean;
  phone?: string;
  psraNumber?: string;
  psraExpiry?: string;
  armedStatus?: string;
  firstAidStatus?: string;
  verifiedSkills?: string[];
}

export interface IFleetQualification {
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

export interface IOfficerCredentialItem {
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

export interface ITacticalBadge {
  _id: string;
  title: string;
  status: string;
  level: string;
  assessor: string;
}

export interface ITranscriptModule {
  _id: string;
  name: string;
  score: string;
  status: "PASSED" | "CERTIFIED";
}

export interface IOfficerTranscript {
  officerName: string;
  employeeId: string;
  psraLicense: string;
  licenseStatus: string;
  transcriptId: string;
  trainingDirector: string;
  digitalVerificationHash: string;
  modules: ITranscriptModule[];
}

export interface IOfficerDetail {
  _id: string;
  name: string;
  officerCode: string;
  designation: string;
  siteName: string;
  phone: string;
  psraNumber: string;
  psraValidUntil: string;
  policeRecordClearance: string;
  policeRecordValidUntil: string;
  currentShift: string;
  assignedPost: string;
  verifiedCompetencies: string[];
  credentials: IOfficerCredentialItem[];
  badges: ITacticalBadge[];
  transcript: IOfficerTranscript;
  device: {
    hardwareModel: string;
    deviceAssetId: string;
    imeiNumber: string;
    batteryState: string;
    telemetryHeartbeat: string;
  };
  performance: {
    nfcPatrolTourScore: number;
    nfcPatrolTourNote: string;
    vigilanceChallengeScore: number;
    vigilanceChallengeNote: string;
  };
}

export interface ISiteIncident {
  _id: string;
  incidentCode: string;
  category: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  reportedBy: string;
  timestamp: string;
  description: string;
  sttAudioTranscript?: string;
  tag?: string;
  assignedUnit: string;
  location: string;
  status: string;
  slaRemaining: string;
}

export interface IStandingOrderDirective {
  _id: string;
  number: number;
  title: string;
  content: string;
  isDigitallyEnforced: boolean;
}

export interface IGuardDigitalSignature {
  _id: string;
  guardName: string;
  postLocation: string;
  versionSigned: string;
  timestamp: string;
  verificationMethod: string;
}

export interface ISiteContract {
  title: string;
  contractStart: string;
  contractExpiry: string;
  regularHourlyRate: string;
  armedResponseRate: string;
  holidayMultiplier: string;
  supervisorPremium: string;
}

export interface ISiteDetails {
  _id: string;
  name: string;
  address: string;
  packageType: string;
  contractStatus: string;
  onDutyGuards: string;
  shiftRotation: string;
  contractSlaScore: string;
  targetSlaScore: string;
  openIncidentsCount: number;
  contractTerm: string;
  paymentType: string;
  assignedOfficers: {
    headOfSecurity: string;
    operationsSupervisor: string;
    geofenceRadius: string;
  };
  contractScope: string[];
  guards: IGuardDeployed[];
  qualifications: IFleetQualification[];
  incidents: ISiteIncident[];
  standingOrders: {
    version: string;
    psraCompliantNote: string;
    signOffRate: string;
    signOffCount: string;
    commandApprover: string;
    directives: IStandingOrderDirective[];
    signatures: IGuardDigitalSignature[];
  };
  contract: ISiteContract;
}

// API Response Wrappers
export interface IGetCommandCentreMetricsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ICommandCentreMetrics;
}

export interface IGetContractedSitesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IEstateSite[];
}

export interface IGetLiveAlertQueueResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ILiveAlert[];
}

export interface IGetSiteDetailsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ISiteDetails;
}

export interface IGetOfficerDetailsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IOfficerDetail;
}

