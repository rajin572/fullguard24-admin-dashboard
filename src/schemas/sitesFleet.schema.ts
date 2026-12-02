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
  expiryDate: z.date({ message: "Expiry / Renewal Date is required" }),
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


// =====================================================================
// Add New Community & Operational Site — 6-step wizard
// =====================================================================
const numericString = (label: string) =>
  z
    .string()
    .min(1, `${label} is required`)
    .regex(/^\d+(\.\d+)?$/, `${label} must be a number`);

export const addSiteCommunitySchema = z
  .object({
    // Step 1: Basic Identity
    communityName: z.string().min(1, "Community / Estate Name is required"),
    legalEntityName: z.string().min(1, "Client Legal Entity Name is required"),
    siteIdentifier: z.string().min(1, "Unique Site Identifier is required"),
    classification: z.string().min(1, "Community Classification is required"),
    parish: z.string().min(1, "Parish is required"),
    city: z.string().optional(),
    streetAddress: z.string().min(1, "Physical Street Address is required"),
    officialEmail: z.string().min(1, "Community Official Email is required").email("Enter a valid email"),
    officePhone: z.string().min(1, "Gatehouse / HOA Office Phone is required"),

    // Step 2: Site Details
    totalLots: numericString("Total Lots / Residential Units"),
    activeGatehouses: numericString("Active Gatehouses / Barriers"),
    gatehouseDesignations: z.string().optional(),
    deploymentFeatures: z.array(z.string()),

    // Step 3: Admin Account
    adminFullName: z.string().min(1, "Administrator Full Name is required"),
    adminEmail: z.string().min(1, "Administrator Email Address is required").email("Enter a valid email"),
    adminPhone: z.string().min(1, "Mobile Phone is required"),
    adminTempPassword: z.string().min(8, "Temporary password must be at least 8 characters"),

    // Step 4: Plan & Contract
    tier: z.enum(["SENTINEL", "FORTRESS", "SOVEREIGN"]),
    contractStart: z.date({ message: "Contract Start is required" }),
    contractEnd: z.date({ message: "Contract End is required" }),
    monthlyRetainer: numericString("Monthly Retainer"),
    slaTarget: numericString("Contract SLA Target"),

    // Step 5: Security Fleet
    rosterGuardFleet: numericString("Roster Guard Fleet Required"),
    headOfSecurity: z.string().min(1, "Assigned Head of Security is required"),
    fieldSupervisor: z.string().optional(),
    minimumPostArming: z.string().min(1, "Minimum Guard Post Arming is required"),
    antiSleepChallengeRate: z.string().min(1, "Night Anti-Sleep Challenge Rate is required"),
  })
  .refine((v) => !v.contractStart || !v.contractEnd || v.contractEnd > v.contractStart, {
    path: ["contractEnd"],
    message: "Contract End must be after Contract Start",
  });

export type AddSiteCommunityFormValues = z.infer<typeof addSiteCommunitySchema>;
