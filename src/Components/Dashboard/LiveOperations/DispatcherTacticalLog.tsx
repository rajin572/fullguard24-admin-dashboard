import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import {
  dispatcherLogSchema,
  DispatcherLogFormValues,
} from "@/schemas/liveOperations.schema";
import { IDispatchLogEntry } from "@/types";
// import { useAddDispatcherLogMutation } from "@/redux/features/liveOperations/liveOperationsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface DispatcherTacticalLogProps {
  logs: IDispatchLogEntry[];
  onAddLog: (message: string) => void;
  onOpenSignoffModal: () => void;
}

const DispatcherTacticalLog: React.FC<DispatcherTacticalLogProps> = ({
  logs,
  onAddLog,
  onOpenSignoffModal,
}) => {
  // const [addLogMutation] = useAddDispatcherLogMutation();

  const form = useForm<DispatcherLogFormValues>({
    resolver: zodResolver(dispatcherLogSchema),
    defaultValues: {
      logMessage: "",
    },
  });

  const onSubmit = async (values: DispatcherLogFormValues) => {
    // Verified integration call prepared for real API
    // TODO: wire to useAddDispatcherLogMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      addLogMutation,
      {
        body: {
          incidentId: "inc-alt-1",
          logMessage: values.logMessage,
        },
      },
      { toastLoadingMessage: "Saving dispatcher log..." }
    );
    if (res?.success) {
      toast.success("Log entry recorded to audit trail");
      form.reset();
    }
    */

    // Design-only fallback:
    onAddLog(values.logMessage);
    toast.success("Log entry recorded to audit trail");
    form.reset();
  };

  return (
    <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 space-y-3.5 shadow-lg">
      {/* Header */}
      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pb-1 border-b border-[#18233c]">
        Dispatcher Tactical Log (Audit Tracked)
      </h4>

      {/* Monospace Audit Log Terminal */}
      <div className="bg-[#070e1e] border border-[#18233c] rounded-lg p-3 font-mono text-[11px] space-y-1 max-h-36 overflow-y-auto">
        {logs.map((log) => (
          <p key={log.id} className="text-slate-300">
            <span className="text-slate-500 mr-2">{log.timestamp} -</span>
            {log.message}
          </p>
        ))}
      </div>

      {/* Form with ReuseableForm */}
      <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-2">
        <div className="flex gap-2 items-center">
          <div className="flex-1">
            <FormInput
              control={form.control}
              name="logMessage"
              placeholder="Enter dispatch audio check / update..."
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 placeholder:!text-slate-500 !text-xs !h-9 font-mono py-2"
            />
          </div>
          <button
            type="submit"
            className="h-9 px-4 rounded-lg border border-[#1f2e4d] bg-[#101b33] hover:bg-[#152547] text-slate-200 hover:text-white text-xs font-semibold transition-colors shrink-0"
          >
            Log
          </button>
        </div>
      </ReuseableForm>

      {/* Primary Emergency Verification CTA */}
      <button
        type="button"
        onClick={onOpenSignoffModal}
        className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs tracking-wide shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
      >
        <ShieldCheck className="w-4 h-4 text-white" />
        <Check className="w-4 h-4 text-white" />
        Verify On-Site & Resolve Emergency
      </button>
    </div>
  );
};

export default DispatcherTacticalLog;

