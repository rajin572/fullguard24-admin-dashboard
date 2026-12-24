import { IMeta } from "./common.type";

export type RosterShiftStatus = "CHECKED_IN" | "SCHEDULED" | "UNFILLED";
export type LeaveStatus = "APPROVED" | "PENDING" | "REJECTED";
export type OvertimeSyncStatus = "QUEUED_FOR_PAYROLL" | "SYNCED" | "PENDING";

export interface IRosterPost {
  _id: string;
  name: string;
  site: string;
  postType: string;
  postRole: string;
  standingOrders: string;
  isArmed: boolean;
}

export interface IRosterGuard {
  _id: string;
  name: string;
  employeeId: string;
  /** Hours since the guard's last shift ended. */
  restHours: number;
}

export interface IRosterShiftItem {
  _id: string;
  post: IRosterPost;
  /** yyyy-MM-dd */
  date: string;
  guard: IRosterGuard | null;
  shiftType: string;
  shiftHours: string;
  status: RosterShiftStatus;
  isPublished: boolean;
  /** Set only when the fatigue rule is triggered. */
  consecutiveNights?: number;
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

export interface IAssignShiftPayload {
  postId: string;
  guardId: string;
  shiftType: string;
  /** yyyy-MM-dd, one per shift to create. */
  dates: string[];
  notifyGuard: boolean;
}

export interface IReassignShiftPayload {
  shiftId: string;
  newGuardId: string;
  applyTo: "shift" | "week";
  reason: string;
  note?: string;
  notifyGuards: boolean;
}

export interface IBookLeavePayload {
  guardOfficer: string;
  siteAssignment: string;
  leaveType: string;
  numberOfDays?: string;
  startDate: Date;
  endDate: Date;
  rosterImpactReliefPlan?: string;
}

export interface ILogOvertimePayload {
  guardOfficer: string;
  siteLocation: string;
  shiftDate: Date;
  extraHoursAdded: string;
  scheduledShift?: string;
  justificationIncidentId: string;
}
