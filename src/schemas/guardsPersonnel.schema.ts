import { z } from "zod";

export const enrolOfficerSchema = z.object({
  officerName: z.string().min(1, "Officer full name is required"),
  operationalRole: z.string().min(1, "Operational role is required"),
  assignedSite: z.string().min(1, "Assigned community site is required"),
  assignedPost: z.string().min(1, "Assigned tactical post is required"),
  psraRegistrationNo: z.string().min(1, "PSRA registration number is required"),
  psraExpirationDate: z.string().min(1, "PSRA expiration date is required"),
  mobilePhone: z.string().min(1, "Mobile contact phone is required"),
  issuedHandheldAssetId: z.string().min(1, "Issued handheld asset ID is required"),
  emergencyName: z.string().optional(),
  emergencyRelationship: z.string().optional(),
  emergencyPhone: z.string().optional(),
  armedResponse: z.boolean().optional(),
  firstAidCpr: z.boolean().optional(),
  patrolVehicleLicense: z.boolean().optional(),
});

export type EnrolOfficerFormValues = z.infer<typeof enrolOfficerSchema>;

export const addCredentialSchema = z.object({
  qualificationName: z.string().min(1, "Qualification name is required"),
  certifyingInstitution: z.string().min(1, "Certifying institution is required"),
  certificateNumber: z.string().min(1, "Certificate number is required"),
  expiryRenewalDate: z.string().min(1, "Expiry / renewal date is required"),
});

export type AddCredentialFormValues = z.infer<typeof addCredentialSchema>;
