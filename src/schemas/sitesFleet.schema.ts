import { z } from "zod";

// ===================== Add / Edit Community wizard =====================
const emailField = (label: string) => z.string().min(1, `${label} is required`).email("Enter a valid email");

const guardAssignmentSchema = z
  .object({
    guardId: z.string(),
    designation: z.string(),
    assignedGate: z.string(),
  })
  .superRefine((row, ctx) => {
    if (!row.guardId) return;
    if (!row.designation) ctx.addIssue({ code: "custom", path: ["designation"], message: "Designation is required" });
    if (!row.assignedGate) ctx.addIssue({ code: "custom", path: ["assignedGate"], message: "Assigned Gate is required" });
  });

export const communityGuardSchema = z.object({
  guardId: z.string().min(1, "Select a guard"),
  designation: z.string().min(1, "Designation is required"),
  assignedGate: z.string().min(1, "Assigned Gate is required"),
});

export type CommunityGuardFormValues = z.infer<typeof communityGuardSchema>;

const communityFields = {
  // Basic Identity
  communityName: z.string().min(1, "Community / Estate Name is required"),
  legalEntityName: z.string().min(1, "Client Legal Entity Name is required"),
  classification: z.string().min(1, "Community Classification is required"),
  parish: z.string().min(1, "Parish is required"),
  city: z.string(),
  streetAddress: z.string().min(1, "Physical Street Address is required"),
  officialEmail: emailField("Community Official Email"),
  officePhone: z.string().min(1, "Gatehouse / HOA Office Phone is required"),

  // Site Details
  phases: z.array(z.string()).min(1, "Add at least one phase"),
  totalLots: z
    .string()
    .min(1, "Total Lots / Residential Units is required")
    .regex(/^[1-9]\d*$/, "Enter a whole number greater than 0"),
  activeGatehouses: z.array(z.string()).min(1, "Add at least one gatehouse"),
  boundary: z
    .array(z.object({ lat: z.number(), lng: z.number() }))
    .min(3, "Mark the community boundary with at least 3 points"),

  // Admin Account
  adminFirstName: z.string().min(1, "First Name is required"),
  adminLastName: z.string().min(1, "Last Name is required"),
  adminPhone: z.string().min(1, "Mobile Phone is required"),

  // Plan & Contract
  tier: z.string().min(1, "Select a subscription tier"),
  contractStart: z.date({ message: "Contract Start is required" }),
  contractEnd: z.date({ message: "Contract End is required" }),

  // Security Fleet
  guards: z.array(guardAssignmentSchema),
  minimumPostArming: z.string().min(1, "Minimum Guard Post Arming is required"),
  antiSleepTime: z.string().min(1, "Anti-Sleep Challenge Time Period is required"),
};

const contractDatesInOrder = (v: { contractStart?: Date; contractEnd?: Date }) =>
  !v.contractStart || !v.contractEnd || v.contractEnd > v.contractStart;

const contractDatesError = { path: ["contractEnd"], message: "Contract End must be after Contract Start" };

export const createCommunitySchema = z
  .object({
    ...communityFields,
    adminEmail: emailField("Administrator Email Address"),
    adminPassword: z.string().min(8, "Temporary password must be at least 8 characters"),
  })
  .refine(contractDatesInOrder, contractDatesError);

// The update API doesn't take the admin's email or password.
export const editCommunitySchema = z
  .object({
    ...communityFields,
    adminEmail: z.string(),
    adminPassword: z.string(),
  })
  .refine(contractDatesInOrder, contractDatesError);

export type CommunityFormValues = z.infer<typeof createCommunitySchema>;

// ===================== Standing orders =====================
export const standingOrderSchema = z.object({
  version: z
    .string()
    .min(1, "Version is required")
    .regex(/^\d+(\.\d+)*$/, "Numbers only, e.g. 1.2 (no \"v\")"),
  reviewer: z.string().min(1, "Legal / Command Reviewer is required"),
  orders: z
    .array(
      z.object({
        title: z.string().min(1, "Amendment Title is required"),
        instructions: z.string().min(1, "Amended Operational Instructions are required"),
      })
    )
    .min(1),
});

export type StandingOrderFormValues = z.infer<typeof standingOrderSchema>;
