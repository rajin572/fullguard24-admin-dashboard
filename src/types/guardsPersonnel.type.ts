import { IMeta } from "./common.type";

export type GuardDutyStatus = "ON_DUTY" | "MISSING" | "OFF_DUTY";

export interface IGuardCredential {
  id: string;
  type: "psra" | "police" | "site_induction";
  title: string;
  statusTag: string;
  codeOrInstitution: string;
  expiryDate: string;
  subDetail: string;
}

export interface IGuardSkillBadge {
  id: string;
  name: string;
  level: string;
  assessor: string;
  isActive: boolean;
}

export interface IGuardDeviceDetail {
  model: string;
  assetId: string;
  imei: string;
  batteryStatus: string;
  heartbeat: string;
}

export interface IGuardPerformanceDetail {
  patrolScore: number;
  patrolNote: string;
  vigilanceScore: number;
  vigilanceNote: string;
}

export interface IGuardTranscriptModule {
  id: string;
  name: string;
  score: string;
  status: "PASSED" | "CERTIFIED";
}

export interface IGuardTranscriptDetail {
  transcriptNumber: string;
  officerName: string;
  employeeId: string;
  psraLicense: string;
  licenseStatus: string;
  modules: IGuardTranscriptModule[];
  trainingDirector: string;
  digitalHash: string;
}

export interface IGuardOfficer {
  _id: string;
  name: string;
  initials: string;
  employeeId: string;
  isArmed: boolean;
  site: string;
  post: string;
  role: string;
  dutyStatus: GuardDutyStatus;
  dutyTimeText: string;
  psraLicence: string;
  psraValidUntil: string;
  handheldId: string;
  handheldBattery: string;
  patrolScore: number;
  vigilanceScore: number;
  phone: string;
  policeRecord: string;
  policeRecordValidUntil: string;
  shift: string;
  competencies: string[];
  credentials: IGuardCredential[];
  skillBadges: IGuardSkillBadge[];
  device: IGuardDeviceDetail;
  performance: IGuardPerformanceDetail;
  transcript: IGuardTranscriptDetail;
}

export interface IGetGuardsListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IGuardOfficer[];
    meta: IMeta;
    activeOnDutyCount: number;
  };
}

export interface IGetGuardDetailResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IGuardOfficer;
}

export interface IEnrolOfficerPayload {
  officerName: string;
  operationalRole: string;
  assignedSite: string;
  assignedPost: string;
  psraRegistrationNo: string;
  psraExpirationDate: string;
  mobilePhone: string;
  issuedHandheldAssetId: string;
  emergencyName?: string;
  emergencyRelationship?: string;
  emergencyPhone?: string;
  armedResponse?: boolean;
  firstAidCpr?: boolean;
  patrolVehicleLicense?: boolean;
}

export interface IAddTrainingCredentialPayload {
  officerId: string;
  qualificationName: string;
  certifyingInstitution: string;
  certificateNumber: string;
  expiryRenewalDate: string;
}
