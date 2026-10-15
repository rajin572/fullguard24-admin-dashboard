export interface IPriorityAlert {
  _id: string;
  eventCode: string;
  type: "RESIDENT SOS" | "GUARD PANIC" | "FAILED VIGILANCE" | "OVERDUE TOUR";
  siteName: string;
  location: string;
  description: string;
  status: "Responding" | "Assigned" | "Acknowledged" | "Active" | "Resolved";
  timeAgo: string;
  coordinates: { lat: number; lng: number };
  severity: "critical" | "high" | "warning";
}

export interface IWorkflowStep {
  id: number;
  title: string;
  timestamp: string;
  completed: boolean;
}

export interface IQualifiedResponder {
  _id: string;
  officerId: string;
  name: string;
  armed: boolean;
  distance: string;
  eta: string;
  designation: string;
  assignedPost: string;
  skills: string[];
  isAssigned: boolean;
  phone: string;
}

export interface IDispatchLogEntry {
  id: string;
  timestamp: string;
  message: string;
}

export interface IActiveIncidentDossier {
  _id: string;
  eventCode: string;
  eventType: string;
  residentName: string;
  location: string;
  triggered: string;
  heartbeat: string;
  currentState: string;
  payload: {
    reason: string;
    medical: string;
    emergencyContact: string;
  };
  workflow: IWorkflowStep[];
  responders: IQualifiedResponder[];
  auditLogs: IDispatchLogEntry[];
}

export interface ILiveOperationsData {
  alerts: IPriorityAlert[];
  activeIncident: IActiveIncidentDossier;
  activeIncidentsCount: number;
  coordinatesGrid: string;
}

export interface IGetLiveOperationsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ILiveOperationsData;
}

export interface ISignoffEmergencyRequest {
  eventId: string;
  voiceCheckCompleted: boolean;
  physicalInspectionSignedOff: boolean;
  resolutionNote: string;
}

export interface IAddDispatcherLogRequest {
  incidentId: string;
  logMessage: string;
}

export interface IAssignResponderRequest {
  incidentId: string;
  responderId: string;
  notes?: string;
}

