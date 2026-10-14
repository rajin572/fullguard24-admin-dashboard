import { z } from "zod";

export const recordFleetQualificationSchema = z.object({
  officerId: z.string().min(1, "Please select an officer"),
  qualificationName: z.string().min(1, "Qualification / Certificate Name is required"),
  certifyingInstitution: z.string().min(1, "Certifying Institution is required"),
});

export type RecordFleetQualificationFormValues = z.infer<typeof recordFleetQualificationSchema>;

export const recordOfficerCredentialSchema = z.object({
  qualificationName: z.string().min(1, "Qualification Name is required"),
  certifyingInstitution: z.string().min(1, "Certifying Institution is required"),
  certificateNumber: z.string().min(1, "Certificate Number is required"),
  expiryDate: z.string().min(1, "Expiry / Renewal Date is required"),
});

export type RecordOfficerCredentialFormValues = z.infer<typeof recordOfficerCredentialSchema>;

export const logFieldIncidentSchema = z.object({
  category: z.string().min(1, "Incident Category is required"),
  severity: z.string().min(1, "Severity is required"),
  siteLocation: z.string().min(1, "Site Location is required"),
  specificPost: z.string().min(1, "Specific Post / Location is required"),
  reportingOfficer: z.string().min(1, "Reporting Officer is required"),
  assignedUnit: z.string().min(1, "Assigned Response Unit is required"),
  narrative: z.string().min(1, "Incident Narrative / Initial Field Report is required"),
});

export type LogFieldIncidentFormValues = z.infer<typeof logFieldIncidentSchema>;

export const addStandingOrderAmendmentSchema = z.object({
  directiveToAmend: z.string().min(1, "Please select a directive to amend"),
  newVersion: z.string().min(1, "New Version is required"),
  legalReviewer: z.string().min(1, "Legal / Command Reviewer is required"),
  amendmentTitle: z.string().min(1, "Amendment Title is required"),
  amendedInstructions: z.string().min(1, "Amended Operational Instructions are required"),
  requireAcknowledgement: z.boolean(),
});

export type AddStandingOrderAmendmentFormValues = z.infer<typeof addStandingOrderAmendmentSchema>;

export const emergencyDispatchSchema = z.object({
  siteId: z.string().min(1, "Site is required"),
  dispatchUnit: z.string().min(1, "Dispatch Unit is required"),
  priorityLevel: z.string().min(1, "Priority Level is required"),
  notes: z.string().optional(),
});

export type EmergencyDispatchFormValues = z.infer<typeof emergencyDispatchSchema>;
