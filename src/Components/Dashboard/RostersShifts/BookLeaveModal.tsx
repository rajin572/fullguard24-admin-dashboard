import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect, SelectItem } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SF_BTN_CYAN_OUTLINE } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { bookLeaveSchema, BookLeaveFormValues } from "@/schemas/rostersShifts.schema";
import { SITES } from "./mockData";
import { RS_FIELD, RS_INPUT, RS_SELECT } from "./rosterStyles";
import { RosterDateField, RosterLabel, RosterModal } from "./shared/RosterUi";
// import { useBookLeaveScheduleMutation } from "@/redux/features/rostersShifts/rostersShiftsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const LEAVE_TYPES = ["Annual Leave", "Sick Leave", "Maternity Leave", "Compassionate Leave"];

const BookLeaveModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  // const [bookLeave] = useBookLeaveScheduleMutation();

  const form = useForm<BookLeaveFormValues>({
    resolver: zodResolver(bookLeaveSchema),
    defaultValues: {
      guardOfficer: "",
      siteAssignment: SITES[0],
      leaveType: LEAVE_TYPES[0],
      numberOfDays: "",
      rosterImpactReliefPlan: "",
    },
  });

  const handleBook = async () => {
    // TODO: wire to useBookLeaveScheduleMutation once the endpoint exists (take the form `values`).
    /*
    const res = await tryCatchWrapper(bookLeave, { body: values }, { toastLoadingMessage: "Booking leave..." });
    if (!res?.success) return;
    */
    onClose();
  };

  return (
    <RosterModal
      icon={Calendar}
      title="Record Officer Leave Request"
      description="Schedule statutory vacation, sick, or compassionate leave"
      onClose={onClose}
      onSubmit={form.handleSubmit(handleBook)}
      submitClassName={SF_BTN_CYAN_OUTLINE}
      submitLabel="Book Leave Schedule"
    >
      <ReuseableForm form={form} onSubmit={handleBook} className="space-y-3">
        <div className="grid grid-cols-1 items-start gap-x-3.5 gap-y-3 sm:grid-cols-2">
          <FormInput
            control={form.control}
            name="guardOfficer"
            className={RS_FIELD}
            label={<RosterLabel text="Guard Officer" required />}
            placeholder="e.g. Delroy Barrett"
            inputClassName={RS_INPUT}
          />
          <FormSelect
            control={form.control}
            name="siteAssignment"
            className={RS_FIELD}
            label={<RosterLabel text="Site Assignment" />}
            triggerClassName={RS_SELECT}
          >
            {SITES.map((site) => (
              <SelectItem key={site} value={site}>
                {site}
              </SelectItem>
            ))}
          </FormSelect>
          <FormSelect
            control={form.control}
            name="leaveType"
            className={RS_FIELD}
            label={<RosterLabel text="Leave Type" />}
            triggerClassName={RS_SELECT}
          >
            {LEAVE_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </FormSelect>
          <FormInput
            control={form.control}
            name="numberOfDays"
            type="number"
            className={RS_FIELD}
            label={<RosterLabel text="Number of Days" />}
            placeholder="7"
            inputClassName={RS_INPUT}
          />
          <RosterDateField control={form.control} name="startDate" label="Start Date" required />
          <RosterDateField
            control={form.control}
            name="endDate"
            label="End Date"
            required
            defaultMonth={form.watch("startDate")}
          />
        </div>
        <FormInput
          control={form.control}
          name="rosterImpactReliefPlan"
          className={RS_FIELD}
          label={<RosterLabel text="Roster Impact / Relief Plan" />}
          placeholder="e.g. Relief assigned (Covered)"
          inputClassName={RS_INPUT}
        />
      </ReuseableForm>
    </RosterModal>
  );
};

export default BookLeaveModal;
