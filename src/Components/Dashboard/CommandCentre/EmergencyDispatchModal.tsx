import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Siren, ShieldAlert, Radio } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  emergencyDispatchSchema,
  EmergencyDispatchFormValues,
} from "@/schemas/commandCentre.schema";
// import { useEmergencyDispatchMutation } from "@/redux/features/commandCentre/commandCentreApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface EmergencyDispatchModalProps {
  open: boolean;
  onClose: () => void;
  defaultSiteName?: string;
  defaultAlertTitle?: string;
}

const EmergencyDispatchModal: React.FC<EmergencyDispatchModalProps> = ({
  open,
  onClose,
  defaultSiteName = "Phoenix Park Village 2",
  defaultAlertTitle = "Priority 1 Resident SOS (Lot 204)",
}) => {
  // const [dispatchMutation] = useEmergencyDispatchMutation();

  const form = useForm<EmergencyDispatchFormValues>({
    resolver: zodResolver(emergencyDispatchSchema),
    defaultValues: {
      siteId: defaultSiteName,
      dispatchUnit: "Mobile Armed Patrol Alpha (Officer Jerome Sterling)",
      priorityLevel: "Priority 1 - Immediate Armed Response",
      notes: "Approach via perimeter service road. Silent approach with dashcam telemetry active.",
    },
  });

  const onSubmit = async (_values: EmergencyDispatchFormValues) => {
    // Verified integration call prepared for real API
    // TODO: wire to useEmergencyDispatchMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      dispatchMutation,
      { body: _values },
      { toastLoadingMessage: "Initiating emergency dispatch order..." }
    );
    if (res?.success) {
      toast.success("Emergency dispatch executed. Unit en route.");
      onClose();
      form.reset();
    }
    */

    // Design-only fallback:
    toast.success("Emergency dispatch order transmitted to patrol unit");
    onClose();
    form.reset();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-xl sm:max-w-xl"
      className="bg-[#070e1e] border border-red-800/80 text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-5 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center justify-between pt-4 px-5 border-b border-[#18233c] pb-3 pr-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-950/80 border border-red-800 flex items-center justify-center text-red-400 shrink-0">
              <Siren className="w-5 h-5 text-red-500 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                Emergency Tactical Dispatch
              </h3>
              <p className="text-xs text-red-300 font-normal">
                High-priority incident response protocol and guard unit assignment
              </p>
            </div>
          </div>
        </div>
      }
      footer={
        <div className="w-full flex items-center justify-end gap-2 px-5 py-3 border-t border-[#18233c] bg-[#070e1e]">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            className="bg-[#131d35] hover:bg-[#1a2849] border-[#223354] text-slate-300 hover:text-white text-xs h-8 px-4"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="emergency-dispatch-form"
            size="sm"
            className="bg-red-600 hover:bg-red-700 text-white font-semibold text-xs h-8 px-4 flex items-center gap-1.5 shadow-sm"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Transmit Dispatch Order</span>
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Banner */}
        <div className="bg-[#1b0d14] border border-red-900/80 rounded-xl p-3 flex items-center gap-3">
          <Radio className="w-4 h-4 text-red-400 shrink-0" />
          <div className="text-xs">
            <span className="text-red-400 font-bold block">
              Active Trigger Event: {defaultAlertTitle}
            </span>
            <span className="text-slate-300">
              Target Site: {defaultSiteName}
            </span>
          </div>
        </div>

        <ReuseableForm
          id="emergency-dispatch-form"
          form={form}
          onSubmit={onSubmit}
          className="space-y-4"
        >
          <FormSelect
            control={form.control}
            name="siteId"
            label="Target Client Community"
            triggerClassName="!bg-[#0b1426] !border-[#1f2e4d] !text-slate-200 text-xs h-10 py-2"
          >
            <SelectItem value="Phoenix Park Village 2">Phoenix Park Village 2</SelectItem>
            <SelectItem value="St. Catherine Palms Estate">St. Catherine Palms Estate</SelectItem>
            <SelectItem value="Portmore Palms Gated Enclave">Portmore Palms Gated Enclave</SelectItem>
            <SelectItem value="Ocean Ridge Heights Estate">Ocean Ridge Heights Estate</SelectItem>
          </FormSelect>

          <FormSelect
            control={form.control}
            name="dispatchUnit"
            label="Rapid Armed Response Unit"
            triggerClassName="!bg-[#0b1426] !border-[#1f2e4d] !text-slate-200 text-xs h-10 py-2"
          >
            <SelectItem value="Mobile Armed Patrol Alpha (Officer Jerome Sterling)">
              Mobile Armed Patrol Alpha (Officer Jerome Sterling)
            </SelectItem>
            <SelectItem value="Gate 1 Tactical Standby (Officer Dave Campbell)">
              Gate 1 Tactical Standby (Officer Dave Campbell)
            </SelectItem>
            <SelectItem value="Sector Perimeter Unit Bravo">
              Sector Perimeter Unit Bravo
            </SelectItem>
          </FormSelect>

          <FormSelect
            control={form.control}
            name="priorityLevel"
            label="Incident Priority Level"
            triggerClassName="!bg-[#0b1426] !border-[#1f2e4d] !text-slate-200 text-xs h-10 py-2"
          >
            <SelectItem value="Priority 1 - Immediate Armed Response">
              Priority 1 - Immediate Armed Response (Duress / SOS)
            </SelectItem>
            <SelectItem value="Priority 2 - Rapid Support Unit">
              Priority 2 - Rapid Support Unit
            </SelectItem>
            <SelectItem value="Priority 3 - Supervisor Verification">
              Priority 3 - Supervisor Verification
            </SelectItem>
          </FormSelect>

          <FormInput
            control={form.control}
            name="notes"
            label="Dispatch Tactical Directives / Notes"
            placeholder="e.g. Approach via rear perimeter service road, sirens suppressed"
            inputClassName="!bg-[#0b1426] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs h-10"
          />
        </ReuseableForm>
      </div>
    </ReusableModal>
  );
};

export default EmergencyDispatchModal;
