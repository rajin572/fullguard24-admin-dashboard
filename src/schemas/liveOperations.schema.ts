import { z } from "zod";
import { isValidPhone } from "./common";

const officerFields = {
  assignedUnit: z.string().trim().min(1, "Unit is required"),
  assignedOfficer: z.string().trim().min(1, "Officer name is required"),
  assignedOfficerNumber: z
    .string()
    .trim()
    .min(1, "Officer phone is required")
    .refine(isValidPhone, "Enter a valid phone number"),
};

export const assignGuardSchema = z.object({
  guardId: z.string().min(1, "Select a guard"),
  ...officerFields,
  etaMinutes: z.string().optional(),
});

export const dispatchSosSchema = z.object({
  guardId: z.string().optional(),
  ...officerFields,
  etaMinutes: z
    .string()
    .trim()
    .regex(/^\d{1,3}$/, "Enter the ETA in minutes")
    .refine((value) => Number(value) > 0, "ETA must be at least 1 minute"),
});

export type AssignGuardFormValues = z.infer<typeof assignGuardSchema>;
