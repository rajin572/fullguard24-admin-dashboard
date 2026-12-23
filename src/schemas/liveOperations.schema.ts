import { z } from "zod";

export const emergencySignoffSchema = z.object({
  voiceCheckCompleted: z.boolean(),
  physicalInspectionSignedOff: z.boolean(),
  resolutionNote: z.string().min(1, "Resolution Summary Note is required"),
});

export type EmergencySignoffFormValues = z.infer<typeof emergencySignoffSchema>;

export const dispatcherLogSchema = z.object({
  logMessage: z.string().min(1, "Log message cannot be empty"),
});

export type DispatcherLogFormValues = z.infer<typeof dispatcherLogSchema>;

export const assignGuardSchema = z.object({
  guardId: z.string().min(1, "Select a guard"),
  assignedUnit: z.string().trim().min(1, "Unit is required"),
  assignedOfficer: z.string().trim().min(1, "Officer name is required"),
  assignedOfficerNumber: z
    .string()
    .trim()
    .min(1, "Officer phone is required")
    .regex(/^\+?[\d\s-]{6,20}$/, "Enter a valid phone number"),
});

export type AssignGuardFormValues = z.infer<typeof assignGuardSchema>;

