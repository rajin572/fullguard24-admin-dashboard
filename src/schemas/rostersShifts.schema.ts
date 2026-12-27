import { z } from "zod";
import { differenceInCalendarDays } from "date-fns";
import { getShiftDates, MAX_SHIFT_RANGE_DAYS } from "@/utils/shiftDates";

/** Select value for a shift without an officer. */
export const NO_GUARD = "none";

interface ShiftFormRules {
  /** The end date is the day the shift ends, not the last day to repeat it on. */
  isLongShift?: boolean;
  /** The officer the shift had when the form opened. */
  currentGuardId?: string;
}

export const shiftFormSchema = ({ isLongShift, currentGuardId }: ShiftFormRules = {}) =>
  z
    .object({
      post: z.string().trim().min(1, "Post is required"),
      designation: z.string().min(1, "Designation is required"),
      postRole: z.string().min(1, "Post role is required"),
      shiftType: z.enum(["day", "night", "evening", "swing"]),
      startTime: z.string().min(1, "Start time is required"),
      endTime: z.string().min(1, "End time is required"),
      startDate: z.date({ message: "Start date is required" }),
      endDate: z.date().optional(),
      skippedDays: z.array(z.number()),
      guardId: z.string(),
      reason: z.string().optional(),
    })
    .superRefine(({ startDate, endDate, skippedDays, startTime, endTime, guardId, reason }, ctx) => {
      const issue = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });

      if (startTime === endTime) issue("endTime", "End time must differ from the start time");
      if (currentGuardId && guardId !== NO_GUARD && guardId !== currentGuardId && !reason?.trim()) {
        issue("reason", "Reason is required when the officer changes");
      }

      if (isLongShift && !endDate) return issue("endDate", "End date is required");
      if (endDate && endDate < startDate) return issue("endDate", "End date can't be before the start date");
      if (isLongShift) {
        if (differenceInCalendarDays(endDate!, startDate) === 0 && endTime < startTime) {
          issue("endTime", "End time must be after the start time");
        }
        return;
      }
      if (endDate && differenceInCalendarDays(endDate, startDate) >= MAX_SHIFT_RANGE_DAYS) {
        return issue("endDate", `Choose ${MAX_SHIFT_RANGE_DAYS} days or fewer`);
      }
      if (getShiftDates(startDate, endDate, skippedDays).length === 0) issue("skippedDays", "Select at least one day");
    });

export type ShiftFormValues = z.infer<ReturnType<typeof shiftFormSchema>>;

export const assignOfficerSchema = (needsReason: boolean) =>
  z.object({
    guardId: z.string().min(1, "Officer is required"),
    applyTo: z.enum(["shift", "week"]),
    reason: needsReason ? z.string().min(1, "Reason is required") : z.string(),
    note: z.string().optional(),
  });

export type AssignOfficerFormValues = z.infer<ReturnType<typeof assignOfficerSchema>>;
