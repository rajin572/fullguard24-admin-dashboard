import { z } from "zod";

export const recordOperatingExpenseSchema = z.object({
  expenseCategory: z.string().min(1, "Expense category is required"),
  amountJmd: z.string().min(1, "Amount is required"),
  invoiceReceiptRef: z.string().min(1, "Invoice / Receipt reference is required"),
  vendorPayee: z.string().min(1, "Vendor / Payee is required"),
  chargeableSite: z.string().min(1, "Chargeable site is required"),
});

export type RecordOperatingExpenseFormValues = z.infer<typeof recordOperatingExpenseSchema>;

export const exportFinancialStatementsSchema = z.object({
  accountingPeriod: z.string().min(1, "Accounting period is required"),
  statementScope: z.string().min(1, "Statement scope is required"),
  exportFormat: z.enum(["EXCEL", "PDF", "CSV"]),
});

export type ExportFinancialStatementsFormValues = z.infer<typeof exportFinancialStatementsSchema>;

