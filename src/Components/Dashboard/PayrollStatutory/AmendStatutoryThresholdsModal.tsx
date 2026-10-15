import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { ITaxYearParameters } from "@/types";
import { DUMMY_TAX_PARAMETERS } from "./mockData";
import {
  amendStatutoryParametersSchema,
  AmendStatutoryParametersFormValues,
} from "@/schemas/payrollStatutory.schema";
// import { useAmendStatutoryParametersMutation } from "@/redux/features/payrollStatutory/payrollStatutoryApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface AmendStatutoryThresholdsModalProps {
  open: boolean;
  onClose: () => void;
  taxParameters?: ITaxYearParameters;
  onSuccess?: () => void;
}

const AmendStatutoryThresholdsModal: React.FC<AmendStatutoryThresholdsModalProps> = ({
  open,
  onClose,
  taxParameters = DUMMY_TAX_PARAMETERS,
  onSuccess,
}) => {
  // TODO: wire to useAmendStatutoryParametersMutation once the endpoint exists.
  /*
  const [amendParametersTrigger] = useAmendStatutoryParametersMutation();
  */

  const form = useForm<AmendStatutoryParametersFormValues>({
    resolver: zodResolver(amendStatutoryParametersSchema),
    defaultValues: {
      annualPersonalAllowance: String(
        taxParameters.annualPersonalAllowance || taxParameters.annualAllowance || "1500096"
      ),
      standardPayeRate: String(taxParameters.standardPayeRate || "25"),
      nisAnnualCeiling: String(taxParameters.nisWageCeiling || "5000000"),
      legalJustification:
        "Ministry of Finance Gazette Vol. 149 - Adjusted statutory personal tax exemption",
    },
  });

  const handleSubmit = async (_values: AmendStatutoryParametersFormValues) => {
    /*
    const res = await tryCatchWrapper(
      amendParametersTrigger,
      {
        annualAllowance: Number(_values.annualPersonalAllowance),
        standardRate: Number(_values.standardPayeRate),
        nisCeiling: Number(_values.nisAnnualCeiling),
        legalJustification: _values.legalJustification,
      },
      {
        toastLoadingMessage: "Saving statutory tax parameters & recalculating...",
        toastSuccessMessage: "Statutory parameters updated!",
      }
    );
    if (res?.success) {
      onSuccess?.();
      onClose();
    }
    */
    toast.success("Saved Jamaican statutory parameters & recalculated payroll!");
    onSuccess?.();
    onClose();
  };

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
            Amend Jamaican Statutory Thresholds
          </h2>
        </div>
      }
    >
      <ReuseableForm<AmendStatutoryParametersFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-1"
      >
        <div>
          <label className="text-[11px] font-bold text-slate-300 block mb-1">
            Annual Personal Allowance (JMD)
          </label>
          <FormInput
            control={form.control}
            name="annualPersonalAllowance"
            placeholder="1500096"
            inputClassName="!bg-[#050a17] !border-[#18233c] !text-white text-xs h-10 rounded-lg"
          />
          <p className="text-[10px] text-slate-400 mt-1">
            Current: $1,500,096/yr = $57,696/fortnight
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-slate-300 block mb-1">
              PAYE Standard Rate (%)
            </label>
            <FormInput
              control={form.control}
              name="standardPayeRate"
              placeholder="25"
              inputClassName="!bg-[#050a17] !border-[#18233c] !text-white text-xs h-10 rounded-lg"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 block mb-1">
              NIS Annual Ceiling (JMD)
            </label>
            <FormInput
              control={form.control}
              name="nisAnnualCeiling"
              placeholder="5000000"
              inputClassName="!bg-[#050a17] !border-[#18233c] !text-white text-xs h-10 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 block mb-1">
            Mandatory Ministry Gazette / Legal Justification *
          </label>
          <FormTextarea
            control={form.control}
            name="legalJustification"
            placeholder="e.g. Ministry of Finance Gazette Vol. 149 - Adjusted statutory personal tax exemption"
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
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs h-9 px-5 shadow-lg shadow-emerald-500/20"
          >
            Save & Recalculate Payroll
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default AmendStatutoryThresholdsModal;
