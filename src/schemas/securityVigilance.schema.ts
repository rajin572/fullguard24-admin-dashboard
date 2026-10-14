import { z } from "zod";

export const triggerVigilanceSchema = z.object({
  targetGuardAndPost: z.string().min(1, "Target Guard & Post is required"),
  tacticalPostLocation: z.string().min(1, "Tactical Post Location is required"),
  challengeTelemetryType: z.string().min(1, "Telemetry type is required"),
});

export type TriggerVigilanceFormValues = z.infer<typeof triggerVigilanceSchema>;

export const draftSopSchema = z.object({
  sopCode: z.string().min(1, "SOP Identification Code is required"),
  category: z.string().min(1, "Category is required"),
  title: z.string().min(1, "Standing Order Title is required"),
  version: z.string().min(1, "Version is required"),
  reviewer: z.string().min(1, "Legal Reviewer is required"),
  instructions: z.string().min(1, "Operational Instructions are required"),
  requireDigitalSignature: z.boolean(),
});

export type DraftSopFormValues = z.infer<typeof draftSopSchema>;

