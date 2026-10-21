import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { bookLeaveSchema, BookLeaveFormValues } from "@/schemas/rostersShifts.schema";
// import { useBookLeaveScheduleMutation } from "@/redux/features/rostersShifts/rostersShiftsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface BookLeaveModalProps {
  open: boolean;
  onClose: () => void;
  onBookSuccess?: (leave: BookLeaveFormValues) => void;
}

const BookLeaveModal: React.FC<BookLeaveModalProps> = ({
  open,
  onClose,
  onBookSuccess,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to useBookLeaveScheduleMutation once the endpoint exists.
  /*
  const [bookLeaveTrigger] = useBookLeaveScheduleMutation();
  */

  const form = useForm<BookLeaveFormValues>({
    resolver: zodResolver(bookLeaveSchema),
    defaultValues: {
      guardOfficer: "Delroy Barrett",
      siteAssignment: "Phoenix Park Village 1",
      leaveType: "Annual Leave",
      numberOfDays: "7",
      startDate: "10/15/2026",
      endDate: "10/22/2026",
      rosterImpactReliefPlan: "Relief assigned (Covered)",
    },
  });

  const handleSubmit = async (values: BookLeaveFormValues) => {
    /*
    const res = await tryCatchWrapper(
      bookLeaveTrigger,
      { body: values },
      { toastLoadingMessage: "Booking leave schedule...", toastSuccessMessage: "Leave schedule recorded!" }
    );
    if (res?.success) {
      onClose();
    }
    */

    toast.success(`Leave request scheduled for ${values.guardOfficer} (${values.numberOfDays} days)`);
    if (onBookSuccess) onBookSuccess(values);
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
            <Calendar className="w-5 h-5 text-cyan-400 stroke-[2.2]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Record Officer Leave Request
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Schedule statutory vacation, sick, or compassionate leave
            </p>
          </div>
        </div>
      }
    >
      <ReuseableForm<BookLeaveFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-1"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              GUARD OFFICER *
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
              SITE ASSIGNMENT
            </label>
            <FormSelect
              control={form.control}
              name="siteAssignment"
              placeholder="Select site"
              triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            >
              <SelectItem value="Phoenix Park Village 1">Phoenix Park Village 1</SelectItem>
              <SelectItem value="St. Catherine Palms Estate">St. Catherine Palms Estate</SelectItem>
              <SelectItem value="Ocean Ridge Heights Estate">Ocean Ridge Heights Estate</SelectItem>
            </FormSelect>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              LEAVE TYPE
            </label>
            <FormSelect
              control={form.control}
              name="leaveType"
              placeholder="Select leave type"
              triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            >
              <SelectItem value="Annual Leave">Annual Leave</SelectItem>
              <SelectItem value="Sick Leave">Sick Leave</SelectItem>
              <SelectItem value="Maternity">Maternity</SelectItem>
              <SelectItem value="Compassionate">Compassionate</SelectItem>
            </FormSelect>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              NUMBER OF DAYS
            </label>
            <FormInput
              control={form.control}
              name="numberOfDays"
              placeholder="7"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              START DATE
            </label>
            <FormInput
              control={form.control}
              name="startDate"
              placeholder="10/15/2026"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              END DATE
            </label>
            <FormInput
              control={form.control}
              name="endDate"
              placeholder="10/22/2026"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            ROSTER IMPACT / RELIEF PLAN
          </label>
          <FormInput
            control={form.control}
            name="rosterImpactReliefPlan"
            placeholder="Relief assigned (Covered)"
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
            className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-9 px-5 rounded-lg shadow-sm"
          >
            Book Leave Schedule
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default BookLeaveModal;

