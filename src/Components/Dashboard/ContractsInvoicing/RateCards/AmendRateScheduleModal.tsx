import React from "react";
import { FileText, X } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import {
  amendRatesSchema,
  AmendRatesFormValues,
} from "@/schemas/contractsInvoicing.schema";
// import { useAmendRatesMutation } from "@/redux/features/contractsInvoicing/contractsInvoicingApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface AmendRateScheduleModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const AmendRateScheduleModal: React.FC<AmendRateScheduleModalProps> = ({
  open,
  onClose,
  onSuccess,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to useAmendRatesMutation once the endpoint exists.
  /*
  const [amendRatesTrigger] = useAmendRatesMutation();
  */

  const form = useForm<AmendRatesFormValues>({
    resolver: zodResolver(amendRatesSchema),
    defaultValues: {
      unarmedStaticRate: "$862.50 JMD / hour",
      armedStaticRate: "$1,035 JMD / hour",
      armedResponseRate: "$10,000 JMD / response",
      supervisorRate: "$1,035 JMD / hour",
    },
  });

  const handleSubmit = async (values: AmendRatesFormValues) => {
    /*
    const res = await tryCatchWrapper(
      amendRatesTrigger,
      { body: values },
      { toastLoadingMessage: "Saving amended rates...", toastSuccessMessage: "Rate schedule updated!" }
    );
    if (res?.success) {
      onClose();
      onSuccess?.();
    }
    */
    toast.success(`Rate schedule updated (${values.unarmedStaticRate})!`);
    onClose();
    onSuccess?.();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-xl sm:max-w-xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/70 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0">
              <FileText className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Amend Standard Rate Schedule
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Configure benchmark hourly rates for client billing engine
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      }
    >
      <ReuseableForm<AmendRatesFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-2"
      >
        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            UNARMED STATIC GUARD RATE
          </label>
          <FormInput
            control={form.control}
            name="unarmedStaticRate"
            placeholder="$862.50 JMD / hour"
            inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Armed Static Guard
          </label>
          <FormInput
            control={form.control}
            name="armedStaticRate"
            placeholder="$1,035 JMD / hour"
            inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Armed Response Officer
          </label>
          <FormInput
            control={form.control}
            name="armedResponseRate"
            placeholder="$10,000 JMD / response"
            inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Supervisor
          </label>
          <FormInput
            control={form.control}
            name="supervisorRate"
            placeholder="$1,035 JMD / hour"
            inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
          />
        </div>

        {/* Footer buttons */}
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#18233c]">
          <Button
            type="button"
            onClick={onClose}
            variant="ghost"
            className="h-9 px-4 text-xs font-medium rounded-lg bg-[#111e3f] hover:bg-[#182a56] text-slate-300 hover:text-white"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            className="h-9 px-4 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white shadow-md shadow-teal-950/40"
          >
            Save Amend Rates
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default AmendRateScheduleModal;
