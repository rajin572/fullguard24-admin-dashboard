import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserCheck, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { reassignShiftSchema, ReassignShiftFormValues } from "@/schemas/rostersShifts.schema";
import { IRosterShiftItem } from "@/types";
// import { useReassignShiftMutation } from "@/redux/features/rostersShifts/rostersShiftsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface ReassignShiftModalProps {
  open: boolean;
  onClose: () => void;
  shift: IRosterShiftItem | null;
  isFill?: boolean;
  onSuccess?: (newOfficer: string) => void;
}

const ReassignShiftModal: React.FC<ReassignShiftModalProps> = ({
  open,
  onClose,
  shift,
  isFill = false,
  onSuccess,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to useReassignShiftMutation once the endpoint exists.
  /*
  const [reassignShiftTrigger] = useReassignShiftMutation();
  */

  const form = useForm<ReassignShiftFormValues>({
    resolver: zodResolver(reassignShiftSchema),
    defaultValues: {
      newOfficerName: "Officer Delroy Barrett",
      reason: isFill
        ? "Emergency relief dispatched to unfilled perimeter post"
        : "Fatigue mitigation rotation protocol",
    },
  });

  const handleSubmit = async (values: ReassignShiftFormValues) => {
    /*
    const res = await tryCatchWrapper(
      reassignShiftTrigger,
      { body: { shiftId: shift?._id ?? "", ...values } },
      { toastLoadingMessage: "Updating duty assignment...", toastSuccessMessage: "Shift reassigned successfully!" }
    );
    if (res?.success) {
      onClose();
    }
    */

    toast.success(
      isFill
        ? `Post ${shift?.post} filled by ${values.newOfficerName}`
        : `Shift reassigned to ${values.newOfficerName}`
    );
    if (onSuccess) onSuccess(values.newOfficerName);
    onClose();
  };

  if (!shift) return null;

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-lg sm:max-w-lg"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center gap-3.5 pt-4 px-6">
          <div
            className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 shadow-sm ${
              isFill
                ? "bg-red-950/70 border-red-800 text-red-400"
                : "bg-cyan-950/70 border-cyan-800 text-cyan-400"
            }`}
          >
            {isFill ? (
              <AlertTriangle className="w-5 h-5 text-red-400 stroke-[2.2]" />
            ) : (
              <UserCheck className="w-5 h-5 text-cyan-400 stroke-[2.2]" />
            )}
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              {isFill ? "Fill Unassigned Duty Post" : "Reassign Shift Post"}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {shift.post} • {shift.site}
            </p>
          </div>
        </div>
      }
    >
      <ReuseableForm<ReassignShiftFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-1"
      >
        {/* Post Info Box */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5 space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Current Assignment:</span>
            <span
              className={`font-semibold ${
                shift.isUnfilled ? "text-red-400 font-bold" : "text-white"
              }`}
            >
              {shift.officerName}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Shift Type & Hours:</span>
            <span className="text-cyan-400 font-mono font-medium">
              {shift.shiftHours} ({shift.shiftType})
            </span>
          </div>
        </div>

        {/* Form Inputs */}
        <div className="space-y-3">
          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Select Replacement / Reserve Officer *
            </label>
            <FormSelect
              control={form.control}
              name="newOfficerName"
              placeholder="Select available officer"
              triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            >
              <SelectItem value="Officer Delroy Barrett">Officer Delroy Barrett (Available Reserve)</SelectItem>
              <SelectItem value="Officer Sean Higgins">Officer Sean Higgins (Off-Duty Volunteer)</SelectItem>
              <SelectItem value="Officer Marcus Bennett">Officer Marcus Bennett (Patrol Division)</SelectItem>
              <SelectItem value="Officer Christopher Powell">Officer Christopher Powell (Standby)</SelectItem>
            </FormSelect>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Reassignment Justification Note
            </label>
            <FormInput
              control={form.control}
              name="reason"
              placeholder="e.g. Fatigue mitigation or emergency fill"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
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
            className={`${
              isFill
                ? "bg-red-600 hover:bg-red-500 text-white"
                : "bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e]"
            } font-bold text-xs h-9 px-5 rounded-lg shadow-sm`}
          >
            {isFill ? "Fill Post Now" : "Confirm Reassignment"}
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default ReassignShiftModal;

