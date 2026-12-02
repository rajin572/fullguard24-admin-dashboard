import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
import {
  recordOperatingExpenseSchema,
  RecordOperatingExpenseFormValues,
} from "@/schemas/operatorFinance.schema";
// import { useRecordOperatingExpenseMutation } from "@/redux/features/operatorFinance/operatorFinanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface RecordOperatingExpenseModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const RecordOperatingExpenseModal: React.FC<RecordOperatingExpenseModalProps> = ({
  open,
  onClose,
  onSuccess,
}) => {
  // TODO: wire to useRecordOperatingExpenseMutation once the endpoint exists.
  /*
  const [recordExpenseTrigger] = useRecordOperatingExpenseMutation();
  */

  const form = useForm<RecordOperatingExpenseFormValues>({
    resolver: zodResolver(recordOperatingExpenseSchema),
    defaultValues: {
      expenseCategory: "Patrol Vehicles, Fuel & Maintenance",
      amountJmd: "145000",
      invoiceReceiptRef: "INV-2026-9921",
      vendorPayee: "TotalEnergies Jamaica (Fuel Fleet)",
      chargeableSite: "Phoenix Park Village 1",
    },
  });

  const handleSubmit = async (values: RecordOperatingExpenseFormValues) => {
    // Real API integration stub:
    /*
    const res = await tryCatchWrapper(
      recordExpenseTrigger,
      {
        body: {
          expenseCategory: values.expenseCategory,
          amountJmd: Number(values.amountJmd),
          invoiceReceiptRef: values.invoiceReceiptRef,
          vendorPayee: values.vendorPayee,
          chargeableSite: values.chargeableSite,
        },
      },
      {
        toastLoadingMessage: "Posting operating expense to general ledger...",
        toastSuccessMessage: "Operating expense recorded successfully!",
      }
    );
    if (res?.success) {
      onSuccess?.();
      onClose();
    }
    */
    toast.success(
      `Expense $${Number(values.amountJmd).toLocaleString()} JMD posted to ${values.expenseCategory}!`
    );
    onSuccess?.();
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-xl"
      className="bg-[#0b1324] border border-[#1e293b] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center gap-3 px-6 pt-5 pb-3 border-b border-[#1e293b] pr-12">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">
              Record Operating Expense
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Post supplier or fleet expenditure to general ledger
            </p>
          </div>
        </div>
      }
    >
      <ReuseableForm form={form} onSubmit={handleSubmit} className="space-y-4 pt-1">
        {/* Full-width Category Select */}
        <FormSelect
          control={form.control}
          name="expenseCategory"
          label={<span className="text-xs text-slate-300 font-medium">Expense Account Category</span>}
          placeholder="Select expense account category"
          triggerClassName="bg-slate-900 border-slate-700 text-white text-xs py-2 h-9"
        >
          <SelectItem value="Patrol Vehicles, Fuel & Maintenance" className="text-xs">
            Patrol Vehicles, Fuel & Maintenance
          </SelectItem>
          <SelectItem value="Guard Direct Wages & Costs" className="text-xs">
            Guard Direct Wages & Costs
          </SelectItem>
          <SelectItem value="Uniforms, Tactical Gear & Handheld Radios" className="text-xs">
            Uniforms, Tactical Gear & Handheld Radios
          </SelectItem>
          <SelectItem value="PSRA Licensing, Insurance & Statutory Levies" className="text-xs">
            PSRA Licensing, Insurance & Statutory Levies
          </SelectItem>
        </FormSelect>

        {/* 2-column Grid for Amount & Invoice Ref */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            control={form.control}
            name="amountJmd"
            label={<span className="text-xs text-slate-300 font-medium">Amount (JMD)</span>}
            placeholder="e.g. 145000"
            inputClassName="bg-slate-900! border-slate-700! text-white! placeholder:text-slate-500! focus-visible:border-cyan-500/60!"
          />

          <FormInput
            control={form.control}
            name="invoiceReceiptRef"
            label={<span className="text-xs text-slate-300 font-medium">Invoice / Receipt Ref</span>}
            placeholder="e.g. INV-2026-9921"
            inputClassName="bg-slate-900! border-slate-700! text-white! placeholder:text-slate-500! focus-visible:border-cyan-500/60!"
          />
        </div>

        {/* 2-column Grid for Vendor & Chargeable Site */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            control={form.control}
            name="vendorPayee"
            label={<span className="text-xs text-slate-300 font-medium">Vendor / Payee</span>}
            placeholder="e.g. TotalEnergies Jamaica"
            inputClassName="bg-slate-900! border-slate-700! text-white! placeholder:text-slate-500! focus-visible:border-cyan-500/60!"
          />

          <FormSelect
            control={form.control}
            name="chargeableSite"
            label={<span className="text-xs text-slate-300 font-medium">Chargeable Site</span>}
            placeholder="Select site"
            triggerClassName="bg-slate-900 border-slate-700 text-white text-xs py-2 h-9"
          >
            <SelectItem value="Phoenix Park Village 1" className="text-xs">
              Phoenix Park Village 1
            </SelectItem>
            <SelectItem value="Ocean Ridge Heights" className="text-xs">
              Ocean Ridge Heights
            </SelectItem>
            <SelectItem value="St. Catherine Palms" className="text-xs">
              St. Catherine Palms
            </SelectItem>
            <SelectItem value="Portmore Palms" className="text-xs">
              Portmore Palms
            </SelectItem>
          </FormSelect>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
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
            Post Expense Entry
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default RecordOperatingExpenseModal;

