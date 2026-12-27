import { IApiResponse, ILaravelPage } from "./Auth.type";

export interface IPersonRef {
  id: number;
  first_name: string;
  last_name: string;
}

export interface IPersonContact extends IPersonRef {
  email?: string;
  phone?: string | null;
}

// ===================== Shifts =====================
export type ShiftType = "day" | "night" | "evening" | "swing";
/** Assigning an officer publishes the shift; removing them sets it back to unfilled. */
export type ShiftStatus = "unfilled" | "published" | "draft" | "completed" | "cancelled";

/** `shift_starts_at` / `shift_ends_at` are site-local times, although the API marks them as UTC. */
export interface IRosterShift {
  id: number;
  community_id: number;
  user_id: number | null;
  assigned_by: IPersonRef | number | null;
  designation: string | null;
  assigned_tactical_post: string | null;
  post_role: string | null;
  shift_type: ShiftType | null;
  shift_label: string | null;
  shift_starts_at: string;
  shift_ends_at: string;
  status: ShiftStatus;
  is_checked_in: boolean;
  checked_in_at: string | null;
  reassigned_from_user_id: number | null;
  reassign_reason: string | null;
  assigned_at: string | null;
  created_at: string;
  updated_at: string;
  user?: (IPersonContact & { avatar?: string | null }) | null;
  reassigned_from_user?: IPersonRef | null;
  community?: { id: number; name: string } | null;
}

export interface IGetRosterArgs {
  community_id: number;
  /** yyyy-MM-dd */
  from: string;
  /** yyyy-MM-dd */
  to: string;
}

export interface IShiftDetailsRequest {
  designation: string;
  assigned_tactical_post: string;
  post_role: string;
  shift_type: ShiftType;
  shift_label: string;
}

export interface ICreateShiftRequest extends IShiftDetailsRequest {
  community_id: number;
  /** Leave out to create a blank shift. */
  user_id?: number;
  /** yyyy-MM-dd HH:mm:ss */
  shift_starts_at: string;
  shift_ends_at: string;
}

export interface IUpdateShiftRequest extends IShiftDetailsRequest {
  /** An empty string removes the officer. */
  user_id: number | "";
  shift_starts_at: string;
  shift_ends_at: string;
  reassign_reason?: string;
}

export interface ICreateBulkShiftsRequest extends IShiftDetailsRequest {
  community_id: number;
  user_id?: number;
  start_date: string;
  end_date: string;
  /** HH:mm. An end time before the start time ends on the next day. */
  start_time: string;
  end_time: string;
  /** Lowercase weekday names. */
  off_days: string[];
}

export interface IBulkAssignRequest {
  shift_ids: number[];
  user_id: number;
  reassign_reason?: string;
}

export interface ISkippedShift {
  shift_id: number;
  shift_starts_at: string;
  shift_ends_at: string;
  reason: string;
}

export interface IBulkAssignResult {
  assigned_count: number;
  skipped_count: number;
  updated_shifts: IRosterShift[];
  skipped_conflicts: ISkippedShift[];
  skipped_leaves: ISkippedShift[];
}

export type IGetRosterResponse = IApiResponse<{
  community_id: string;
  from: string;
  to: string;
  shifts: IRosterShift[];
}>;
export type IShiftResponse = IApiResponse<IRosterShift>;
export type IBulkAssignResponse = IApiResponse<IBulkAssignResult>;
export type IBulkUnassignResponse = IApiResponse<{ unassigned_count: number; skipped_count: number }>;

// ===================== Leave and overtime requests =====================
export type RequestStatus = "pending" | "approved" | "rejected";

interface IGuardRequest {
  id: number;
  user_id: number;
  reason: string | null;
  attachments: string[] | null;
  status: RequestStatus;
  reviewed_by: number | null;
  reviewed_at: string | null;
  review_note: string | null;
  created_at: string;
  updated_at: string;
  user: IPersonContact | null;
  reviewer: IPersonRef | null;
}

export interface ILeaveRequest extends IGuardRequest {
  leave_type: string;
  start_date: string;
  end_date: string;
  total_days: number;
  contact_during_leave: string | null;
}

export interface IOvertimeRequest extends IGuardRequest {
  community_id: number;
  community_guard_id: number | null;
  duty_type: string;
  preferred_date: string;
  /** HH:mm:ss */
  preferred_time: string;
  end_time: string | null;
  estimated_hours: string;
  community: { id: number; name: string } | null;
}

export interface IGetRequestsArgs {
  page?: number;
  per_page?: number;
  status?: RequestStatus;
}

export interface IReviewRequest {
  status: "approved" | "rejected";
  review_note?: string;
}

export type IGetLeaveRequestsResponse = IApiResponse<ILaravelPage<ILeaveRequest>>;
export type IGetLeaveRequestResponse = IApiResponse<ILeaveRequest>;
export type IGetOvertimeRequestsResponse = IApiResponse<ILaravelPage<IOvertimeRequest>>;
export type IGetOvertimeRequestResponse = IApiResponse<IOvertimeRequest>;
export type IPendingCountResponse = IApiResponse<{ pending_count: number }>;
