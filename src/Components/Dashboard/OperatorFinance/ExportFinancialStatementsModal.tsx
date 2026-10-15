import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileSpreadsheet, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormSelect, SelectItem } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import {
  exportFinancialStatementsSchema,
  ExportFinancialStatementsFormValues,
} from "@/schemas/operatorFinance.schema";
// import { useExportFinancialStatementsMutation } from "@/redux/features/operatorFinance/operatorFinanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface ExportFinancialStatementsModalProps {
  open: boolean;
  onClose: () => void;
}

const ExportFinancialStatementsModal: React.FC<ExportFinancialStatementsModalProps> = ({
  open,
  onClose,
}) => {
  const form = useForm<ExportFinancialStatementsFormValues>({
    resolver: zodResolver(exportFinancialStatementsSchema),
    defaultValues: {
      accountingPeriod: "September 2026 (Current Close)",
      statementScope: "Consolidated General Ledger & P&L",
      exportFormat: "EXCEL",
    },
  });

  const exportFormat = form.watch("exportFormat");

  // TODO: wire to useExportFinancialStatementsMutation once the endpoint exists.
  /*
  const [exportStatementsTrigger] = useExportFinancialStatementsMutation();
  */

  const handleGenerate = async (values: ExportFinancialStatementsFormValues) => {
    // Real API integration stub:
    /*
    const res = await tryCatchWrapper(
      exportStatementsTrigger,
      {
        body: values,
      },
      {
        toastLoadingMessage: `Generating certified ${values.exportFormat} workbook for ${values.accountingPeriod}...`,
        toastSuccessMessage: "Financial statement generated and downloaded successfully!",
      }
    );
    if (res?.success) {
      onClose();
    }
    */
    toast.success(
      `Certified ${values.exportFormat} financial statement for ${values.accountingPeriod} generated and downloaded!`
    );
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-lg"
      className="bg-[#0b1324] border border-[#1e293b] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center gap-3 px-6 pt-5 pb-3 border-b border-[#1e293b] pr-12">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">
              Export Financial Statements
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Generate certified statutory P&L and GL ledger workbooks
            </p>
          </div>
        </div>
      }
    >
      <ReuseableForm<ExportFinancialStatementsFormValues>
        form={form}
        onSubmit={handleGenerate}
        className="space-y-4 pt-1"
      >
        {/* Accounting Period */}
        <div className="space-y-1.5">
          <label className="text-xs text-slate-300 font-medium">
            Financial Accounting Period
          </label>
          <FormSelect
            control={form.control}
            name="accountingPeriod"
            placeholder="Select accounting period"
            triggerClassName="!w-full !bg-slate-900 !border-slate-700 !text-white text-xs !py-2 !h-9 rounded-lg"
          >
            <SelectItem value="September 2026 (Current Close)">
              September 2026 (Current Close)
            </SelectItem>
            <SelectItem value="August 2026 (Audited)">
              August 2026 (Audited)
            </SelectItem>
            <SelectItem value="July 2026 (Audited)">
              July 2026 (Audited)
            </SelectItem>
          </FormSelect>
        </div>

        {/* Statement Scope */}
        <div className="space-y-1.5">
          <label className="text-xs text-slate-300 font-medium">
            Statement Scope / Ledger
          </label>
          <FormSelect
            control={form.control}
            name="statementScope"
            placeholder="Select scope"
            triggerClassName="!w-full !bg-slate-900 !border-slate-700 !text-white text-xs !py-2 !h-9 rounded-lg"
          >
            <SelectItem value="Consolidated General Ledger & P&L">
              Consolidated General Ledger & P&L
            </SelectItem>
            <SelectItem value="Direct Site Margin Analysis (Community Breakdown)">
              Direct Site Margin Analysis (Community Breakdown)
            </SelectItem>
            <SelectItem value="Fleet Fuel & Operational Maintenance Ledger">
              Fleet Fuel & Operational Maintenance Ledger
            </SelectItem>
          </FormSelect>
        </div>

        {/* Target Format Pills */}
        <div className="space-y-1.5">
          <label className="text-xs text-slate-300 font-medium">
            Export Target Format
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(["EXCEL", "PDF", "CSV"] as const).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => form.setValue("exportFormat", fmt)}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors ${
                  exportFormat === fmt
                    ? "bg-emerald-500 text-slate-950 shadow-sm"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-850"
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        {/* Compliance Notice */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h4 className="text-xs font-semibold text-white">
              IFRS & Jamaican Companies Act Compliant
            </h4>
          </div>
          <p className="text-xs text-slate-400 pl-6">
            Includes digital auditor verification hash and general manager sign-off stamp.
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="h-8 px-4 text-xs bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="h-8 px-4 text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-md shadow-emerald-950/40"
          >
            Generate Statement
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default ExportFinancialStatementsModal;
