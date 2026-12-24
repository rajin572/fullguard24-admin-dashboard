import { z } from "zod";
import { differenceInCalendarDays } from "date-fns";
import { getShiftDates, MAX_SHIFT_RANGE_DAYS } from "@/utils/shiftDates";

export const publishBroadcastSchema = z.object({
  encryptedFcmPush: z.boolean(),
  smsDispatchAlert: z.boolean(),
  shiftSupervisorDispatch: z.boolean(),
});

export type PublishBroadcastFormValues = z.infer<typeof publishBroadcastSchema>;

export const assignShiftSchema = z
  .object({
    site: z.string().min(1, "Site is required"),
    postId: z.string().min(1, "Post is required"),
    guardId: z.string().min(1, "Guard officer is required"),
    shiftType: z.string().min(1, "Shift type is required"),
    startDate: z.date({ message: "Start date is required" }),
    endDate: z.date().optional(),
    skippedDays: z.array(z.number()),
    notifyGuard: z.boolean(),
  })
  .superRefine(({ startDate, endDate, skippedDays }, ctx) => {
    if (endDate && endDate < startDate) {
      ctx.addIssue({ code: "custom", path: ["endDate"], message: "End date must be after the start date" });
    } else if (endDate && differenceInCalendarDays(endDate, startDate) >= MAX_SHIFT_RANGE_DAYS) {
      ctx.addIssue({ code: "custom", path: ["endDate"], message: `Choose ${MAX_SHIFT_RANGE_DAYS} days or fewer` });
    } else if (getShiftDates(startDate, endDate, skippedDays).length === 0) {
      ctx.addIssue({ code: "custom", path: ["skippedDays"], message: "Select at least one day" });
    }
  });

export type AssignShiftFormValues = z.infer<typeof assignShiftSchema>;

export const reassignShiftSchema = z.object({
  newGuardId: z.string().min(1, "New officer is required"),
  applyTo: z.enum(["shift", "week"]),
  reason: z.string().min(1, "Reason is required"),
  note: z.string().optional(),
  notifyGuards: z.boolean(),
});

export type ReassignShiftFormValues = z.infer<typeof reassignShiftSchema>;

export const bookLeaveSchema = z
  .object({
    guardOfficer: z.string().trim().min(1, "Guard officer is required"),
    siteAssignment: z.string().min(1, "Site assignment is required"),
    leaveType: z.string().min(1, "Leave type is required"),
    numberOfDays: z.string().optional(),
    startDate: z.date({ message: "Start date is required" }),
    endDate: z.date({ message: "End date is required" }),
    rosterImpactReliefPlan: z.string().optional(),
  })
  .refine(({ startDate, endDate }) => endDate >= startDate, {
    path: ["endDate"],
    message: "End date must be after the start date",
  });

export type BookLeaveFormValues = z.infer<typeof bookLeaveSchema>;

export const logOvertimeSchema = z.object({
  guardOfficer: z.string().trim().min(1, "Guard officer is required"),
  siteLocation: z.string().min(1, "Site location is required"),
  shiftDate: z.date({ message: "Shift date is required" }),
  extraHoursAdded: z.string().refine((value) => Number(value) > 0 && Number(value) <= 24, "Enter 1 to 24 hours"),
  scheduledShift: z.string().optional(),
  justificationIncidentId: z.string().trim().min(1, "Justification or incident ID is required"),
});

export type LogOvertimeFormValues = z.infer<typeof logOvertimeSchema>;
