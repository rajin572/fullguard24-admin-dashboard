import { z } from "zod";

export const adjustHoursSchema = z.object({
  overtimeHours: z.string().min(1, "Overtime hours required"),
  holidayHours: z.string().min(1, "Holiday hours required"),
  adjustmentReason: z.string().min(3, "Adjustment reason is mandatory"),
});

export type AdjustHoursFormValues = z.infer<typeof adjustHoursSchema>;

export const amendStatutoryParametersSchema = z.object({
  annualPersonalAllowance: z.string().min(1, "Annual personal allowance is required"),
  standardPayeRate: z.string().min(1, "Standard PAYE rate is required"),
  nisAnnualCeiling: z.string().min(1, "NIS annual ceiling is required"),
  legalJustification: z.string().min(5, "Mandatory Ministry gazette or legal justification is required"),
});

export type AmendStatutoryParametersFormValues = z.infer<typeof amendStatutoryParametersSchema>;

export const bankAchBatchSchema = z.object({
  bankFormat: z.enum(["NCB", "BNS"]),
});

export type BankAchBatchFormValues = z.infer<typeof bankAchBatchSchema>;

