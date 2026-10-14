import { z } from "zod";

export const onboardClientSchema = z.object({
  communityName: z.string().min(1, "Community Name is required"),
  legalEntity: z.string().min(1, "Client Legal Entity is required"),
  subscriptionTier: z.string().min(1, "Subscription Tier is required"),
  monthlyContractRetainer: z.string().min(1, "Monthly Retainer is required"),
  guardsAllocated: z.string().min(1, "Guards Allocated is required"),
  targetSlaCovenant: z.string().min(1, "Target SLA Covenant is required"),
  contactName: z.string().min(1, "Contact Name is required"),
  contactRole: z.string().min(1, "Contact Role is required"),
  contactPhone: z.string().min(1, "Contact Phone is required"),
  contactEmail: z.string().email("Valid email required").or(z.string().min(1, "Email is required")),
});

export type OnboardClientFormValues = z.infer<typeof onboardClientSchema>;

export const amendTermsSchema = z.object({
  subscriptionTier: z.string().min(1, "Subscription Tier is required"),
  monthlyContractRetainer: z.string().min(1, "Monthly Retainer is required"),
  guardsAllocated: z.string().min(1, "Guards Allocated is required"),
  targetSlaCovenant: z.string().min(1, "Target SLA Covenant is required"),
});

export type AmendTermsFormValues = z.infer<typeof amendTermsSchema>;

