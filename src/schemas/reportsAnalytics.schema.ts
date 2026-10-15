import { z } from "zod";

export const generateExecutiveDossierSchema = z.object({
  reportingPeriod: z.string().min(1, "Reporting period is required"),
  targetScope: z.string().min(1, "Target community scope is required"),
  exportFormat: z.enum(["PDF", "EXCEL", "CSV"]),
  includeAiSummary: z.boolean().default(true),
  includeNfcPatrols: z.boolean().default(true),
  includeVigilance: z.boolean().default(true),
  includeGuardHours: z.boolean().default(true),
});

export type GenerateExecutiveDossierFormValues = z.infer<typeof generateExecutiveDossierSchema>;

