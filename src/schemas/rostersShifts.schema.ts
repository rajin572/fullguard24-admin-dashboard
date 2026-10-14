import { z } from "zod";

export const publishBroadcastSchema = z.object({
  encryptedFcmPush: z.boolean().optional(),
  smsDispatchAlert: z.boolean().optional(),
  shiftSupervisorDispatch: z.boolean().optional(),
});

export type PublishBroadcastFormValues = z.infer<typeof publishBroadcastSchema>;

export const bookLeaveSchema = z.object({
  guardOfficer: z.string().min(1, "Guard officer is required"),
  siteAssignment: z.string().min(1, "Site assignment is required"),
  leaveType: z.string().min(1, "Leave type is required"),
  numberOfDays: z.string().min(1, "Number of days is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  rosterImpactReliefPlan: z.string().min(1, "Relief plan is required"),
});

export type BookLeaveFormValues = z.infer<typeof bookLeaveSchema>;

export const logOvertimeSchema = z.object({
  guardOfficer: z.string().min(1, "Guard officer is required"),
  siteLocation: z.string().min(1, "Site location is required"),
  shiftDate: z.string().min(1, "Shift date is required"),
  extraHoursAdded: z.string().min(1, "Extra hours added is required"),
  scheduledShift: z.string().min(1, "Scheduled shift is required"),
  justificationIncidentId: z.string().min(1, "Justification / incident ID is required"),
});

export type LogOvertimeFormValues = z.infer<typeof logOvertimeSchema>;

export const reassignShiftSchema = z.object({
  newOfficerName: z.string().min(1, "New officer is required"),
  reason: z.string().optional(),
});

export type ReassignShiftFormValues = z.infer<typeof reassignShiftSchema>;

