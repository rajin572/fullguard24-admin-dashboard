import { z } from "zod";

export const inviteOperatorSchema = z.object({
  fullName: z.string().min(1, "Full legal name is required"),
  corporateEmail: z.string().email("Invalid corporate email address"),
  operatorRole: z.string().min(1, "Please select an operator role"),
  accessScope: z.string().min(1, "Please select an access scope"),
  assignedSite: z.string().min(1, "Please select an assigned operational site"),
});

export type InviteOperatorFormValues = z.infer<typeof inviteOperatorSchema>;

export const amendTaxThresholdSchema = z.object({
  annualPersonalAllowance: z
    .string()
    .min(1, "Annual personal allowance is required"),
  gazettedOrderJustification: z
    .string()
    .min(1, "Government gazetted order justification is required"),
});

export type AmendTaxThresholdFormValues = z.infer<
  typeof amendTaxThresholdSchema
>;

