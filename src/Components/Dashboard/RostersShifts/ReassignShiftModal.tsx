import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addDays, format, parseISO } from "date-fns";
import { Calendar } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormCheckbox, FormInput, FormSelect, FormTextarea, SelectItem } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SF_BTN_CYAN_OUTLINE } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { reassignShiftSchema, ReassignShiftFormValues } from "@/schemas/rostersShifts.schema";
import { getShiftDates } from "@/utils/shiftDates";
import { IRosterGuard, IRosterShiftItem } from "@/types";
import { DUMMY_ROSTER_GUARDS } from "./mockData";
import { findConflict, guardLabel, reassignText } from "./rosterChecks";
import { RS_CHECKBOX, RS_FIELD, RS_INPUT, RS_SELECT, RS_TEXTAREA } from "./rosterStyles";
import { RosterFacts, RosterLabel, RosterModal, RosterNotice } from "./shared/RosterUi";
// import { useReassignShiftMutation } from "@/redux/features/rostersShifts/rostersShiftsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface ReassignShiftModalProps {
  shift: IRosterShiftItem;
  currentGuard: IRosterGuard;
  onClose: () => void;
}

const REASONS = ["Approved leave", "Sick", "Fatigue or rest", "Missed check-in", "Other"];

const ReassignShiftModal: React.FC<ReassignShiftModalProps> = ({ shift, currentGuard, onClose }) => {
  // const [reassignShift] = useReassignShiftMutation();

  const form = useForm<ReassignShiftFormValues & { currentGuard: string }>({
    resolver: zodResolver(reassignShiftSchema.extend({ currentGuard: reassignShiftSchema.shape.reason })),
    defaultValues: {
      currentGuard: guardLabel(currentGuard),
      newGuardId: "",
      applyTo: "shift",
      reason: "",
      note: "",
      notifyGuards: true,
    },
  });
  const [newGuardId, applyTo] = form.watch(["newGuardId", "applyTo"]);

  const day = parseISO(shift.date);
  // Roster weeks run Saturday to Friday.
  const weekEnd = addDays(day, 6 - ((day.getDay() + 1) % 7));
  const dates = getShiftDates(day, applyTo === "week" ? weekEnd : day);
  const newGuard = DUMMY_ROSTER_GUARDS.find((guard) => guard._id === newGuardId);
  const conflict = newGuard ? findConflict(newGuard, shift.post, dates, shift.shiftType) : null;

  const handleReassign = async () => {
    // TODO: wire to useReassignShiftMutation once the endpoint exists (take the form `values`).
    /*
    const res = await tryCatchWrapper(
      reassignShift,
      { body: { shiftId: shift._id, ...values } },
      { toastLoadingMessage: "Reassigning shift..." }
    );
    if (!res?.success) return;
    */
    onClose();
  };

  return (
    <RosterModal
      icon={Calendar}
      title="Reassign Post"
      description="Move this shift to another officer. Both guards are notified on publish"
      onClose={onClose}
      onSubmit={form.handleSubmit(handleReassign)}
      submitClassName={SF_BTN_CYAN_OUTLINE}
      submitLabel="Confirm Reassignment"
    >
      <ReuseableForm form={form} onSubmit={handleReassign} className="space-y-3">
        <RosterFacts
          items={[
            { label: "Site & Post", value: `${shift.post.site} · ${shift.post.name}` },
            { label: "Post Type", value: shift.post.postType },
            { label: "Shift", value: shift.shiftType },
          ]}
        />

        <div className="grid grid-cols-1 items-start gap-x-3.5 gap-y-3 sm:grid-cols-2">
          <FormInput
            control={form.control}
            name="currentGuard"
            disabled
            className={RS_FIELD}
            label={<RosterLabel text="Currently Assigned" />}
            inputClassName={`${RS_INPUT} disabled:opacity-100`}
          />
          <FormSelect
            control={form.control}
            name="newGuardId"
            className={RS_FIELD}
            label={<RosterLabel text="New Officer" required />}
            placeholder="Select officer"
            triggerClassName={RS_SELECT}
          >
            {DUMMY_ROSTER_GUARDS.filter((guard) => guard._id !== currentGuard._id).map((guard) => (
              <SelectItem key={guard._id} value={guard._id}>
                {guardLabel(guard)}
              </SelectItem>
            ))}
          </FormSelect>
          <FormSelect
            control={form.control}
            name="applyTo"
            className={RS_FIELD}
            label={<RosterLabel text="Apply To" required />}
            triggerClassName={RS_SELECT}
          >
            <SelectItem value="shift">This shift only ({format(day, "EEE, MMM d")})</SelectItem>
            <SelectItem value="week">Rest of the week (to {format(weekEnd, "EEE, MMM d")})</SelectItem>
          </FormSelect>
          <FormSelect
            control={form.control}
            name="reason"
            className={RS_FIELD}
            label={<RosterLabel text="Reason" required />}
            placeholder="Select reason"
            triggerClassName={RS_SELECT}
          >
            {REASONS.map((reason) => (
              <SelectItem key={reason} value={reason}>
                {reason}
              </SelectItem>
            ))}
          </FormSelect>
        </div>

        <FormTextarea
          control={form.control}
          name="note"
          className={RS_FIELD}
          label={<RosterLabel text="Note to Guards (Optional)" />}
          placeholder="e.g. Officer Campbell is on approved leave. Officer Blake covers Main Gate 1 tonight."
          inputClassName={`${RS_TEXTAREA} min-h-[58px]!`}
        />

        {newGuard && (
          <RosterNotice
            tone={conflict ? "error" : "success"}
            title={conflict ? "Officer Not Available" : "Availability Check Passed"}
          >
            {conflict ?? reassignText(newGuard, dates)}
          </RosterNotice>
        )}

        <FormCheckbox
          control={form.control}
          name="notifyGuards"
          className="gap-2"
          label={
            <span className="text-[13px] font-normal text-slate-300">
              Notify both guards in the Guard App when this roster is published
            </span>
          }
          checkboxClassName={RS_CHECKBOX}
        />
      </ReuseableForm>
    </RosterModal>
  );
};

export default ReassignShiftModal;
