import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import {
  amendTaxThresholdSchema,
  AmendTaxThresholdFormValues,
} from "@/schemas/systemAdministration.schema";
import { ISystemTaxParameters } from "@/types";
// import { useAmendTaxThresholdMutation } from "@/redux/features/systemAdministration/systemAdministrationApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface AmendTaxThresholdModalProps {
  open: boolean;
  onClose: () => void;
  parameters: ISystemTaxParameters;
  onSuccess?: (updated: ISystemTaxParameters) => void;
}

const AmendTaxThresholdModal: React.FC<AmendTaxThresholdModalProps> = ({
  open,
  onClose,
  parameters,
  onSuccess,
}) => {
  // Real API integration stub:
  // TODO: wire to useAmendTaxThresholdMutation once the endpoint exists.
  /*
  const [amendTaxTrigger] = useAmendTaxThresholdMutation();
  */

  const form = useForm<AmendTaxThresholdFormValues>({
    resolver: zodResolver(amendTaxThresholdSchema),
    defaultValues: {
      annualPersonalAllowance: parameters.annualThresholdJmd.toString(),
      gazettedOrderJustification: "",
    },
  });

  useEffect(() => {
    if (open) {
      form.reset({
        annualPersonalAllowance: parameters.annualThresholdJmd.toString(),
        gazettedOrderJustification: "",
      });
    }
  }, [open, parameters, form]);

  const handleSubmit = async (values: AmendTaxThresholdFormValues) => {
    // Real API integration call (uncomment when live):
    /*
    const res = await tryCatchWrapper(
      amendTaxTrigger,
      { body: values },
      {
        toastLoadingMessage: "Updating statutory tax threshold...",
        toastSuccessMessage: "Tax threshold amended & logged to audit ledger!",
      }
    );
    if (!res?.success) return;
    */

    const newThreshold = parseInt(values.annualPersonalAllowance.replace(/\D/g, "")) || parameters.annualThresholdJmd;
    const formatted = `$${newThreshold.toLocaleString()} JMD`;

    const updatedParameters: ISystemTaxParameters = {
      ...parameters,
      annualThresholdJmd: newThreshold,
      annualThresholdFormatted: formatted,
      thresholdSubtext: `First $${(newThreshold / 1000000).toFixed(1)}M JMD annual income is tax-free`,
      gazettedOrderRef: values.gazettedOrderJustification,
      updatedAt: new Date().toISOString(),
    };

    toast.success("Tax threshold amended and logged to government audit ledger");
    if (onSuccess) {
      onSuccess(updatedParameters);
    }
    form.reset();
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
        <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-[#18233c] pr-12">
          <h2 className="text-base font-bold text-white tracking-tight">
            Amend Tax-Year Threshold
          </h2>
        </div>
      }
    >
      <ReuseableForm<AmendTaxThresholdFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-2"
      >
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">
            Annual Personal Allowance (JMD)
          </label>
          <FormInput
            control={form.control}
            name="annualPersonalAllowance"
            placeholder="1500096"
            inputClassName="!bg-[#040814] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono focus:!border-cyan-500"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">
            Government Gazetted Order Justification *
          </label>
          <FormInput
            control={form.control}
            name="gazettedOrderJustification"
            placeholder="e.g. Ministry of Finance Order Gazetted Vol. 149"
            inputClassName="!bg-[#040814] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg placeholder:!text-slate-600 focus:!border-cyan-500"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#18233c]">
          <Button
            type="button"
            onClick={onClose}
            className="h-9 px-4 text-xs font-medium rounded-lg border border-[#18233c] bg-[#0b1329] text-slate-300 hover:text-white hover:bg-[#111e3f] shadow-none"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            className="h-9 px-5 text-xs font-bold rounded-lg bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] transition-colors shadow-md shadow-cyan-950/40"
          >
            Save & Log Audit
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default AmendTaxThresholdModal;
