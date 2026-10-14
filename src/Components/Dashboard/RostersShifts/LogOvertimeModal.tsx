import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { logOvertimeSchema, LogOvertimeFormValues } from "@/schemas/rostersShifts.schema";
// import { useLogOvertimeMutation } from "@/redux/features/rostersShifts/rostersShiftsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface LogOvertimeModalProps {
  open: boolean;
  onClose: () => void;
  onLogSuccess?: (record: LogOvertimeFormValues) => void;
}

const LogOvertimeModal: React.FC<LogOvertimeModalProps> = ({
  open,
  onClose,
  onLogSuccess,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to useLogOvertimeMutation once the endpoint exists.
  /*
  const [logOvertimeTrigger] = useLogOvertimeMutation();
  */

  const form = useForm<LogOvertimeFormValues>({
    resolver: zodResolver(logOvertimeSchema),
    defaultValues: {
      guardOfficer: "Jerome Sterling",
      siteLocation: "Ocean Ridge Heights",
      shiftDate: "10/03/2026",
      extraHoursAdded: "4",
      scheduledShift: "Night Shift (18:00 - 06:00)",
      justificationIncidentId: "Emergency perimeter interlock hold & suspect apprehension escort",
    },
  });

  const handleSubmit = async (values: LogOvertimeFormValues) => {
    /*
    const res = await tryCatchWrapper(
      logOvertimeTrigger,
      { body: values },
      { toastLoadingMessage: "Logging extra hours...", toastSuccessMessage: "Overtime recorded successfully!" }
    );
    if (res?.success) {
      onClose();
    }
    */

    toast.success(`Logged ${values.extraHoursAdded} extra hours for ${values.guardOfficer}`);
    if (onLogSuccess) onLogSuccess(values);
    form.reset();
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl sm:max-w-2xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center gap-3.5 pt-4 px-6">
          <div className="w-10 h-10 rounded-full bg-cyan-950/70 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.15)]">
            <Clock className="w-5 h-5 text-cyan-400 stroke-[2.2]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Log Additional Duty / Overtime
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Record extra hours to be reconciled with GPS shift logs
            </p>
          </div>
        </div>
      }
    >
      <ReuseableForm<LogOvertimeFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-1"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              GUARD OFFICER
            </label>
            <FormInput
              control={form.control}
              name="guardOfficer"
              placeholder="Officer name"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              SITE LOCATION
            </label>
            <FormSelect
              control={form.control}
              name="siteLocation"
              placeholder="Select site"
              triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            >
              <SelectItem value="Ocean Ridge Heights">Ocean Ridge Heights</SelectItem>
              <SelectItem value="Phoenix Park Village 2">Phoenix Park Village 2</SelectItem>
              <SelectItem value="St. Catherine Palms Estate">St. Catherine Palms Estate</SelectItem>
            </FormSelect>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              SHIFT DATE
            </label>
            <FormInput
              control={form.control}
              name="shiftDate"
              placeholder="10/03/2026"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              EXTRA HOURS ADDED
            </label>
            <FormInput
              control={form.control}
              name="extraHoursAdded"
              placeholder="4"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            SCHEDULED SHIFT
          </label>
          <FormInput
            control={form.control}
            name="scheduledShift"
            placeholder="Night Shift (18:00 - 06:00)"
            inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            JUSTIFICATION / INCIDENT ID
          </label>
          <FormInput
            control={form.control}
            name="justificationIncidentId"
            placeholder="Emergency perimeter interlock hold & suspect apprehension escort"
            inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
          />
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#18233c]">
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
            className="bg-[#00c49f] hover:bg-[#00ad8d] text-[#070e1e] font-bold text-xs h-9 px-5 rounded-lg shadow-sm"
          >
            Log Extra Hours
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default LogOvertimeModal;

