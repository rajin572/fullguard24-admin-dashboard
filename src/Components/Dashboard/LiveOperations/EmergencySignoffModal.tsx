import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormCheckbox,
  FormTextarea,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import {
  emergencySignoffSchema,
  EmergencySignoffFormValues,
} from "@/schemas/liveOperations.schema";
// import { useSignoffEmergencyMutation } from "@/redux/features/liveOperations/liveOperationsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface EmergencySignoffModalProps {
  open: boolean;
  onClose: () => void;
  eventCode?: string;
  onSignoffSuccess: () => void;
}

const EmergencySignoffModal: React.FC<EmergencySignoffModalProps> = ({
  open,
  onClose,
  eventCode = "ALT-SOS-2026-091",
  onSignoffSuccess,
}) => {
  // const [signoffMutation] = useSignoffEmergencyMutation();

  const form = useForm<EmergencySignoffFormValues>({
    resolver: zodResolver(emergencySignoffSchema),
    defaultValues: {
      voiceCheckCompleted: true,
      physicalInspectionSignedOff: true,
      resolutionNote:
        "Officer Jerome Sterling arrived on-site. Rear perimeter searched, false alarm triggered by neighbor's cat. Resident confirmed safe.",
    },
  });

  const onSubmit = async (_values: EmergencySignoffFormValues) => {
    // Verified integration call prepared for real API
    // TODO: wire to useSignoffEmergencyMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      signoffMutation,
      {
        body: {
          eventId: eventCode,
          voiceCheckCompleted: _values.voiceCheckCompleted,
          physicalInspectionSignedOff: _values.physicalInspectionSignedOff,
          resolutionNote: _values.resolutionNote,
        },
      },
      { toastLoadingMessage: "Signing off emergency..." }
    );
    if (res?.success) {
      toast.success("Emergency event signed off and closed");
      onSignoffSuccess();
      onClose();
    }
    */

    // Design-only fallback:
    toast.success("Emergency event signed off and closed");
    onSignoffSuccess();
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-lg sm:max-w-lg"
      className="bg-[#070e1e] border border-[#1e2d4d] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-5 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center justify-between pt-3 px-5 border-b border-[#18233c] pb-3 pr-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-950/80 border border-emerald-600/80 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Emergency Verification & Sign-off
              </h3>
              <p className="text-xs font-mono text-cyan-400 mt-0.5 font-medium">
                Event ID: {eventCode}
              </p>
            </div>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Mandatory Protocol Alert Box */}
        <div className="bg-red-950/40 border border-red-800/80 rounded-xl p-3.5 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <p className="text-xs text-red-200 leading-relaxed font-normal">
            <span className="font-bold text-red-400 mr-1">
              Mandatory Protocol:
            </span>
            Emergency alarms may not be closed silently. Both dispatcher voice
            check and on-site physical clearance are required.
          </p>
        </div>

        {/* Form with ReuseableForm */}
        <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-3.5">
          {/* Checkbox Card 1 */}
          <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 space-y-1">
            <FormCheckbox
              control={form.control}
              name="voiceCheckCompleted"
              label={
                <span className="text-xs font-bold text-white">
                  Dispatcher Voice Check Completed
                </span>
              }
            />
            <p className="text-[11px] text-slate-400 pl-6">
              Direct verbal confirmation with resident or field supervisor.
            </p>
          </div>

          {/* Checkbox Card 2 */}
          <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 space-y-1">
            <FormCheckbox
              control={form.control}
              name="physicalInspectionSignedOff"
              label={
                <span className="text-xs font-bold text-white">
                  On-Site Physical Inspection Signed Off
                </span>
              }
            />
            <p className="text-[11px] text-slate-400 pl-6">
              Responding officer inspected premises and secured perimeter.
            </p>
          </div>

          {/* Textarea */}
          <div className="space-y-1.5">
            <FormTextarea
              control={form.control}
              name="resolutionNote"
              label={
                <span className="text-xs font-bold text-slate-300">
                  Resolution Summary Note *
                </span>
              }
              rows={3}
              placeholder="e.g. Officer Jerome Sterling arrived on-site. Rear perimeter searched, false alarm triggered by neighbor's cat. Resident confirmed safe."
              className="!bg-[#0b1426] !border-[#18233c] !text-slate-200 placeholder:!text-slate-500 !text-xs"
            />
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-2.5 pt-3 border-t border-[#18233c]">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              className="border-[#18233c] bg-[#101b33] text-slate-300 hover:text-white hover:bg-[#162547] text-xs h-9 px-4"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs h-9 font-bold px-4 shadow-md shadow-emerald-950/40"
            >
              Sign Off & Close Event
            </Button>
          </div>
        </ReuseableForm>
      </div>
    </ReusableModal>
  );
};

export default EmergencySignoffModal;

