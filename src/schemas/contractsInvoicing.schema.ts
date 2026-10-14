import { z } from "zod";

export const generateInvoiceSchema = z.object({
  clientCommunity: z.string().min(1, "Client Community is required"),
  billingPeriod: z.string().min(1, "Billing Period is required"),
  verifiedRegularHours: z.string().min(1, "Verified Regular Hours is required"),
  unarmedRate: z.string().min(1, "Unarmed Rate is required"),
  armedRate: z.string().min(1, "Armed Rate is required"),
  holidayHours: z.string().min(1, "Holiday Hours is required"),
  invoiceDueDate: z.string().min(1, "Invoice Due Date is required"),
});

export type GenerateInvoiceFormValues = z.infer<typeof generateInvoiceSchema>;

export const amendRatesSchema = z.object({
  unarmedStaticRate: z.string().min(1, "Unarmed Static Guard Rate is required"),
  armedStaticRate: z.string().min(1, "Armed Static Guard Rate is required"),
  armedResponseRate: z.string().min(1, "Armed Response Officer Rate is required"),
  supervisorRate: z.string().min(1, "Supervisor Rate is required"),
});

export type AmendRatesFormValues = z.infer<typeof amendRatesSchema>;

