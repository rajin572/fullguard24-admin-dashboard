import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Radio, Zap } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormCheckbox } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import {
  publishBroadcastSchema,
  PublishBroadcastFormValues,
} from "@/schemas/rostersShifts.schema";
// import { usePublishRosterBroadcastMutation } from "@/redux/features/rostersShifts/rostersShiftsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface PublishBroadcastModalProps {
  open: boolean;
  onClose: () => void;
  scheduledCount?: number;
  unfilledCount?: number;
  effectiveDate?: string;
  terminalCount?: number;
}

const PublishBroadcastModal: React.FC<PublishBroadcastModalProps> = ({
  open,
  onClose,
  scheduledCount = 6,
  unfilledCount = 1,
  effectiveDate = "October 3, 2026",
  terminalCount = 18,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to usePublishRosterBroadcastMutation once the endpoint exists.
  /*
  const [publishBroadcastTrigger] = usePublishRosterBroadcastMutation();
  */

  const form = useForm<PublishBroadcastFormValues>({
    resolver: zodResolver(publishBroadcastSchema),
    defaultValues: {
      encryptedFcmPush: true,
      smsDispatchAlert: true,
      shiftSupervisorDispatch: true,
    },
  });

  const handleSubmit = async (_values: PublishBroadcastFormValues) => {
    /*
    const res = await tryCatchWrapper(
      publishBroadcastTrigger,
      { body: { effectiveDate, ..._values } },
      { toastLoadingMessage: "Broadcasting roster schedule...", toastSuccessMessage: "Roster broadcast executed successfully!" }
    );
    if (res?.success) {
      onClose();
    }
    */

    toast.success("Roster broadcast sent to 18 field terminals & supervisors!");
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-lg sm:max-w-lg"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center gap-3.5 pt-4 px-6">
          <div className="w-10 h-10 rounded-full bg-cyan-950/70 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.15)]">
            <Radio className="w-5 h-5 text-cyan-400 stroke-[2.2]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Publish Guard Roster Broadcast
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Push verified duty schedule to field terminal fleet and supervisors
            </p>
          </div>
        </div>
      }
    >
      <ReuseableForm<PublishBroadcastFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-1"
      >
        {/* Summary Stats Card */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 grid grid-cols-2 gap-4 text-xs">
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Scheduled Posts</div>
            <div className="text-sm font-bold text-white mt-0.5">{scheduledCount} Posts</div>
          </div>

          <div>
            <div className="text-[11px] text-slate-400 font-medium">Unfilled Exceptions</div>
            <div className="text-sm font-bold text-amber-400 mt-0.5">{unfilledCount} Posts</div>
          </div>

          <div>
            <div className="text-[11px] text-slate-400 font-medium">Effective Date</div>
            <div className="text-xs font-bold text-cyan-400 font-mono mt-0.5">{effectiveDate}</div>
          </div>

          <div>
            <div className="text-[11px] text-slate-400 font-medium">Target Handhelds</div>
            <div className="text-xs font-bold text-emerald-400 font-mono mt-0.5">
              {terminalCount} Online Terminals
            </div>
          </div>
        </div>

        {/* Notification & Sync Protocol Channels */}
        <div className="space-y-2.5">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            NOTIFICATION & SYNC PROTOCOL CHANNELS
          </div>

          <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5 flex items-center gap-3">
            <FormCheckbox
              control={form.control}
              name="encryptedFcmPush"
              label={
                <span className="text-xs font-semibold text-slate-200">
                  Encrypted FCM Terminal Push (High Priority)
                </span>
              }
              className="!border-cyan-500 data-[state=checked]:!bg-cyan-500 data-[state=checked]:!text-slate-950"
            />
          </div>

          <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5 flex items-center gap-3">
            <FormCheckbox
              control={form.control}
              name="smsDispatchAlert"
              label={
                <span className="text-xs font-semibold text-slate-200">
                  SMS Dispatch Alert to Officer Mobile Devices
                </span>
              }
              className="!border-cyan-500 data-[state=checked]:!bg-cyan-500 data-[state=checked]:!text-slate-950"
            />
          </div>

          <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5 flex items-center gap-3">
            <FormCheckbox
              control={form.control}
              name="shiftSupervisorDispatch"
              label={
                <span className="text-xs font-semibold text-slate-200">
                  Shift Supervisor Command Terminal Dispatch
                </span>
              }
              className="!border-cyan-500 data-[state=checked]:!bg-cyan-500 data-[state=checked]:!text-slate-950"
            />
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#18233c]">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="bg-[#10192e] hover:bg-[#182747] border-[#1f2e4d] text-slate-200 hover:text-white text-xs h-9 px-4 rounded-lg"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-9 px-5 rounded-lg flex items-center gap-1.5 shadow-sm"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            Execute Roster Broadcast
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default PublishBroadcastModal;

