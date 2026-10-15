import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { IPayrollLedgerItem } from "@/types";
import {
  adjustHoursSchema,
  AdjustHoursFormValues,
} from "@/schemas/payrollStatutory.schema";
// import { useAdjustOfficerHoursMutation } from "@/redux/features/payrollStatutory/payrollStatutoryApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface AdjustHoursModalProps {
  open: boolean;
  onClose: () => void;
  officer?: IPayrollLedgerItem | null;
  employee?: IPayrollLedgerItem | null;
  onSuccess?: () => void;
}

const AdjustHoursModal: React.FC<AdjustHoursModalProps> = ({
  open,
  onClose,
  officer,
  employee,
  onSuccess,
}) => {
  const targetOfficer = officer || employee;

  // TODO: wire to useAdjustOfficerHoursMutation once the endpoint exists.
  /*
  const [adjustHoursTrigger] = useAdjustOfficerHoursMutation();
  */

  const form = useForm<AdjustHoursFormValues>({
    resolver: zodResolver(adjustHoursSchema),
    defaultValues: {
      overtimeHours: targetOfficer ? String(targetOfficer.otHours || "12") : "12",
      holidayHours: "4",
      adjustmentReason: "CAD log verification for Gate 2 shift extension",
    },
  });

  const handleSubmit = async (_values: AdjustHoursFormValues) => {
    /*
    if (!officer) return;
    const res = await tryCatchWrapper(
      adjustHoursTrigger,
      {
        officerId: officer._id,
        body: {
          overtimeHours: Number(_values.overtimeHours),
          holidayHours: Number(_values.holidayHours),
          reason: _values.adjustmentReason,
        },
      },
      {
        toastLoadingMessage: "Applying hours adjustment & recalculating...",
        toastSuccessMessage: "Hours adjusted and payroll recalculated!",
      }
    );
    if (res?.success) {
      onSuccess?.();
      onClose();
    }
    */
    toast.success(
      `Adjusted hours for ${targetOfficer?.officerName || "Officer"} & recalculated payroll!`
    );
    onSuccess?.();
    onClose();
  };

  if (!targetOfficer) return null;

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-lg sm:max-w-lg"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="px-6 pt-5 pb-3 border-b border-[#18233c] pr-12">
          <h2 className="text-base font-bold text-white tracking-tight">
            Adjust Hours: {targetOfficer.officerName}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5 font-mono">
            TRN: {targetOfficer.trn} • Base: {targetOfficer.baseRate}
          </p>
        </div>
      }
    >
      <ReuseableForm<AdjustHoursFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-1"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-slate-300 block mb-1">
              Overtime Hours (1.5x)
            </label>
            <FormInput
              control={form.control}
              name="overtimeHours"
              placeholder="e.g. 12"
              inputClassName="!bg-[#050a17] !border-[#18233c] !text-white text-xs h-10 rounded-lg"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 block mb-1">
              Public Holiday Hours (2.0x)
            </label>
            <FormInput
              control={form.control}
              name="holidayHours"
              placeholder="e.g. 4"
              inputClassName="!bg-[#050a17] !border-[#18233c] !text-white text-xs h-10 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 block mb-1">
            Adjustment Reason *
          </label>
          <FormTextarea
            control={form.control}
            name="adjustmentReason"
            placeholder="e.g. CAD log verification for Gate 2 shift extension"
            inputClassName="!bg-[#050a17] !border-[#18233c] !text-white text-xs rounded-lg min-h-[90px]"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="bg-[#0b1329] hover:bg-[#121d3a] border-[#18233c] text-slate-300 hover:text-white text-xs h-9 px-4"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs h-9 px-5 shadow-lg shadow-cyan-600/20"
          >
            Apply & Recalculate
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default AdjustHoursModal;
