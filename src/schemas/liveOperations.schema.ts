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

export const assignResponderSchema = z.object({
  incidentId: z.string().min(1, "Incident ID is required"),
  responderId: z.string().min(1, "Responder ID is required"),
  notes: z.string().optional(),
});

export type AssignResponderFormValues = z.infer<typeof assignResponderSchema>;

