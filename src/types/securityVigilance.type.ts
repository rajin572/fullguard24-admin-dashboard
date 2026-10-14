import { IMeta } from "./common.type";

export type IncidentSeverity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export interface ISecurityIncidentItem {
  _id: string;
  incidentId: string;
  category: string;
  site: string;
  location: string;
  severity: IncidentSeverity;
  reportedBy: string;
  reportedTime: string;
  assignedUnits: string;
  slaStatus: string;
  status: "UNDER INVESTIGATION" | "RESOLVED" | "DISPATCHED" | "CLOSED";
  narrative?: string;
  telemetryTranscript?: string;
  evidencePhotoUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IVigilanceKpis {
  totalPrompts: string;
  totalPromptsSub: string;
  acknowledgedPassed: string;
  acknowledgedPassedSub: string;
  failedUnconfirmed: string;
  failedUnconfirmedSub: string;
  disciplinaryCases: string;
  disciplinaryCasesSub: string;
}

export type VigilanceChallengeType =
  | "Micro-Biometric Touch"
  | "Gyro Random Tap"
  | "NFC Checkpoint Beacon"
  | "Random 4-Digit Keycode";

export interface IVigilanceLogItem {
  _id: string;
  challengeId: string;
  guardName: string;
  site: string;
  post: string;
  challengeType: VigilanceChallengeType;
  time: string;
  responseTime: string;
  result: "PASSED" | "FAILED";
  supervisorAction: string;
}

export interface IPatrolCheckpoint {
  _id: string;
  code: string;
  nodeId: string;
  time: string;
  status: "COMPLETED" | "PENDING";
}

export interface IPatrolTourItem {
  _id: string;
  tourCode: string;
  title: string;
  site: string;
  assignedGuard: string;
  status: "IN PROGRESS" | "OVERDUE" | "COMPLETED";
  checkpointsScanned: number;
  totalCheckpoints: number;
  completionPercentage: number;
  startTime: string;
  expectedTime: string;
  missedCheckpoints: number;
  checkpoints: IPatrolCheckpoint[];
}

export interface IStandingOrderItem {
  _id: string;
  code: string;
  title: string;
  description: string;
  signedCount: number;
  totalGuards: number;
  category: string;
  reviewer: string;
  version: string;
  instructions?: string;
  requireDigitalSignature?: boolean;
}

export interface IGetIncidentsListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: ISecurityIncidentItem[];
    meta: IMeta;
  };
}

export interface IGetVigilanceDataResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    kpis: IVigilanceKpis;
    logs: IVigilanceLogItem[];
    meta: IMeta;
  };
}

export interface IGetPatrolToursResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IPatrolTourItem[];
    meta: IMeta;
  };
}

export interface IGetStandingOrdersResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IStandingOrderItem[];
    meta: IMeta;
  };
}

export interface ITriggerVigilancePayload {
  targetGuardAndPost: string;
  tacticalPostLocation: string;
  challengeTelemetryType: string;
}

export interface ICreateStandingOrderPayload {
  sopCode: string;
  category: string;
  title: string;
  version: string;
  reviewer: string;
  instructions: string;
  requireDigitalSignature: boolean;
}

