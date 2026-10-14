import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Bell, X } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import {
  triggerVigilanceSchema,
  TriggerVigilanceFormValues,
} from "@/schemas/securityVigilance.schema";
// import { useTriggerVigilanceChallengeMutation } from "@/redux/features/securityVigilance/securityVigilanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface TriggerVigilanceModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const TriggerVigilanceModal: React.FC<TriggerVigilanceModalProps> = ({
  open,
  onClose,
  onSuccess,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to useTriggerVigilanceChallengeMutation once the endpoint exists.
  /*
  const [triggerChallengeMutation] = useTriggerVigilanceChallengeMutation();
  */

  const form = useForm<TriggerVigilanceFormValues>({
    resolver: zodResolver(triggerVigilanceSchema),
    defaultValues: {
      targetGuardAndPost: "Officer J. Sterling — Main Gate 1",
      tacticalPostLocation: "Main Gate 1",
      challengeTelemetryType: "Random 4-Digit Keycode (30s window)",
    },
  });

  const handleSubmit = async (values: TriggerVigilanceFormValues) => {
    /*
    const res = await tryCatchWrapper(
      triggerChallengeMutation,
      { body: values },
      {
        toastLoadingMessage: "Sending vigilance challenge signal...",
        toastSuccessMessage: "Challenge signal dispatched to terminal!",
      }
    );
    if (res?.success) {
      onClose();
    }
    */
    toast.success(`Vigilance check signal sent to ${values.targetGuardAndPost}!`);
    if (onSuccess) onSuccess();
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-md sm:max-w-lg"
      className="bg-[#070e1e] border border-amber-600/40 text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Bell className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Trigger Vigilance Challenge
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Real-time anti-sleep alert test to tactical guard terminal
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
      <ReuseableForm<TriggerVigilanceFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-2"
      >
        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Target Guard & Post
          </label>
          <FormSelect
            control={form.control}
            name="targetGuardAndPost"
            placeholder="Select target guard & post"
            triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
          >
            <SelectItem value="Officer J. Sterling — Main Gate 1">
              Officer J. Sterling — Main Gate 1
            </SelectItem>
            <SelectItem value="Officer C. Powell — Gate 2 Commercial Entry">
              Officer C. Powell — Gate 2 Commercial Entry
            </SelectItem>
            <SelectItem value="Officer D. Campbell — Main Gate 1">
              Officer D. Campbell — Main Gate 1
            </SelectItem>
          </FormSelect>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Tactical Post Location
          </label>
          <FormInput
            control={form.control}
            name="tacticalPostLocation"
            placeholder="e.g. Main Gate 1"
            inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Challenge Telemetry Type
          </label>
          <FormSelect
            control={form.control}
            name="challengeTelemetryType"
            placeholder="Select telemetry type"
            triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
          >
            <SelectItem value="Random 4-Digit Keycode (30s window)">
              Random 4-Digit Keycode (30s window)
            </SelectItem>
            <SelectItem value="Micro-Biometric Touch (15s window)">
              Micro-Biometric Touch (15s window)
            </SelectItem>
            <SelectItem value="Gyro Random Tap (20s window)">
              Gyro Random Tap (20s window)
            </SelectItem>
            <SelectItem value="NFC Checkpoint Beacon (45s window)">
              NFC Checkpoint Beacon (45s window)
            </SelectItem>
          </FormSelect>
        </div>

        {/* Telemetry SLA Callout Box */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5 space-y-1">
          <span className="text-xs font-bold text-amber-400 block">
            Telemetry SLA Threshold: 30 seconds
          </span>
          <p className="text-xs text-slate-400 leading-relaxed">
            If unacknowledged within 30s, automated voice dispatch escalation triggers to Supervisor phone.
          </p>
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
            className="h-9 px-5 text-xs font-semibold rounded-lg bg-[#ea580c] hover:bg-orange-500 text-white shadow-md shadow-orange-950/40"
          >
            Send Challenge Signal
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default TriggerVigilanceModal;
