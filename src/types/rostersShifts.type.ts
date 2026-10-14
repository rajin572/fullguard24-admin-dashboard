import { IMeta } from "./common.type";

export type RosterShiftStatus = "CHECKED_IN" | "UNFILLED" | "PENDING";
export type LeaveStatus = "APPROVED" | "PENDING" | "REJECTED";
export type OvertimeSyncStatus = "QUEUED_FOR_PAYROLL" | "SYNCED" | "PENDING";

export interface IRosterShiftItem {
  _id: string;
  site: string;
  post: string;
  officerName: string;
  officerId?: string;
  isUnfilled: boolean;
  shiftType: string;
  shiftHours: string;
  status: RosterShiftStatus;
  fatigueWarning?: string;
  fatigueRisk?: string;
  isFatigueAlert?: boolean;
}

export interface ILeaveRecord {
  _id: string;
  guardName: string;
  site: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  days: number;
  rosterImpact: string;
  approver: string;
  status: LeaveStatus;
}

export interface IOvertimeRecord {
  _id: string;
  guardName: string;
  site: string;
  date: string;
  scheduledShift: string;
  extraHours: string;
  justification: string;
  payrollSync: OvertimeSyncStatus;
  approval: LeaveStatus;
}

export interface IRostersOverviewResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    shifts: IRosterShiftItem[];
    leaves: ILeaveRecord[];
    overtime: IOvertimeRecord[];
    meta: IMeta;
    fatigueAlert: {
      hasAlert: boolean;
      unfilledCount: number;
      unfilledSite: string;
      fatiguedOfficer: string;
      consecutiveNights: number;
    };
  };
}

export interface IPublishBroadcastPayload {
  effectiveDate: string;
  encryptedFcmPush: boolean;
  smsDispatchAlert: boolean;
  shiftSupervisorDispatch: boolean;
}

export interface IBookLeavePayload {
  guardOfficer: string;
  siteAssignment: string;
  leaveType: string;
  numberOfDays: number | string;
  startDate: string;
  endDate: string;
  rosterImpactReliefPlan: string;
}

export interface ILogOvertimePayload {
  guardOfficer: string;
  siteLocation: string;
  shiftDate: string;
  extraHoursAdded: number | string;
  scheduledShift: string;
  justificationIncidentId: string;
}

export interface IReassignShiftPayload {
  shiftId: string;
  newOfficerName: string;
  reason?: string;
}

