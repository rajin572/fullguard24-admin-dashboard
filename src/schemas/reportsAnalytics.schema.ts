import { z } from "zod";

export const generateExecutiveDossierSchema = z.object({
  reportingPeriod: z.string().min(1, "Reporting period is required"),
  targetScope: z.string().min(1, "Target community scope is required"),
  exportFormat: z.enum(["PDF", "EXCEL", "CSV"]),
  includeAiSummary: z.boolean(),
  includeNfcPatrols: z.boolean(),
  includeVigilance: z.boolean(),
  includeGuardHours: z.boolean(),
});

export type GenerateExecutiveDossierFormValues = z.infer<typeof generateExecutiveDossierSchema>;
